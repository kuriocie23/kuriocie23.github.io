function k(t,i,l,n,s="print"){const c=n/100,r=s==="color",e="#2C2A26";let o="";switch(t){case"chat":o=`
        <polygon points="22,42 28,14 44,30" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="78,42 72,14 56,30" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="50" cy="54" r="28" fill="${r?"#E9B896":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="40" cy="48" r="3.5" fill="${e}"/>
        <circle cx="60" cy="48" r="3.5" fill="${e}"/>
        <polygon points="45,56 55,56 50,62" fill="${r?"#B84A39":e}"/>
        <path d="M44 65 Q50 70 56 65" fill="none" stroke="${e}" stroke-width="3" stroke-linecap="round"/>
        <path d="M14 52 L34 55 M14 60 L34 59 M86 52 L66 55 M86 60 L66 59" stroke="${e}" stroke-width="3" stroke-linecap="round"/>
      `;break;case"chien":o=`
        <ellipse cx="22" cy="50" rx="11" ry="22" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4"/>
        <ellipse cx="78" cy="50" rx="11" ry="22" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="50" cy="52" r="26" fill="${r?"#E9B896":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="41" cy="46" r="3.5" fill="${e}"/>
        <circle cx="59" cy="46" r="3.5" fill="${e}"/>
        <ellipse cx="50" cy="57" rx="7" ry="5" fill="${e}"/>
        <path d="M44 66 Q50 72 56 66" fill="none" stroke="${e}" stroke-width="3" stroke-linecap="round"/>
      `;break;case"lapin":o=`
        <ellipse cx="38" cy="24" rx="8" ry="20" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="4"/>
        <ellipse cx="62" cy="24" rx="8" ry="20" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="4"/>
        ${r?'<ellipse cx="38" cy="25" rx="4" ry="12" fill="#E9B896"/><ellipse cx="62" cy="25" rx="4" ry="12" fill="#E9B896"/>':""}
        <circle cx="50" cy="63" r="24" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="41" cy="58" r="3.5" fill="${e}"/>
        <circle cx="59" cy="58" r="3.5" fill="${e}"/>
        <circle cx="50" cy="65" r="3.5" fill="${r?"#B84A39":e}"/>
        <path d="M43 72 Q50 77 57 72" fill="none" stroke="${e}" stroke-width="3" stroke-linecap="round"/>
      `;break;case"poule":o=`
        <path d="M36 24 Q44 10 50 22 Q56 10 64 24" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="50" cy="53" r="26" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="41" cy="46" r="3.5" fill="${e}"/>
        <polygon points="48,52 66,57 48,63" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="3.5" stroke-linejoin="round"/>
      `;break;case"poisson":o=`
        <polygon points="70,50 92,30 92,70" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="44" cy="50" rx="28" ry="19" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="28" cy="45" r="4" fill="${r?"#FAF6EE":e}"/>
        ${r?`<circle cx="28" cy="45" r="2" fill="${e}"/>`:""}
        <path d="M44 36 Q52 50 44 64" fill="none" stroke="${r?"#FAF6EE":e}" stroke-width="3" stroke-linecap="round"/>
      `;break;case"papillon":o=`
        <ellipse cx="30" cy="40" rx="19" ry="15" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4"/>
        <ellipse cx="70" cy="40" rx="19" ry="15" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4"/>
        <ellipse cx="34" cy="64" rx="15" ry="12" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4"/>
        <ellipse cx="66" cy="64" rx="15" ry="12" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4"/>
        <rect x="46" y="26" width="8" height="50" rx="4" fill="${r?"#2E5E4E":e}" stroke="${e}" stroke-width="3"/>
        <path d="M47 26 Q38 14 32 16 M53 26 Q62 14 68 16" fill="none" stroke="${e}" stroke-width="3" stroke-linecap="round"/>
      `;break;case"pomme":o=`
        <path d="M50 32 C30 22 16 42 22 66 C27 83 43 84 50 78 C57 84 73 83 78 66 C84 42 70 22 50 32 Z" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        ${r?'<ellipse cx="36" cy="52" rx="5" ry="10" transform="rotate(-15 36 52)" fill="#E9B896" opacity="0.55"/>':""}
        <path d="M50 32 Q53 16 60 12" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
        <path d="M53 20 Q68 14 72 24 Q62 28 53 20 Z" fill="${r?"#2E5E4E":"none"}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>
      `;break;case"banane":o=`
        <path d="M20 68 C32 82 68 78 82 32 C84 25 80 20 75 24 C66 48 44 62 22 56 C16 55 15 62 20 68 Z" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        ${r?'<path d="M26 64 Q52 67 74 34" fill="none" stroke="#FAF6EE" stroke-width="3" stroke-linecap="round" opacity="0.7"/>':""}
        <path d="M76 23 L83 15" stroke="${e}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M32 64 Q56 62 72 38" fill="none" stroke="${e}" stroke-width="2.5" stroke-linecap="round"/>
      `;break;case"cerise":o=`
        <path d="M33 56 Q44 24 52 16 Q60 24 67 56" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
        <path d="M52 16 Q68 14 72 24 Q60 26 52 16 Z" fill="${r?"#2E5E4E":"none"}" stroke="${e}" stroke-width="3"/>
        <circle cx="33" cy="68" r="14" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="67" cy="68" r="14" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4"/>
      `;break;case"fraise":o=`
        <path d="M50 32 C32 32 23 44 26 59 C29 73 41 85 50 86 C59 85 71 73 74 59 C77 44 68 32 50 32 Z" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M50 32 L38 22 L46 28 L50 18 L54 28 L62 22 L50 32 Z" fill="${r?"#2E5E4E":"none"}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M33 34 Q42 29 50 33 Q58 29 67 34 Q60 39 50 37 Q40 39 33 34 Z" fill="${r?"#2E5E4E":"none"}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="38" cy="48" r="1.8" fill="${r?"#D9A13B":e}"/>
        <circle cx="50" cy="45" r="1.8" fill="${r?"#D9A13B":e}"/>
        <circle cx="62" cy="48" r="1.8" fill="${r?"#D9A13B":e}"/>
        <circle cx="43" cy="59" r="1.8" fill="${r?"#D9A13B":e}"/>
        <circle cx="57" cy="59" r="1.8" fill="${r?"#D9A13B":e}"/>
        <circle cx="50" cy="72" r="1.8" fill="${r?"#D9A13B":e}"/>
      `;break;case"poire":o=`
        <path d="M50 22 C38 22 36 38 30 50 C22 65 32 84 50 84 C68 84 78 65 70 50 C64 38 62 22 50 22 Z" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        ${r?'<ellipse cx="41" cy="60" rx="5" ry="9" fill="#FAF6EE" opacity="0.5"/>':""}
        <line x1="50" y1="11" x2="50" y2="22" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
        <path d="M50 15 Q63 10 66 19 Q56 22 50 15 Z" fill="${r?"#2E5E4E":"none"}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>
      `;break;case"raisin":o=`
        <path d="M50 14 L50 26 M50 18 Q64 13 68 22 Q58 26 50 18 Z" fill="${r?"#2E5E4E":"none"}" stroke="${e}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="38" cy="38" r="10" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="54" cy="38" r="10" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="66" cy="40" r="9" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="43" cy="54" r="10" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="59" cy="54" r="10" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="51" cy="70" r="10" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="3.5"/>
      `;break;case"voiture":o=`
        <path d="M14 62 L14 46 L28 32 L68 32 L86 46 L86 62 Z" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="32,36 48,36 48,46 24,46" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="3"/>
        <polygon points="54,36 66,36 76,46 54,46" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="3"/>
        <circle cx="30" cy="66" r="10" fill="${r?"#4D708A":"#FAF6EE"}" stroke="${e}" stroke-width="4"/>
        <circle cx="70" cy="66" r="10" fill="${r?"#4D708A":"#FAF6EE"}" stroke="${e}" stroke-width="4"/>
      `;break;case"velo":o=`
        <circle cx="26" cy="64" r="14" fill="none" stroke="${e}" stroke-width="4"/>
        <circle cx="74" cy="64" r="14" fill="none" stroke="${e}" stroke-width="4"/>
        <path d="M26 64 L46 42 L68 42 L74 64 M46 42 L50 64 L26 64" fill="none" stroke="${r?"#2E5E4E":e}" stroke-width="4.5" stroke-linejoin="round"/>
      `;break;case"train":o=`
        <rect x="16" y="34" width="68" height="32" rx="6" fill="${r?"#2E5E4E":"none"}" stroke="${e}" stroke-width="4"/>
        <rect x="58" y="18" width="16" height="16" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="32" cy="72" r="8" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4"/>
        <circle cx="68" cy="72" r="8" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4"/>
      `;break;case"bateau":o=`
        <polygon points="14,58 86,58 72,78 28,78" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="48,16 48,54 76,54" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
      `;break;case"avion":o=`
        <path d="M14 52 L42 48 L56 18 L64 18 L58 48 L84 48 L88 54 L58 58 L64 82 L56 82 L42 58 L14 54 Z" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
      `;break;case"maison":o=`
        <polygon points="50,14 16,46 84,46" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="24" y="46" width="52" height="36" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="4"/>
        <rect x="43" y="56" width="14" height="26" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="3.5"/>
      `;break;case"soleil":o=`
        <circle cx="50" cy="50" r="19" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4"/>
        <path d="M50 14 V24 M50 76 V86 M14 50 H24 M76 50 H86 M25 25 L32 32 M68 68 L75 75 M75 25 L68 32 M32 68 L25 75" stroke="${r?"#B84A39":e}" stroke-width="4.5" stroke-linecap="round"/>
      `;break;case"fleur":o=`
        <circle cx="50" cy="28" r="11" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="70" cy="44" r="11" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="62" cy="66" r="11" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="38" cy="66" r="11" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="30" cy="44" r="11" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="3.5"/>
        <circle cx="50" cy="49" r="10" fill="${r?"#D9A13B":"#FAF6EE"}" stroke="${e}" stroke-width="4"/>
      `;break;case"livre":o=`
        <rect x="20" y="22" width="60" height="56" rx="4" fill="${r?"#4D708A":"none"}" stroke="${e}" stroke-width="4"/>
        <rect x="25" y="26" width="50" height="48" rx="2" fill="${r?"#FAF6EE":"none"}" stroke="${e}" stroke-width="2.5"/>
        <line x1="50" y1="22" x2="50" y2="78" stroke="${e}" stroke-width="3.5"/>
      `;break;case"ballon":o=`
        <circle cx="50" cy="50" r="28" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4"/>
        <path d="M24 44 Q50 56 76 44 M50 22 Q38 50 50 78" fill="none" stroke="${e}" stroke-width="3.5"/>
      `;break;case"chaise":o=`
        <path d="M32 20 V54 H68 V80 M32 54 V80" fill="none" stroke="${r?"#B84A39":e}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      `;break;case"cercle":o=`<circle cx="50" cy="50" r="30" fill="${r?"#B84A39":"none"}" stroke="${e}" stroke-width="4.5"/>`;break;case"carre":o=`<rect x="22" y="22" width="56" height="56" rx="4" fill="${r?"#2E5E4E":"none"}" stroke="${e}" stroke-width="4.5"/>`;break;case"triangle":o=`<polygon points="50,18 82,78 18,78" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4.5" stroke-linejoin="round"/>`;break;case"etoile":o=`<polygon points="50,14 60,38 86,40 66,57 72,82 50,69 28,82 34,57 14,40 40,38" fill="${r?"#D9A13B":"none"}" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>`;break}return`<g transform="translate(${i}, ${l}) scale(${c})">${o}</g>`}export{k as r};
