function f(n,c,s,k,e="color"){const o=k/100,r=e==="color",t="#3D2B1F",i=r?"1":"0.16";let l="";switch(n){case"chat":l=`
        <polygon points="22,42 26,12 44,29" fill="#E9B896" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="78,42 74,12 56,29" fill="#E9B896" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="27,36 30,20 40,29" fill="#E8A090" fill-opacity="${r?"0.7":"0.22"}" stroke="none"/>
        <polygon points="73,36 70,20 60,29" fill="#E8A090" fill-opacity="${r?"0.7":"0.22"}" stroke="none"/>
        <circle cx="50" cy="54" r="27" fill="#F4C794" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="39" cy="48" r="4" fill="${t}"/><circle cx="37.8" cy="46.8" r="1.3" fill="#FFFFFF"/>
        <circle cx="61" cy="48" r="4" fill="${t}"/><circle cx="59.8" cy="46.8" r="1.3" fill="#FFFFFF"/>
        <ellipse cx="32" cy="56" rx="4.5" ry="2.5" fill="#E8A090" fill-opacity="${r?"0.65":"0.25"}"/>
        <ellipse cx="68" cy="56" rx="4.5" ry="2.5" fill="#E8A090" fill-opacity="${r?"0.65":"0.25"}"/>
        <polygon points="46,55 54,55 50,60" fill="#B84A39" fill-opacity="${r?"1":"0.35"}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M43 64 Q50 69 57 64" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M13 51 L31 54 M13 59 L31 58 M87 51 L69 54 M87 59 L69 58" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="50" cy="83" r="4" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.2"/>
      `;break;case"chien":l=`
        <ellipse cx="21" cy="52" rx="11" ry="22" transform="rotate(10 21 52)" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <ellipse cx="79" cy="52" rx="11" ry="22" transform="rotate(-10 79 52)" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="50" cy="50" r="26" fill="#E9C49A" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <ellipse cx="59" cy="44" rx="8" ry="9" fill="#B84A39" fill-opacity="${r?"0.35":"0.18"}" stroke="${t}" stroke-width="1.8" stroke-dasharray="3 2"/>
        <circle cx="40" cy="45" r="4" fill="${t}"/><circle cx="38.8" cy="43.8" r="1.3" fill="#FFFFFF"/>
        <circle cx="60" cy="45" r="4" fill="${t}"/><circle cx="58.8" cy="43.8" r="1.3" fill="#FFFFFF"/>
        <ellipse cx="50" cy="55" rx="6.5" ry="4.5" fill="${t}"/>
        <path d="M43 63 Q50 69 57 63" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M47 66 Q50 74 53 66" fill="#E8A090" fill-opacity="${r?"0.9":"0.25"}" stroke="${t}" stroke-width="2"/>
        <path d="M34 76 Q50 82 66 76" fill="none" stroke="#2E5E4E" stroke-width="4" stroke-linecap="round"/>
      `;break;case"lapin":l=`
        <ellipse cx="37" cy="24" rx="8.5" ry="20" transform="rotate(-6 37 24)" fill="#FAF6EE" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <ellipse cx="63" cy="24" rx="8.5" ry="20" transform="rotate(6 63 24)" fill="#FAF6EE" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <ellipse cx="37" cy="25" rx="4" ry="12" transform="rotate(-6 37 25)" fill="#E8A090" fill-opacity="${r?"0.75":"0.22"}" stroke="${t}" stroke-width="1.6"/>
        <ellipse cx="63" cy="25" rx="4" ry="12" transform="rotate(6 63 25)" fill="#E8A090" fill-opacity="${r?"0.75":"0.22"}" stroke="${t}" stroke-width="1.6"/>
        <circle cx="50" cy="63" r="24" fill="#FAF6EE" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="40" cy="57" r="3.8" fill="${t}"/><circle cx="38.8" cy="55.8" r="1.2" fill="#FFFFFF"/>
        <circle cx="60" cy="57" r="3.8" fill="${t}"/><circle cx="58.8" cy="55.8" r="1.2" fill="#FFFFFF"/>
        <ellipse cx="33" cy="64" rx="4.5" ry="2.5" fill="#E8A090" fill-opacity="${r?"0.6":"0.22"}"/>
        <ellipse cx="67" cy="64" rx="4.5" ry="2.5" fill="#E8A090" fill-opacity="${r?"0.6":"0.22"}"/>
        <polygon points="46,62 54,62 50,66" fill="#E8A090" fill-opacity="${r?"1":"0.35"}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M43 70 Q50 75 57 70" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>
      `;break;case"poule":l=`
        <path d="M35 24 Q42 10 50 20 Q58 10 65 24" fill="#B84A39" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="50" cy="54" rx="27" ry="25" fill="#FFF3D6" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <path d="M27 52 Q36 44 42 56 Q34 64 27 52 Z" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="55" cy="44" r="3.8" fill="${t}"/><circle cx="53.8" cy="42.8" r="1.2" fill="#FFFFFF"/>
        <polygon points="62,48 77,53 62,58" fill="#D9A13B" fill-opacity="${r?"1":"0.3"}" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M42 79 L42 88 M37 88 L47 88 M58 79 L58 88 M53 88 L63 88" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      `;break;case"poisson":l=`
        <path d="M68 50 L90 30 Q94 50 90 70 Z" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M38 30 Q46 18 56 30" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="43" cy="51" rx="28" ry="20" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="27" cy="46" r="4.5" fill="#FFFFFF" stroke="${t}" stroke-width="2"/>
        <circle cx="26.5" cy="46" r="2.2" fill="${t}"/>
        <path d="M21 56 Q27 61 34 57" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M42 39 Q48 45 42 51 M42 51 Q48 57 42 63 M52 41 Q58 47 52 53 M52 53 Q58 59 52 65" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>
        <circle cx="13" cy="34" r="3.5" fill="none" stroke="${t}" stroke-width="2"/>
        <circle cx="17" cy="23" r="2.5" fill="none" stroke="${t}" stroke-width="2"/>
      `;break;case"papillon":l=`
        <ellipse cx="29" cy="39" rx="19" ry="15" transform="rotate(-12 29 39)" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <ellipse cx="71" cy="39" rx="19" ry="15" transform="rotate(12 71 39)" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <ellipse cx="33" cy="65" rx="15" ry="12" transform="rotate(10 33 65)" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <ellipse cx="67" cy="65" rx="15" ry="12" transform="rotate(-10 67 65)" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="27" cy="38" r="6" fill="#FAF6EE" fill-opacity="${r?"0.85":"0.4"}" stroke="${t}" stroke-width="2"/>
        <circle cx="73" cy="38" r="6" fill="#FAF6EE" fill-opacity="${r?"0.85":"0.4"}" stroke="${t}" stroke-width="2"/>
        <circle cx="33" cy="65" r="4.5" fill="#FAF6EE" fill-opacity="${r?"0.85":"0.4"}" stroke="${t}" stroke-width="2"/>
        <circle cx="67" cy="65" r="4.5" fill="#FAF6EE" fill-opacity="${r?"0.85":"0.4"}" stroke="${t}" stroke-width="2"/>
        <rect x="45" y="29" width="10" height="46" rx="5" fill="#2E5E4E" fill-opacity="${r?"1":"0.28"}" stroke="${t}" stroke-width="2.6"/>
        <circle cx="50" cy="24" r="7" fill="#2E5E4E" fill-opacity="${r?"1":"0.28"}" stroke="${t}" stroke-width="2.6"/>
        <path d="M46 18 Q37 9 32 13 M54 18 Q63 9 68 13" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>
      `;break;case"pomme":l=`
        <path d="M50 32 C30 22 16 42 22 66 C27 83 43 84 50 78 C57 84 73 83 78 66 C84 42 70 22 50 32 Z" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <ellipse cx="35" cy="52" rx="4.5" ry="9" transform="rotate(-15 35 52)" fill="#FFFFFF" fill-opacity="${r?"0.45":"0.5"}" stroke="${t}" stroke-width="1.2" stroke-opacity="0.3"/>
        <path d="M50 32 Q53 16 60 12" fill="none" stroke="${t}" stroke-width="3" stroke-linecap="round"/>
        <path d="M53 20 Q69 13 74 24 Q62 29 53 20 Z" fill="#2E5E4E" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="42" cy="54" r="2.5" fill="${t}"/><circle cx="58" cy="54" r="2.5" fill="${t}"/>
        <path d="M45 62 Q50 66 55 62" fill="none" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
      `;break;case"banane":l=`
        <path d="M18 68 C30 84 70 79 84 32 C86 25 81 20 76 24 C66 48 44 62 21 56 C15 55 14 62 18 68 Z" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M27 64 Q53 66 74 35" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>
        <path d="M77 23 L84 15" stroke="${t}" stroke-width="3.5" stroke-linecap="round"/>
      `;break;case"cerise":l=`
        <path d="M33 56 Q44 24 52 16 Q60 24 67 56" fill="none" stroke="${t}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M52 16 Q68 13 73 24 Q60 27 52 16 Z" fill="#2E5E4E" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="33" cy="68" r="14" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="67" cy="68" r="14" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <path d="M26 63 Q28 59 32 59 M60 63 Q62 59 66 59" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="${r?"0.8":"0.4"}"/>
      `;break;case"fraise":l=`
        <path d="M50 32 C32 32 23 44 26 59 C29 73 41 85 50 86 C59 85 71 73 74 59 C77 44 68 32 50 32 Z" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M50 32 L36 22 L45 27 L50 17 L55 27 L64 22 L50 32 Z" fill="#2E5E4E" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M32 34 Q42 29 50 33 Q58 29 68 34 Q60 39 50 37 Q40 39 32 34 Z" fill="#2E5E4E" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="38" cy="48" r="2" fill="${r?"#D9A13B":t}"/>
        <circle cx="50" cy="45" r="2" fill="${r?"#D9A13B":t}"/>
        <circle cx="62" cy="48" r="2" fill="${r?"#D9A13B":t}"/>
        <circle cx="43" cy="59" r="2" fill="${r?"#D9A13B":t}"/>
        <circle cx="57" cy="59" r="2" fill="${r?"#D9A13B":t}"/>
        <circle cx="50" cy="72" r="2" fill="${r?"#D9A13B":t}"/>
      `;break;case"poire":l=`
        <path d="M50 22 C38 22 36 38 30 50 C22 65 32 84 50 84 C68 84 78 65 70 50 C64 38 62 22 50 22 Z" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <ellipse cx="40" cy="60" rx="4.5" ry="8.5" fill="#FFFFFF" fill-opacity="${r?"0.45":"0.4"}"/>
        <line x1="50" y1="11" x2="50" y2="22" stroke="${t}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M50 15 Q64 10 68 19 Q57 22 50 15 Z" fill="#2E5E4E" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
      `;break;case"raisin":l=`
        <path d="M50 13 L50 25 M50 18 Q65 13 69 22 Q58 26 50 18 Z" fill="#2E5E4E" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="38" cy="38" r="10" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.6"/>
        <circle cx="54" cy="38" r="10" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.6"/>
        <circle cx="66" cy="41" r="9" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.6"/>
        <circle cx="43" cy="54" r="10" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.6"/>
        <circle cx="59" cy="54" r="10" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.6"/>
        <circle cx="51" cy="70" r="10" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.6"/>
      `;break;case"voiture":l=`
        <path d="M13 62 L13 46 L27 30 L68 30 L87 46 L87 62 Z" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="31,34 48,34 48,46 23,46" fill="#FAF6EE" fill-opacity="${r?"1":"0.6"}" stroke="${t}" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="53,34 66,34 76,46 53,46" fill="#FAF6EE" fill-opacity="${r?"1":"0.6"}" stroke="${t}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="83" cy="53" r="3" fill="#D9A13B" stroke="${t}" stroke-width="1.8"/>
        <circle cx="30" cy="66" r="10" fill="#4D708A" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="30" cy="66" r="4" fill="#FAF6EE" stroke="${t}" stroke-width="2"/>
        <circle cx="70" cy="66" r="10" fill="#4D708A" fill-opacity="${r?"1":"0.25"}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="70" cy="66" r="4" fill="#FAF6EE" stroke="${t}" stroke-width="2"/>
      `;break;case"velo":l=`
        <circle cx="25" cy="64" r="14" fill="none" stroke="${t}" stroke-width="2.8"/>
        <circle cx="25" cy="64" r="3" fill="${t}"/>
        <circle cx="75" cy="64" r="14" fill="none" stroke="${t}" stroke-width="2.8"/>
        <circle cx="75" cy="64" r="3" fill="${t}"/>
        <path d="M25 64 L45 41 L66 41 L75 64 M45 41 L50 64 L25 64 M66 41 L63 31 L72 31" fill="none" stroke="${r?"#2E5E4E":t}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M39 38 L50 38" stroke="#B84A39" stroke-width="4" stroke-linecap="round"/>
      `;break;case"train":l=`
        <circle cx="67" cy="14" r="5" fill="#FAF6EE" stroke="${t}" stroke-width="2"/>
        <circle cx="77" cy="10" r="4" fill="#FAF6EE" stroke="${t}" stroke-width="1.8"/>
        <rect x="16" y="34" width="68" height="32" rx="6" fill="#2E5E4E" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <rect x="22" y="22" width="22" height="14" rx="3" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.4"/>
        <rect x="26" y="26" width="12" height="8" rx="2" fill="#FAF6EE" stroke="${t}" stroke-width="1.8"/>
        <rect x="58" y="20" width="14" height="14" rx="2" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.4"/>
        <circle cx="31" cy="72" r="9" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <circle cx="69" cy="72" r="9" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
      `;break;case"bateau":l=`
        <polygon points="14,58 86,58 72,77 28,77" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="48,14 48,54 77,54" fill="#FAF6EE" fill-opacity="${r?"1":"0.4"}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="44,22 44,54 24,54" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="50" cy="67" r="4" fill="#FAF6EE" stroke="${t}" stroke-width="2"/>
        <path d="M12 83 Q25 79 38 83 T64 83 T90 83" fill="none" stroke="#4D708A" stroke-width="2.5" stroke-linecap="round"/>
      `;break;case"avion":l=`
        <path d="M14 52 L42 48 L56 18 L65 18 L59 48 L84 48 L89 54 L59 58 L65 82 L56 82 L42 58 L14 54 Z" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="48" cy="53" r="3" fill="#FAF6EE" stroke="${t}" stroke-width="1.8"/>
        <circle cx="60" cy="53" r="3" fill="#FAF6EE" stroke="${t}" stroke-width="1.8"/>
        <circle cx="72" cy="53" r="3" fill="#FAF6EE" stroke="${t}" stroke-width="1.8"/>
      `;break;case"maison":l=`
        <rect x="65" y="18" width="10" height="16" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.4"/>
        <circle cx="72" cy="11" r="3.5" fill="none" stroke="${t}" stroke-width="1.8"/>
        <polygon points="50,15 15,46 85,46" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="23" y="46" width="54" height="36" rx="2" fill="#FAF6EE" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <rect x="43" y="57" width="14" height="25" rx="7" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.4"/>
        <rect x="28" y="54" width="10" height="10" rx="2" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2"/>
        <rect x="62" y="54" width="10" height="10" rx="2" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2"/>
      `;break;case"soleil":l=`
        <circle cx="50" cy="50" r="20" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <path d="M50 12 V23 M50 77 V88 M12 50 H23 M77 50 H88 M23 23 L31 31 M69 69 L77 77 M77 23 L69 31 M31 69 L23 77" stroke="${r?"#B84A39":t}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="43" cy="46" r="2.8" fill="${t}"/><circle cx="57" cy="46" r="2.8" fill="${t}"/>
        <ellipse cx="38" cy="52" rx="3.5" ry="2" fill="#E8A090" fill-opacity="${r?"0.7":"0.3"}"/>
        <ellipse cx="62" cy="52" rx="3.5" ry="2" fill="#E8A090" fill-opacity="${r?"0.7":"0.3"}"/>
        <path d="M43 55 Q50 61 57 55" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round"/>
      `;break;case"fleur":l=`
        <path d="M50 62 V88" stroke="#2E5E4E" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M50 78 Q36 72 34 80 Q44 85 50 78 Z" fill="#2E5E4E" fill-opacity="${i}" stroke="${t}" stroke-width="2.2"/>
        <circle cx="50" cy="24" r="11" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.5"/>
        <circle cx="69" cy="38" r="11" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.5"/>
        <circle cx="62" cy="59" r="11" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.5"/>
        <circle cx="38" cy="59" r="11" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.5"/>
        <circle cx="31" cy="38" r="11" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.5"/>
        <circle cx="50" cy="43" r="11" fill="#D9A13B" fill-opacity="${r?"1":"0.28"}" stroke="${t}" stroke-width="2.6"/>
        <circle cx="46" cy="41" r="1.8" fill="${t}"/><circle cx="54" cy="41" r="1.8" fill="${t}"/>
        <path d="M46 46 Q50 49 54 46" fill="none" stroke="${t}" stroke-width="1.8" stroke-linecap="round"/>
      `;break;case"livre":l=`
        <rect x="20" y="20" width="60" height="58" rx="5" fill="#4D708A" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <rect x="26" y="25" width="48" height="48" rx="2" fill="#FAF6EE" fill-opacity="${r?"1":"0.5"}" stroke="${t}" stroke-width="2"/>
        <line x1="50" y1="20" x2="50" y2="78" stroke="${t}" stroke-width="2.6"/>
        <polygon points="38,38 40,44 46,44 41,48 43,54 38,50 33,54 35,48 30,44 36,44" fill="#D9A13B" fill-opacity="${r?"1":"0.35"}" stroke="${t}" stroke-width="1.6"/>
        <line x1="56" y1="38" x2="68" y2="38" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="56" y1="47" x2="68" y2="47" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="56" y1="56" x2="65" y2="56" stroke="${t}" stroke-width="2.2" stroke-linecap="round"/>
      `;break;case"ballon":l=`
        <circle cx="50" cy="50" r="28" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.8"/>
        <path d="M23 44 Q50 58 77 44 M50 22 Q37 50 50 78 M50 22 Q63 50 50 78" fill="none" stroke="${t}" stroke-width="2.4"/>
        <circle cx="50" cy="50" r="6" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2"/>
      `;break;case"chaise":l=`
        <rect x="30" y="18" width="40" height="20" rx="5" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="2.6"/>
        <path d="M32 38 V54 H68 V38" fill="none" stroke="${t}" stroke-width="2.8" stroke-linecap="round"/>
        <rect x="28" y="52" width="44" height="8" rx="3" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.6"/>
        <path d="M33 60 V82 M67 60 V82" stroke="${t}" stroke-width="3.2" stroke-linecap="round"/>
      `;break;case"cercle":l=`
        <circle cx="50" cy="50" r="30" fill="#B84A39" fill-opacity="${i}" stroke="${t}" stroke-width="3"/>
        <circle cx="50" cy="50" r="20" fill="none" stroke="${t}" stroke-width="1.8" stroke-dasharray="4 4" opacity="0.5"/>
      `;break;case"carre":l=`
        <rect x="21" y="21" width="58" height="58" rx="6" fill="#2E5E4E" fill-opacity="${i}" stroke="${t}" stroke-width="3"/>
        <rect x="31" y="31" width="38" height="38" rx="3" fill="none" stroke="${t}" stroke-width="1.8" stroke-dasharray="4 4" opacity="0.5"/>
      `;break;case"triangle":l=`
        <polygon points="50,16 84,80 16,80" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="50,36 68,71 32,71" fill="none" stroke="${t}" stroke-width="1.8" stroke-dasharray="4 4" opacity="0.5"/>
      `;break;case"etoile":l=`
        <polygon points="50,13 60,37 86,39 66,57 73,83 50,69 27,83 34,57 14,39 40,37" fill="#D9A13B" fill-opacity="${i}" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="44" cy="48" r="2.2" fill="${t}"/><circle cx="56" cy="48" r="2.2" fill="${t}"/>
        <path d="M46 54 Q50 58 54 54" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>
      `;break;case"nuage":l=`
        <path d="M26 70 H74 A16 16 0 0 0 76 39 A22 22 0 0 0 34 34 A18 18 0 0 0 26 70 Z" fill="#E6F4FA" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="42" cy="51" r="2.4" fill="${t}"/><circle cx="58" cy="51" r="2.4" fill="${t}"/>
        <path d="M46 57 Q50 61 54 57" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>
      `;break;case"grenouille":l=`
        <circle cx="34" cy="34" r="10" fill="#6BBF59" stroke="${t}" stroke-width="2.6"/>
        <circle cx="66" cy="34" r="10" fill="#6BBF59" stroke="${t}" stroke-width="2.6"/>
        <circle cx="34" cy="34" r="4" fill="#FFFFFF"/><circle cx="34" cy="34" r="2" fill="${t}"/>
        <circle cx="66" cy="34" r="4" fill="#FFFFFF"/><circle cx="66" cy="34" r="2" fill="${t}"/>
        <ellipse cx="50" cy="58" rx="30" ry="22" fill="#7ED957" stroke="${t}" stroke-width="2.8"/>
        <ellipse cx="50" cy="64" rx="18" ry="11" fill="#E9F7CA"/>
        <path d="M36 53 Q50 64 64 53" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round"/>
      `;break;case"abeille":l=`
        <ellipse cx="38" cy="32" rx="12" ry="16" transform="rotate(-20 38 32)" fill="#E6F4FA" stroke="${t}" stroke-width="2.4"/>
        <ellipse cx="62" cy="32" rx="12" ry="16" transform="rotate(20 62 32)" fill="#E6F4FA" stroke="${t}" stroke-width="2.4"/>
        <ellipse cx="50" cy="58" rx="26" ry="18" fill="#F6C945" stroke="${t}" stroke-width="2.8"/>
        <path d="M42 41 V75 M54 41 V75 M66 44 V72" stroke="${t}" stroke-width="4"/>
        <circle cx="32" cy="54" r="3" fill="${t}"/>
        <path d="M28 62 Q33 66 37 62" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>
      `;break;case"carotte":l=`
        <path d="M44 26 Q38 10 47 16 Q52 8 55 17 Q64 10 56 26" fill="#2E6F40" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M35 28 Q50 22 65 28 L52 86 Q50 90 48 86 Z" fill="#F4A261" stroke="${t}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M42 44 H52 M46 60 H56" stroke="${t}" stroke-width="2" stroke-linecap="round"/>
      `;break;case"chateau":l=`
        <rect x="20" y="40" width="60" height="44" fill="#F4E7C8" stroke="${t}" stroke-width="2.8"/>
        <polygon points="18,40 28,18 38,40" fill="#B84A39" stroke="${t}" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="62,40 72,18 82,40" fill="#B84A39" stroke="${t}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M40 84 V60 A10 10 0 0 1 60 60 V84 Z" fill="#8C5A3C" stroke="${t}" stroke-width="2.6"/>
        <path d="M38 40 V32 H44 V40 H50 V32 H56 V40 H62" fill="none" stroke="${t}" stroke-width="2.6"/>
      `;break}return`<g transform="translate(${c}, ${s}) scale(${o})">${l}</g>`}function d(n,c,s,k){const e=k,o={1:[[.5,.5]],2:[[.28,.28],[.72,.72]],3:[[.28,.28],[.5,.5],[.72,.72]],4:[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],5:[[.28,.28],[.72,.28],[.5,.5],[.28,.72],[.72,.72]],6:[[.28,.25],[.72,.25],[.28,.5],[.72,.5],[.28,.75],[.72,.75]]},r=(o[Math.max(1,Math.min(6,n))]??o[1]).map(([t,i])=>`<circle cx="${c+t*e}" cy="${s+i*e}" r="${e*.095}" fill="#3D2B1F"/>`).join("");return`<rect x="${c}" y="${s}" width="${e}" height="${e}" rx="${e*.18}" fill="#FFFFFF" stroke="#3D2B1F" stroke-width="2.4"/>${r}`}function $(n,c,s,k){const e=k,o=k;let r=`<rect x="${c+e*.22}" y="${s+o*.48}" width="${e*.56}" height="${o*.4}" rx="${e*.14}" fill="#F4C794" stroke="#3D2B1F" stroke-width="2.2"/>`;for(let t=0;t<Math.min(5,n);t++){const i=c+e*(.2+t*.13),l=t===0?o*.26:o*.36,a=s+o*.52-l;r+=`<rect x="${i}" y="${a}" width="${e*.1}" height="${l}" rx="${e*.05}" fill="#F4C794" stroke="#3D2B1F" stroke-width="2"/>`}return r}export{d as a,$ as b,f as r};
