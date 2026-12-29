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
    headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Vary"] = "Origin";
  }
  return headers;
}

function json(origin, body, status, extraHeaders) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: corsHeaders(origin, extraHeaders),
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

const GITHUB_CONTENTS_URL = "https://api.github.com/repos/kuriocie23/kuriocie23.github.io/contents/autopromo/config.json";

function isoParisNow() {
  const d = new Date();
  const parts = {};
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d).forEach((p) => { parts[p.type] = p.value; });
  const parisAsUtc = Date.UTC(
    +parts.year, +parts.month - 1, +parts.day,
    +parts.hour, +parts.minute, +parts.second,
  );
  const utcSec = Math.floor(d.getTime() / 1000) * 1000;
  const diffMin = Math.round((parisAsUtc - utcSec) / 60000);
  const sign = diffMin >= 0 ? "+" : "-";
  const abs = Math.abs(diffMin);
  const hh = String(Math.floor(abs / 60)).padStart(2, "0");
  const mm = String(abs % 60).padStart(2, "0");
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}${sign}${hh}:${mm}`;
}

function base64ToUtf8(b64) {
  const bin = atob(String(b64 || "").replace(/\s+/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function isPlainObject(v) {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (const k of ka) {
    if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
    if (!deepEqual(a[k], b[k])) return false;
  }
  return true;
}

function sameKeys(a, b) {
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  return ka.length === kb.length && ka.every((k) => Object.prototype.hasOwnProperty.call(b, k));
}

function validerConfigSave(actuel, recu) {
  if (!isPlainObject(recu)) return "Le JSON envoyé est invalide.";
  if (!sameKeys(actuel, recu)) return "Modification non autorisée de la structure racine.";

  for (const k of Object.keys(actuel)) {
    if (k === "updated_at" || k === "sources") continue;
    if (!deepEqual(actuel[k], recu[k])) {
      return "Modification non autorisée sur « " + k + " ».";
    }
  }

  if (!isPlainObject(recu.sources) || !sameKeys(actuel.sources, recu.sources)) {
    return "Modification non autorisée de la liste des sources.";
  }

  for (const srcId of Object.keys(actuel.sources)) {
    const aSrc = actuel.sources[srcId];
    const rSrc = recu.sources[srcId];
    if (!isPlainObject(rSrc) || !sameKeys(aSrc, rSrc)) {
      return "Modification non autorisée sur la source « " + srcId + " ».";
    }
    for (const k of Object.keys(aSrc)) {
      if (k === "par_langue") continue;
      if (!deepEqual(aSrc[k], rSrc[k])) {
        return "Modification non autorisée sur « " + srcId + "." + k + " ».";
      }
    }
    if (!isPlainObject(rSrc.par_langue) || !sameKeys(aSrc.par_langue, rSrc.par_langue)) {
      return "Modification non autorisée des langues de « " + srcId + " ».";
    }
    for (const lang of Object.keys(aSrc.par_langue)) {
      const aList = aSrc.par_langue[lang];
      const rList = rSrc.par_langue[lang];
      if (!Array.isArray(rList) || rList.length !== aList.length) {
        return "Ajout ou suppression de jeu non autorisé (" + srcId + " · " + lang + ").";
      }
      const byId = new Map(aList.map((g) => [g.id, g]));
      const seen = new Set();
      for (const item of rList) {
        if (!isPlainObject(item) || typeof item.id !== "string") {
          return "Élément de jeu invalide (" + srcId + " · " + lang + ").";
        }
        if (seen.has(item.id) || !byId.has(item.id)) {
          return "Jeu inconnu ou en double (" + item.id + " dans " + srcId + " · " + lang + ").";
        }
        seen.add(item.id);
        const orig = byId.get(item.id);
        if (!sameKeys(orig, item)) {
          return "Champs modifiés non autorisés sur « " + item.id + " ».";
        }
        if (!Number.isInteger(item.poids) || item.poids < 1 || item.poids > 99) {
          return "Le poids de « " + item.id + " » doit être un entier entre 1 et 99.";
        }
        for (const k of Object.keys(orig)) {
          if (k === "poids") continue;
          if (!deepEqual(orig[k], item[k])) {
            return "Modification non autorisée du champ « " + k + " » sur « " + item.id + " ».";
          }
        }
      }
    }
  }
  return null;
}

async function handleSave(request, env, origin) {
  const noStore = { "Cache-Control": "no-store" };
  if (origin !== ALLOWED_ORIGIN) {
    return json(origin, { erreur: "Origine non autorisée." }, 403, noStore);
  }
  const ghToken = String(env.GITHUB_TOKEN || "").trim();
  if (!ghToken) {
    return json(origin, { erreur: "Configuration serveur incomplète (GITHUB_TOKEN manquant)." }, 500, noStore);
  }

  let recu;
  try {
    recu = await request.json();
  } catch (_) {
    return json(origin, { erreur: "Corps JSON invalide." }, 400, noStore);
  }

  const ghHeaders = {
    "Authorization": "Bearer " + ghToken,
    "Accept": "application/vnd.github+json",
    "User-Agent": "autopromo-live-worker",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  // Contents metadata omits inline base64 content above 1 MiB.
  const getRes = await fetch(GITHUB_CONTENTS_URL + "?ref=main", {
    headers: { ...ghHeaders, "Accept": "application/vnd.github.object+json" },
  });
  if (!getRes.ok) {
    return json(origin, { erreur: "Impossible de lire config.json sur GitHub (HTTP " + getRes.status + ")." }, 502, noStore);
  }
  const getData = await getRes.json();
  let actuel;
  try {
    if (!/^[0-9a-f]{40}$/i.test(getData.sha || "")) {
      throw new Error("SHA manquant");
    }
    if (getData.encoding === "base64" && getData.content) {
      actuel = JSON.parse(base64ToUtf8(getData.content));
    } else {
      // Read the immutable blob matching the exact SHA used for the PUT.
      const blobRes = await fetch(
        "https://api.github.com/repos/kuriocie23/kuriocie23.github.io/git/blobs/" + getData.sha,
        { headers: { ...ghHeaders, "Accept": "application/vnd.github.raw+json" } }
      );
      if (!blobRes.ok) {
        return json(origin, { erreur: "Impossible de lire le blob config.json (HTTP " + blobRes.status + ")." }, 502, noStore);
      }
      actuel = JSON.parse(await blobRes.text());
    }
  } catch (_) {
    return json(origin, { erreur: "config.json actuel illisible sur GitHub." }, 502, noStore);
  }

  const errMsg = validerConfigSave(actuel, recu);
  if (errMsg) {
    return json(origin, { erreur: errMsg }, 400, noStore);
  }

  const out = { ...recu, updated_at: isoParisNow() };
  const putRes = await fetch(GITHUB_CONTENTS_URL, {
    method: "PUT",
    headers: { ...ghHeaders, "Content-Type": "application/json" },
    body: JSON.stringify({
      message: "autopromo : mise à jour depuis la page",
      content: utf8ToBase64(JSON.stringify(out) + "\n"),
      sha: getData.sha,
      branch: "main",
    }),
  });
  if (!putRes.ok) {
    const errBody = await putRes.json().catch(() => ({}));
    return json(origin, {
      erreur: "Échec de l’enregistrement sur GitHub (HTTP " + putRes.status + (errBody.message ? " : " + errBody.message : "") + ").",
    }, putRes.status === 409 ? 409 : 502, noStore);
  }

  return json(origin, { ok: true, updated_at: out.updated_at }, 200, noStore);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      if (origin !== ALLOWED_ORIGIN) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (url.pathname === "/save") {
      if (request.method !== "POST") {
        return json(origin, { erreur: "Méthode non autorisée." }, 405, { "Cache-Control": "no-store" });
      }
      return handleSave(request, env, origin);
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
