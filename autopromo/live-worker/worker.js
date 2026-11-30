/**
 * Worker autopromo-live : totaux GA4 des 30 dernières minutes,
 * et détail par jeu / langue pour aujourd'hui, 24 h et 7 jours.
 * Aucune clé dans la page statique. La clé du compte de service est un secret Worker.
 * L'API Realtime n'accepte pas les dimensions d'événement (jeu_source, etc.) :
 * https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-api-schema
 * Le détail des 24 h et 7 jours vient donc de runReport (jours civils).
 */
const ALLOWED_ORIGIN = "https://kuriocie23.github.io";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
const VIEW = "cross_promo_view";
const CLICK = "cross_promo_click";
const CUSTOM_DIMS = ["jeu_source", "jeu_cible", "langue", "emplacement"];
const CACHE_REALTIME = "https://autopromo-live.internal/live-realtime";
const CACHE_REPORTS = "https://autopromo-live.internal/live-reports";
const CACHE_REALTIME_AGE = 60;
const CACHE_REPORTS_AGE = 300;

const ID_COURTS = {
  boule: "boule",
  genie: "genie",
  zora: "zora",
  oracle: "oracle",
  coeur: "coeur",
  monoracle: "monoracle",
  "com.kuriocie.boule_voyance": "boule",
  "com.kuriocie.lampe_genie": "genie",
  "com.zora.voyancegitane": "zora",
  "com.zora.voyancegitane.test": "zora",
  "com.kuriocie.oracle_animaux": "oracle",
  "com.kuriocie.coeurdescouleurs": "coeur",
  "com.kuriocie.monoracle": "monoracle",
};

function corsHeaders(origin, extra) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "public, max-age=" + CACHE_REALTIME_AGE,
    ...extra,
  };
  if (origin === ALLOWED_ORIGIN) {
    headers["Access-Control-Allow-Origin"] = ALLOWED_ORIGIN;
    headers["Access-Control-Allow-Methods"] = "GET, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Vary"] = "Origin";
  }
  return headers;
}

function json(origin, body, status) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: corsHeaders(origin),
  });
}

function b64urlFromString(s) {
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function b64urlFromBytes(bytes) {
  let bin = "";
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function importPrivateKey(pem) {
  const b64 = String(pem).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const raw = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  return crypto.subtle.importKey(
    "pkcs8",
    raw.buffer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
}

async function googleAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64urlFromString(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64urlFromString(JSON.stringify({
    iss: sa.client_email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  }));
  const key = await importPrivateKey(sa.private_key);
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(header + "." + claim),
  );
  const jwt = header + "." + claim + "." + b64urlFromBytes(sig);
  const r = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!r.ok) throw new Error("Jeton Google HTTP " + r.status);
  const data = await r.json();
  if (!data.access_token) throw new Error("Jeton Google manquant");
  return data.access_token;
}

function parseServiceAccount(raw) {
  if (!raw) throw new Error("Secret GA4_SERVICE_ACCOUNT_JSON manquant");
  const sa = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!sa.client_email || !sa.private_key) throw new Error("Compte de service incomplet");
  return sa;
}

function eventFilter() {
  return {
    orGroup: {
      expressions: [VIEW, CLICK].map((ev) => ({
        filter: { fieldName: "eventName", stringFilter: { matchType: "EXACT", value: ev } },
      })),
    },
  };
}

async function runRealtime(token, propertyId) {
  const url = "https://analyticsdata.googleapis.com/v1beta/properties/" + propertyId + ":runRealtimeReport";
  const body = {
    dimensions: [{ name: "eventName" }],
    metrics: [{ name: "eventCount" }],
    dimensionFilter: eventFilter(),
    limit: "100",
  };
  const r = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error("API GA4 temps réel HTTP " + r.status);
  return r.json();
}

async function runReport(token, propertyId, startDate, endDate) {
  const url = "https://analyticsdata.googleapis.com/v1beta/properties/" + propertyId + ":runReport";
  const body = {
    dateRanges: [{ startDate, endDate }],
    dimensions: [{ name: "eventName" }].concat(
      CUSTOM_DIMS.map((n) => ({ name: "customEvent:" + n })),
    ),
    metrics: [{ name: "eventCount" }],
    dimensionFilter: eventFilter(),
    limit: 10000,
    keepEmptyRows: false,
  };
  const r = await fetch(url, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error("API GA4 rapport HTTP " + r.status);
  return r.json();
}

function maintenantParis() {
  const fmt = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return fmt.format(new Date()) + " Europe/Paris";
}

function dateParis(offsetDays) {
  const now = new Date();
  // noon UTC is safely the same calendar day in Europe/Paris in winter/summer
  const utc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12, 0, 0);
  const shifted = new Date(utc + offsetDays * 86400000);
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return fmt.format(shifted);
}

function idCourt(valeur) {
  const v = String(valeur || "").trim();
  if (!v || v === "(not set)" || v === "(other)") return "";
  return ID_COURTS[v] || v;
}

function estVide(valeur) {
  return !valeur || valeur === "(not set)" || valeur === "(other)";
}

function lignesDepuisRapport(report) {
  const vues = new Map();
  const clics = new Map();
  for (const row of report.rows || []) {
    const dims = (row.dimensionValues || []).map((d) => d.value || "");
    const n = Number((row.metricValues && row.metricValues[0] && row.metricValues[0].value) || 0);
    const ev = dims[0] || "";
    let src = idCourt(dims[1]);
    let cible = idCourt(dims[2]);
    let langue = dims[3] || "";
    let empl = dims[4] || "";
    if (estVide(empl)) empl = "";
    if (estVide(src)) src = "(non renseigné)";
    if (estVide(cible)) cible = "(non renseigné)";
    if (estVide(langue)) langue = "(non renseigné)";
    const cle = src + "\t" + cible + "\t" + langue + "\t" + empl;
    const cibleMap = ev === VIEW ? vues : ev === CLICK ? clics : null;
    if (!cibleMap) continue;
    cibleMap.set(cle, (cibleMap.get(cle) || 0) + n);
  }
  const cles = new Set([...vues.keys(), ...clics.keys()]);
  const lignes = [];
  let totalVues = 0;
  let totalClics = 0;
  for (const cle of cles) {
    const [jeu_source, jeu_cible, langue, emplacement] = cle.split("\t");
    const v = vues.get(cle) || 0;
    const c = clics.get(cle) || 0;
    totalVues += v;
    totalClics += c;
    lignes.push({ jeu_source, jeu_cible, langue, emplacement, vues: v, clics: c });
  }
  lignes.sort((a, b) => {
    if (b.vues !== a.vues) return b.vues - a.vues;
    if (b.clics !== a.clics) return b.clics - a.clics;
    return (a.jeu_source + a.jeu_cible + a.langue).localeCompare(
      b.jeu_source + b.jeu_cible + b.langue,
      "fr",
    );
  });
  return { lignes, vues: totalVues, clics: totalClics };
}

function totauxRealtime(report) {
  let vues = 0;
  let clics = 0;
  for (const row of report.rows || []) {
    const nom = (row.dimensionValues && row.dimensionValues[0] && row.dimensionValues[0].value) || "";
    const n = Number((row.metricValues && row.metricValues[0] && row.metricValues[0].value) || 0);
    if (nom === VIEW) vues += n;
    else if (nom === CLICK) clics += n;
  }
  return { vues, clics };
}

function periodeBloc(label, report, note) {
  const { lignes, vues, clics } = lignesDepuisRapport(report);
  return { periode: label, vues, clics, lignes, note: note || null };
}

async function lireCache(cache, url) {
  const hit = await cache.match(new Request(url, { method: "GET" }));
  if (!hit) return null;
  try {
    return await hit.json();
  } catch (_) {
    return null;
  }
}

async function ecrireCache(cache, url, data, maxAge) {
  const resp = new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=" + maxAge,
    },
  });
  await cache.put(new Request(url, { method: "GET" }), resp);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      if (origin !== ALLOWED_ORIGIN) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== "GET") {
      return json(origin, { erreur: "Méthode non autorisée" }, 405);
    }

    const cache = caches.default;
    try {
      const propertyId = String(env.GA4_PROPERTY_ID || "563415076").replace(/^properties\//, "");
      const sa = parseServiceAccount(env.GA4_SERVICE_ACCOUNT_JSON);

      let realtime = await lireCache(cache, CACHE_REALTIME);
      let reports = await lireCache(cache, CACHE_REPORTS);

      if (!realtime || !reports) {
        const token = await googleAccessToken(sa);
        if (!realtime) {
          const report = await runRealtime(token, propertyId);
          realtime = totauxRealtime(report);
          await ecrireCache(cache, CACHE_REALTIME, realtime, CACHE_REALTIME_AGE);
        }
        if (!reports) {
          const [today, day24, day7] = await Promise.all([
            runReport(token, propertyId, "today", "today"),
            runReport(token, propertyId, "yesterday", "today"),
            runReport(token, propertyId, "6daysAgo", "today"),
          ]);
          const d0 = dateParis(0);
          const d1 = dateParis(-1);
          const d6 = dateParis(-6);
          reports = {
            aujourdhui: periodeBloc("Aujourd'hui (" + d0 + ", jour civil, Europe/Paris)", today,
              "Google ne ventile pas les 30 dernières minutes. Voici le détail d'aujourd'hui, avec un petit retard possible."),
            "24h": periodeBloc("Hier et aujourd'hui (" + d1 + " → " + d0 + ", jours civils)", day24,
              "Fenêtre d'environ 24 à 48 heures (jours civils Google, pas une horloge à la minute)."),
            "7j": periodeBloc("7 derniers jours (" + d6 + " → " + d0 + ")", day7, null),
          };
          await ecrireCache(cache, CACHE_REPORTS, reports, CACHE_REPORTS_AGE);
        }
      }

      const vide = realtime.vues === 0 && realtime.clics === 0;
      const payload = {
        periode: "30 dernières minutes",
        source: "API GA4 runRealtimeReport + runReport, propriété 563415076 (kuriocie-jeux)",
        evenements: [VIEW, CLICK],
        vues: realtime.vues,
        clics: realtime.clics,
        mis_a_jour: maintenantParis(),
        message: vide ? "Aucun affichage ni clic dans les 30 dernières minutes." : null,
        note: "Google ne donne pas le détail par jeu pour les 30 dernières minutes. Le détail par jeu, langue et emplacement est disponible pour aujourd'hui, 24 heures et 7 jours.",
        periodes: {
          "30min": {
            periode: "30 dernières minutes",
            vues: realtime.vues,
            clics: realtime.clics,
            lignes: [],
            note: "L'API temps réel de Google n'accepte pas les dimensions jeu_source, jeu_cible, langue et emplacement. Utilisez le détail d'aujourd'hui ci-dessous, ou les onglets 24 heures et 7 jours.",
          },
          aujourdhui: reports.aujourdhui,
          "24h": reports["24h"],
          "7j": reports["7j"],
        },
      };
      return json(origin, payload, 200);
    } catch (err) {
      return json(origin, {
        erreur: "Temps réel indisponible pour le moment.",
        periode: "30 dernières minutes",
        vues: 0,
        clics: 0,
        mis_a_jour: maintenantParis(),
        message: "Impossible de lire les chiffres en direct. Réessayez dans une minute.",
        periodes: null,
      }, 200);
    }
  },
};
