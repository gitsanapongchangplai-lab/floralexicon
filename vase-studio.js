/* ============================================================================
   FLORA LEXICON — INTERACTIVE VIRTUAL VASE STUDIO
   Supports 8 Artisan Vases, 8 Botanical Greenery Stems, 800+ Verified Blooms,
   Direct Drag & Drop, Live Stem Physics, Harmony/Pet/Etiquette Intelligence,
   Saved Snapshots & High-Res PNG Export.
   ============================================================================ */

(function (global) {
  'use strict';

  const STAGE_W = 400;
  const STAGE_H = 500;
  const STUDIO_STORAGE_KEY = 'flora_lexicon_studio_v2';
  const SNAPSHOTS_STORAGE_KEY = 'flora_lexicon_snapshots_v2';

  // --------------------------------------------------------------------------
  // 1. ARTISAN VASE CATALOG (8 Distinct Selectable Vases)
  // --------------------------------------------------------------------------
  const VASES = [
    {
      id: 'glass-cylinder',
      nameTh: 'แก้วใสทรงกระบอก',
      nameEn: 'Clear Glass Cylinder',
      isGlass: true,
      neckX: 200, neckY: 292, bottomY: 448, neckSpread: 38,
      clipPath: 'M144,292 L256,292 L254,444 Q254,458 200,458 Q146,458 146,444 Z',
      backSvg: `
        <defs>
          <linearGradient id="gcWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D7EBEF" stop-opacity="0.52"/>
            <stop offset="100%" stop-color="#B0CFD6" stop-opacity="0.65"/>
          </linearGradient>
        </defs>
        <ellipse cx="200" cy="458" rx="64" ry="11" fill="rgba(31,36,33,0.14)"/>
        <path d="M144,292 L256,292 L254,444 Q254,458 200,458 Q146,458 146,444 Z" fill="rgba(235,244,246,0.34)" stroke="rgba(140,165,172,0.55)" stroke-width="1.5"/>
        <path d="M147,356 L253,356 L252,443 Q252,455 200,455 Q148,455 148,443 Z" fill="url(#gcWater)"/>
        <ellipse cx="200" cy="356" rx="53" ry="7" fill="rgba(255,255,255,0.48)" stroke="rgba(165,195,204,0.65)" stroke-width="1"/>
        <ellipse cx="200" cy="292" rx="56" ry="8" fill="rgba(255,255,255,0.32)" stroke="rgba(145,170,178,0.65)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <defs>
          <linearGradient id="gcGlassSheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
            <stop offset="18%" stop-color="#FFFFFF" stop-opacity="0.16"/>
            <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.02"/>
            <stop offset="84%" stop-color="#FFFFFF" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.44"/>
          </linearGradient>
        </defs>
        <path d="M144,292 L256,292 L254,444 Q254,458 200,458 Q146,458 146,444 Z" fill="url(#gcGlassSheen)" stroke="rgba(130,158,166,0.55)" stroke-width="1.5"/>
        <path d="M156,304 L156,438" stroke="rgba(255,255,255,0.72)" stroke-width="5" stroke-linecap="round"/>
        <path d="M242,308 L242,432" stroke="rgba(255,255,255,0.42)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M144,292 Q200,302 256,292" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2"/>
        <path d="M147,356 Q200,364 253,356" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="1.4"/>
        <ellipse cx="200" cy="449" rx="50" ry="6" fill="rgba(255,255,255,0.34)"/>
      `
    },
    {
      id: 'ceramic-cream',
      nameTh: 'เซรามิกมินิมอล',
      nameEn: 'Matte Cream Ceramic',
      isGlass: false,
      neckX: 200, neckY: 294, bottomY: 442, neckSpread: 26,
      clipPath: 'M165,294 L235,294 L248,448 L152,448 Z',
      backSvg: `
        <ellipse cx="200" cy="458" rx="68" ry="12" fill="rgba(31,36,33,0.16)"/>
        <ellipse cx="200" cy="294" rx="34" ry="7" fill="#C7BEAE" stroke="#B6AC9A" stroke-width="1.2"/>
      `,
      frontSvg: `
        <defs>
          <linearGradient id="ccBody" x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stop-color="#FBF8F1"/>
            <stop offset="32%" stop-color="#F2ECE0"/>
            <stop offset="72%" stop-color="#DFD6C5"/>
            <stop offset="100%" stop-color="#C9BEAA"/>
          </linearGradient>
        </defs>
        <path d="M166,294 C166,318 130,342 132,394 C134,434 156,456 200,458 C244,456 266,434 268,394 C270,342 234,318 234,294 Q200,302 166,294 Z" fill="url(#ccBody)" stroke="#C8BEA9" stroke-width="1.4"/>
        <path d="M150,366 C146,396 156,426 172,440" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="7" stroke-linecap="round"/>
        <path d="M166,294 Q200,302 234,294" fill="none" stroke="#FFFDF8" stroke-width="2.2"/>
        <path d="M142,392 Q200,404 258,392" fill="none" stroke="rgba(165,152,132,0.22)" stroke-width="1.5"/>
        <path d="M144,404 Q200,415 256,404" fill="none" stroke="rgba(165,152,132,0.16)" stroke-width="1.2"/>
      `
    },
    {
      id: 'porcelain-blue',
      nameTh: 'ลายครามพอร์ซเลน',
      nameEn: 'Blue & White Porcelain',
      isGlass: false,
      neckX: 200, neckY: 290, bottomY: 444, neckSpread: 28,
      clipPath: 'M164,290 L236,290 L248,448 L152,448 Z',
      backSvg: `
        <ellipse cx="200" cy="458" rx="66" ry="11" fill="rgba(31,36,33,0.18)"/>
        <ellipse cx="200" cy="290" rx="37" ry="7" fill="#CFD8E6" stroke="#2D4C8A" stroke-width="1.4"/>
      `,
      frontSvg: `
        <defs>
          <linearGradient id="pbBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="35%" stop-color="#F7FAFE"/>
            <stop offset="76%" stop-color="#DFE7F2"/>
            <stop offset="100%" stop-color="#C2CFE3"/>
          </linearGradient>
        </defs>
        <path d="M163,290 C168,312 174,316 158,332 C136,354 134,402 150,434 C158,450 174,457 200,458 C226,457 242,450 250,434 C266,402 264,354 242,332 C226,316 232,312 237,290 Q200,298 163,290 Z" fill="url(#pbBody)" stroke="#9AB0CF" stroke-width="1.3"/>
        <path d="M167,298 Q200,305 233,298" fill="none" stroke="#2A4B8D" stroke-width="2.6"/>
        <path d="M160,326 Q200,335 240,326" fill="none" stroke="#2A4B8D" stroke-width="1.6" stroke-dasharray="4 3"/>
        <!-- Chinoiserie botanical scroll & peony motif -->
        <g stroke="#2B4E94" fill="none" stroke-width="1.4" opacity="0.85">
          <path d="M156,396 C172,374 190,362 208,376 C224,388 238,376 246,360"/>
          <path d="M162,420 C184,404 206,406 236,416"/>
          <path d="M196,374 C192,358 206,352 212,364 C222,358 228,370 218,378 C224,390 210,396 202,386 C190,392 184,380 196,374 Z" fill="#3B62AE" fill-opacity="0.18"/>
          <path d="M174,386 Q168,374 178,372 Q184,380 174,386 Z" fill="#2B4E94" fill-opacity="0.22"/>
          <path d="M228,392 Q240,388 238,398 Q228,402 228,392 Z" fill="#2B4E94" fill-opacity="0.22"/>
          <path d="M188,412 Q180,424 192,426 Q198,418 188,412 Z" fill="#2B4E94" fill-opacity="0.22"/>
          <path d="M214,408 Q222,420 210,424 Q204,416 214,408 Z" fill="#2B4E94" fill-opacity="0.22"/>
        </g>
        <path d="M158,442 Q200,451 242,442" fill="none" stroke="#2A4B8D" stroke-width="2.4"/>
        <path d="M152,356 C146,386 154,418 166,434" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="6" stroke-linecap="round"/>
      `
    },
    {
      id: 'terracotta',
      nameTh: 'ดินเผาเทอร์ราคอตตา',
      nameEn: 'Artisan Terracotta',
      isGlass: false,
      neckX: 200, neckY: 292, bottomY: 444, neckSpread: 28,
      clipPath: 'M162,292 L238,292 L248,448 L152,448 Z',
      backSvg: `
        <ellipse cx="200" cy="458" rx="68" ry="12" fill="rgba(31,36,33,0.18)"/>
        <ellipse cx="200" cy="292" rx="37" ry="7" fill="#7D3B28" stroke="#6E3322" stroke-width="1.2"/>
      `,
      frontSvg: `
        <defs>
          <linearGradient id="tcBody" x1="0" y1="0" x2="1" y2="0.1">
            <stop offset="0%" stop-color="#D47A5B"/>
            <stop offset="35%" stop-color="#C26447"/>
            <stop offset="74%" stop-color="#A64E35"/>
            <stop offset="100%" stop-color="#873D28"/>
          </linearGradient>
        </defs>
        <!-- Amphora handles -->
        <path d="M164,312 C126,312 122,358 140,378" fill="none" stroke="#B65B40" stroke-width="8" stroke-linecap="round"/>
        <path d="M236,312 C274,312 278,358 260,378" fill="none" stroke="#964630" stroke-width="8" stroke-linecap="round"/>
        <path d="M163,292 C166,314 142,336 140,382 C138,426 160,455 200,458 C240,455 262,426 260,382 C258,336 234,314 237,292 Q200,301 163,292 Z" fill="url(#tcBody)" stroke="#8E422C" stroke-width="1.3"/>
        <path d="M155,356 C150,388 158,422 174,438" fill="none" stroke="rgba(255,228,214,0.28)" stroke-width="7" stroke-linecap="round"/>
        <path d="M144,368 Q200,378 256,368" fill="none" stroke="rgba(255,235,220,0.25)" stroke-width="2"/>
        <path d="M163,292 Q200,301 237,292" fill="none" stroke="#E49678" stroke-width="2.4"/>
      `
    },
    {
      id: 'amber-glass',
      nameTh: 'แก้วลอนสีอำพัน',
      nameEn: 'Ribbed Amber Glass',
      isGlass: true,
      neckX: 200, neckY: 298, bottomY: 448, neckSpread: 30,
      clipPath: 'M165,298 C165,326 138,348 140,400 C142,440 164,458 200,458 C236,458 258,440 260,400 C262,348 235,326 235,298 Z',
      backSvg: `
        <ellipse cx="200" cy="458" rx="64" ry="11" fill="rgba(120,66,18,0.2)"/>
        <path d="M165,298 C165,326 138,348 140,400 C142,440 164,458 200,458 C236,458 258,440 260,400 C262,348 235,326 235,298 Z" fill="rgba(218,144,58,0.28)" stroke="rgba(176,104,34,0.6)" stroke-width="1.5"/>
        <path d="M144,376 L256,376 C256,432 234,454 200,455 C166,454 144,432 144,376 Z" fill="rgba(196,118,36,0.34)"/>
        <ellipse cx="200" cy="298" rx="35" ry="6.5" fill="rgba(240,185,112,0.42)" stroke="rgba(166,98,30,0.65)" stroke-width="1.4"/>
      `,
      frontSvg: `
        <defs>
          <linearGradient id="agSheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#D98A32" stop-opacity="0.45"/>
            <stop offset="22%" stop-color="#FFF2D6" stop-opacity="0.32"/>
            <stop offset="50%" stop-color="#E8A24A" stop-opacity="0.14"/>
            <stop offset="82%" stop-color="#B86618" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#8A440C" stop-opacity="0.5"/>
          </linearGradient>
        </defs>
        <path d="M165,298 C165,326 138,348 140,400 C142,440 164,458 200,458 C236,458 258,440 260,400 C262,348 235,326 235,298 Z" fill="url(#agSheen)" stroke="rgba(150,86,22,0.65)" stroke-width="1.5"/>
        <!-- Ribbed vertical glass flutes -->
        <g stroke="rgba(255,245,224,0.42)" stroke-width="2" fill="none">
          <path d="M162,340 Q154,396 168,446"/>
          <path d="M180,334 Q175,396 184,452"/>
          <path d="M200,332 L200,454"/>
          <path d="M220,334 Q225,396 216,452"/>
          <path d="M238,340 Q246,396 232,446"/>
        </g>
        <path d="M165,298 Q200,305 235,298" fill="none" stroke="rgba(255,244,218,0.85)" stroke-width="2.2"/>
      `
    },
    {
      id: 'ikebana-bowl',
      nameTh: 'ถาดอิเคบานะญี่ปุ่น',
      nameEn: 'Ikebana Suiban Bowl',
      isGlass: false,
      neckX: 200, neckY: 382, bottomY: 432, neckSpread: 68,
      clipPath: 'M102,382 L298,382 L276,442 L124,442 Z',
      backSvg: `
        <ellipse cx="200" cy="456" rx="92" ry="12" fill="rgba(31,36,33,0.18)"/>
        <ellipse cx="200" cy="384" rx="100" ry="16" fill="#2A312E" stroke="#1E2421" stroke-width="1.5"/>
        <ellipse cx="200" cy="386" rx="90" ry="12" fill="rgba(182,212,216,0.45)"/>
        <!-- Brass Kenzan pin frog -->
        <ellipse cx="196" cy="388" rx="22" ry="6" fill="#B5934B" stroke="#8C6E2E" stroke-width="1"/>
      `,
      frontSvg: `
        <defs>
          <linearGradient id="ikBowl" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#3E4742"/>
            <stop offset="30%" stop-color="#2E3531"/>
            <stop offset="78%" stop-color="#1E2421"/>
            <stop offset="100%" stop-color="#141816"/>
          </linearGradient>
        </defs>
        <path d="M100,384 C104,424 128,448 164,452 L164,458 L236,458 L236,452 C272,448 296,424 300,384 Q200,402 100,384 Z" fill="url(#ikBowl)" stroke="#181D1A" stroke-width="1.4"/>
        <path d="M100,384 Q200,402 300,384" fill="none" stroke="#68746C" stroke-width="2"/>
        <path d="M118,404 C126,422 142,434 162,440" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="5" stroke-linecap="round"/>
      `
    },
    {
      id: 'bud-vase',
      nameTh: 'บัดแจกันหยดน้ำ',
      nameEn: 'Teardrop Bud Vase',
      isGlass: true,
      neckX: 200, neckY: 288, bottomY: 448, neckSpread: 14,
      clipPath: 'M184,288 L216,288 L216,328 C252,354 256,410 236,444 Q220,458 200,458 Q180,458 164,444 C144,410 148,354 184,328 Z',
      backSvg: `
        <ellipse cx="200" cy="458" rx="54" ry="10" fill="rgba(31,36,33,0.14)"/>
        <path d="M184,288 L216,288 L216,328 C252,354 256,410 236,444 Q220,458 200,458 Q180,458 164,444 C144,410 148,354 184,328 Z" fill="rgba(232,242,238,0.34)" stroke="rgba(130,158,148,0.6)" stroke-width="1.5"/>
        <path d="M154,394 L246,394 C244,432 224,455 200,455 C176,455 156,432 154,394 Z" fill="rgba(182,216,208,0.52)"/>
        <ellipse cx="200" cy="288" rx="16" ry="4" fill="rgba(255,255,255,0.45)" stroke="rgba(130,158,148,0.7)" stroke-width="1.3"/>
      `,
      frontSvg: `
        <defs>
          <linearGradient id="bvSheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.5"/>
            <stop offset="28%" stop-color="#FFFFFF" stop-opacity="0.1"/>
            <stop offset="76%" stop-color="#FFFFFF" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.45"/>
          </linearGradient>
        </defs>
        <path d="M184,288 L216,288 L216,328 C252,354 256,410 236,444 Q220,458 200,458 Q180,458 164,444 C144,410 148,354 184,328 Z" fill="url(#bvSheen)" stroke="rgba(128,154,146,0.58)" stroke-width="1.5"/>
        <path d="M168,366 C158,392 162,422 178,438" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="5" stroke-linecap="round"/>
        <path d="M184,288 Q200,293 216,288" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="2"/>
      `
    },
    {
      id: 'bouquet-wrap',
      nameTh: 'ห่อช่อบูเกต์ลินิน',
      nameEn: 'French Linen Bouquet',
      isGlass: false,
      neckX: 200, neckY: 282, bottomY: 452, neckSpread: 44,
      clipPath: 'M122,270 L278,270 L226,464 L174,464 Z',
      backSvg: `
        <ellipse cx="200" cy="466" rx="46" ry="8" fill="rgba(31,36,33,0.14)"/>
        <!-- Back kraft/linen paper fan -->
        <polygon points="200,458 98,246 156,222 200,264 244,222 302,246" fill="#E3D4BC" stroke="#CBB89A" stroke-width="1.4"/>
        <polygon points="200,458 122,258 172,242 228,242 278,258" fill="#EFE4D2" stroke="#D4C4AA" stroke-width="1.2"/>
      `,
      frontSvg: `
        <defs>
          <linearGradient id="bwLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F6EFE3"/>
            <stop offset="100%" stop-color="#DFCEB4"/>
          </linearGradient>
          <linearGradient id="bwRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#EDE0CC"/>
            <stop offset="100%" stop-color="#CEB999"/>
          </linearGradient>
        </defs>
        <!-- Folded front paper cone -->
        <polygon points="118,284 200,322 210,462 182,462" fill="url(#bwLeft)" stroke="#C8B496" stroke-width="1.3"/>
        <polygon points="282,284 200,322 190,462 218,462" fill="url(#bwRight)" stroke="#BFA988" stroke-width="1.3"/>
        <!-- Silk Botanical Ribbon & Bow -->
        <rect x="176" y="362" width="48" height="14" rx="4" fill="#2F5233"/>
        <path d="M196,368 C170,352 152,374 172,388 C184,394 196,380 200,374" fill="#3B6640" stroke="#223D25" stroke-width="1.2"/>
        <path d="M204,368 C230,352 248,374 228,388 C216,394 204,380 200,374" fill="#2F5233" stroke="#223D25" stroke-width="1.2"/>
        <path d="M196,374 Q182,414 166,442" fill="none" stroke="#2F5233" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M204,374 Q220,412 232,444" fill="none" stroke="#26452A" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="200" cy="370" r="6" fill="#223D25"/>
      `
    }
  ];

  // --------------------------------------------------------------------------
  // 2. BOTANICAL GREENERY & FILLERS (8 Illustrated Foilage Types)
  // --------------------------------------------------------------------------
  const GREENERY_ITEMS = [
    {
      id: 'eucalyptus',
      nameTh: 'ใบยูคาลิปตัส (Silver Dollar)',
      nameEn: 'Silver Dollar Eucalyptus',
      descTh: 'ใบกลมสีเขียวอมฟ้าหม่น เพิ่มกลิ่นอายมินิมอลหรูหรา',
      swatch: '#6E9181',
      stemColor: '#5B7C6C',
      renderSvg: (scale) => `
        <g transform="scale(${scale})">
          <path d="M0,45 Q-2,0 0,-60" stroke="#5B7C6C" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <ellipse cx="-14" cy="24" rx="13" ry="11" transform="rotate(-24 -14 24)" fill="#7DA090" stroke="#5B7C6C" stroke-width="1"/>
          <ellipse cx="14" cy="14" rx="13" ry="11" transform="rotate(24 14 14)" fill="#89AC9C" stroke="#5B7C6C" stroke-width="1"/>
          <ellipse cx="-13" cy="-2" rx="12" ry="10" transform="rotate(-20 -13 -2)" fill="#7EA191" stroke="#5B7C6C" stroke-width="1"/>
          <ellipse cx="13" cy="-14" rx="11" ry="9.5" transform="rotate(20 13 -14)" fill="#8FB2A2" stroke="#5B7C6C" stroke-width="1"/>
          <ellipse cx="-10" cy="-28" rx="9.5" ry="8" transform="rotate(-18 -10 -28)" fill="#89AC9C" stroke="#5B7C6C" stroke-width="1"/>
          <ellipse cx="9" cy="-40" rx="8.5" ry="7.5" transform="rotate(18 9 -40)" fill="#9AC0AE" stroke="#5B7C6C" stroke-width="1"/>
          <ellipse cx="0" cy="-56" rx="7" ry="8" fill="#A5CBB9" stroke="#5B7C6C" stroke-width="1"/>
        </g>`
    },
    {
      id: 'fern',
      nameTh: 'ใบเฟิร์นบอสตัน',
      nameEn: 'Boston Fern Frond',
      descTh: 'ใบแฉกสีเขียวมรกตโค้งอ่อนช้อย เพิ่มความโปร่งเป็นธรรมชาติ',
      swatch: '#467E44',
      stemColor: '#3B6E3A',
      renderSvg: (scale) => `
        <g transform="scale(${scale})">
          <path d="M0,48 Q-6,-5 8,-66" stroke="#3B6E3A" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          ${[-48,-36,-24,-12,0,12,24,34].map((y, idx) => {
            const w = 10 + idx * 2.4;
            const xOff = -4 + (idx < 3 ? (3 - idx) * 2.2 : 0);
            return `
              <path d="M${xOff},${y} Q${xOff - w},${y - 6} ${xOff - w * 1.15},${y - 2} Q${xOff - w * 0.6},${y + 5} ${xOff},${y}" fill="#4E8B4A" opacity="0.92"/>
              <path d="M${xOff},${y - 3} Q${xOff + w},${y - 10} ${xOff + w * 1.15},${y - 5} Q${xOff + w * 0.6},${y + 2} ${xOff},${y - 3}" fill="#5A9A55" opacity="0.92"/>
            `;
          }).join('')}
        </g>`
    },
    {
      id: 'olive',
      nameTh: 'กิ่งใบมะกอก',
      nameEn: 'Mediterranean Olive Branch',
      descTh: 'สัญลักษณ์แห่งสันติภาพ ใบเรียวสีเขียวเงินนุ่มนวล',
      swatch: '#7B8F6A',
      stemColor: '#667855',
      renderSvg: (scale) => `
        <g transform="scale(${scale})">
          <path d="M0,46 Q4,0 -4,-58" stroke="#6B785A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <ellipse cx="-14" cy="22" rx="16" ry="5" transform="rotate(-35 -14 22)" fill="#7E946C"/>
          <ellipse cx="14" cy="12" rx="16" ry="5" transform="rotate(35 14 12)" fill="#93A882"/>
          <ellipse cx="-14" cy="-6" rx="15" ry="4.8" transform="rotate(-38 -14 -6)" fill="#899E76"/>
          <ellipse cx="12" cy="-18" rx="14" ry="4.5" transform="rotate(34 12 -18)" fill="#9AB088"/>
          <ellipse cx="-11" cy="-34" rx="13" ry="4.2" transform="rotate(-35 -11 -34)" fill="#8FA47C"/>
          <ellipse cx="8" cy="-46" rx="11" ry="4" transform="rotate(30 8 -46)" fill="#A4BA92"/>
          <circle cx="-6" cy="8" r="4.2" fill="#465A38"/>
          <circle cx="7" cy="-8" r="3.8" fill="#526842"/>
        </g>`
    },
    {
      id: 'ruscus',
      nameTh: 'ใบรัสคัสอิตาลี',
      nameEn: 'Italian Ruscus',
      descTh: 'ใบสีเขียวเข้มมันวาว ยอดนิยมคู่กุหลาบและช่อเจ้าสาว',
      swatch: '#2D5A36',
      stemColor: '#264D2E',
      renderSvg: (scale) => `
        <g transform="scale(${scale})">
          <path d="M0,48 Q-3,2 2,-58" stroke="#264D2E" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          ${[28,12,-4,-20,-36].map((y, i) => `
            <path d="M0,${y} Q-18,${y - 4} -22,${y - 16} Q-8,${y - 16} 0,${y}" fill="#2F6238"/>
            <path d="M0,${y - 6} Q18,${y - 10} 22,${y - 22} Q8,${y - 22} 0,${y - 6}" fill="#3B7445"/>
          `).join('')}
          <path d="M2,-56 Q-6,-68 4,-74 Q12,-66 2,-56" fill="#448250"/>
        </g>`
    },
    {
      id: 'gypsophila-spray',
      nameTh: 'กิ่งยิปโซโปร่ง (Baby\'s Breath)',
      nameEn: "Baby's Breath Filler Spray",
      descTh: 'ละอองดอกจิ๋วสีขาวโปร่งเบา เพิ่มความละมุนชวนฝัน',
      swatch: '#EFECE6',
      stemColor: '#6D8F68',
      renderSvg: (scale) => `
        <g transform="scale(${scale})">
          <g stroke="#6D8F68" stroke-width="1.6" fill="none" stroke-linecap="round">
            <path d="M0,46 L0,-10"/>
            <path d="M0,12 Q-18,-6 -24,-26"/>
            <path d="M0,4 Q20,-10 26,-30"/>
            <path d="M0,-10 Q-12,-28 -10,-48"/>
            <path d="M0,-10 Q14,-28 16,-46"/>
            <path d="M0,-14 L0,-54"/>
          </g>
          ${[[-24,-26],[-16,-16],[-28,-16],[26,-30],[18,-18],[28,-18],[-10,-48],[-2,-38],[16,-46],[8,-36],[0,-54],[-16,-40],[14,-34],[0,-26]].map(([cx,cy]) => `
            <circle cx="${cx}" cy="${cy}" r="5.5" fill="#FFFFFF" stroke="#E2DDD2" stroke-width="0.9"/>
            <circle cx="${cx}" cy="${cy}" r="1.5" fill="#EDE3A8"/>
          `).join('')}
        </g>`
    },
    {
      id: 'pampas',
      nameTh: 'ช่อหญ้าแพมพัส',
      nameEn: 'Champagne Pampas Plume',
      descTh: 'ช่อขนนกสีครีมทองนุ่มฟู สไตล์มินิมอลโบโฮ',
      swatch: '#DFC9A6',
      stemColor: '#BFA982',
      renderSvg: (scale) => `
        <g transform="scale(${scale})">
          <path d="M0,52 L0,-58" stroke="#BFA982" stroke-width="2.4" stroke-linecap="round"/>
          <ellipse cx="0" cy="-16" rx="18" ry="44" fill="#EFE4D2" opacity="0.82"/>
          <ellipse cx="-6" cy="-18" rx="11" ry="34" transform="rotate(-10 -6 -18)" fill="#E6D5BC" opacity="0.72"/>
          <ellipse cx="6" cy="-22" rx="11" ry="34" transform="rotate(10 6 -22)" fill="#F5EDE0" opacity="0.8"/>
          <ellipse cx="0" cy="-38" rx="10" ry="22" fill="#FAF4EA" opacity="0.88"/>
        </g>`
    },
    {
      id: 'monstera',
      nameTh: 'ใบมอนสเตอร่า',
      nameEn: 'Tropical Monstera Leaf',
      descTh: 'ใบเขียวฉลุขนาดใหญ่ เพิ่มสไตล์ทรอปิคอลและโมเดิร์น',
      swatch: '#275938',
      stemColor: '#245234',
      renderSvg: (scale) => `
        <g transform="scale(${scale})">
          <path d="M0,48 L0,8" stroke="#245234" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M0,-54 C-26,-50 -42,-24 -38,6 C-34,26 -16,32 0,20 C16,32 34,26 38,6 C42,-24 26,-50 0,-54 Z" fill="#2E6B42" stroke="#1E4B2E" stroke-width="1.3"/>
          <path d="M0,-48 L0,18" stroke="#4D8C60" stroke-width="2"/>
          <!-- Iconic leaf fenestrations -->
          <path d="M-36,-14 Q-18,-12 -10,-16" stroke="#FAF7F2" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
          <path d="M-34,4 Q-16,4 -10,0" stroke="#FAF7F2" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
          <path d="M36,-14 Q18,-12 10,-16" stroke="#FAF7F2" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
          <path d="M34,4 Q16,4 10,0" stroke="#FAF7F2" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
        </g>`
    },
    {
      id: 'dusty-miller',
      nameTh: 'ใบดัสตี้มิลเลอร์สีเงิน',
      nameEn: 'Frosted Dusty Miller',
      descTh: 'ใบกำมะหยี่สีเงินอมเทา นิยมตัดกับโทนพาสเทลและเบอร์กันดี',
      swatch: '#B9C4BE',
      stemColor: '#98A69E',
      renderSvg: (scale) => `
        <g transform="scale(${scale})">
          <path d="M0,46 L0,-46" stroke="#98A69E" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M0,26 C-24,22 -28,2 -14,2 C-28,-8 -24,-28 -10,-24 C-16,-40 -4,-56 0,-56 C4,-56 16,-40 10,-24 C24,-28 28,-8 14,2 C28,2 24,22 0,26 Z" fill="#C4CFC9" stroke="#9EAFA6" stroke-width="1.3"/>
          <path d="M0,24 L0,-50" stroke="#E2EAE5" stroke-width="1.4"/>
        </g>`
    }
  ];

  // --------------------------------------------------------------------------
  // 3. CURATED STUDIO RECIPES (One-Click Arrangements)
  // --------------------------------------------------------------------------
  const RECIPES = [
    {
      id: 'paris-proposal',
      nameTh: 'ช่อขอแต่งงานสไตล์ปารีส',
      nameEn: 'Parisian Romance Proposal',
      occasion: 'romance',
      vaseId: 'bouquet-wrap',
      backdrop: 'linen',
      arrangement: 'dome',
      descTh: 'กุหลาบแดง โบตั๋นชมพู รานังคูลัส และกิ่งยิปโซ — สารภาพรักลึกซึ้งและชีวิตคู่ที่เปี่ยมสุข',
      items: [
        { kind: 'greenery', id: 'eucalyptus' },
        { kind: 'greenery', id: 'gypsophila-spray' },
        { kind: 'greenery', id: 'eucalyptus' },
        { kind: 'flower', id: 'rose-red' },
        { kind: 'flower', id: 'peony-pink' },
        { kind: 'flower', id: 'rose-pink' },
        { kind: 'flower', id: 'ranunculus-pink' },
        { kind: 'flower', id: 'rose-champagne' }
      ]
    },
    {
      id: 'minimal-white-green',
      nameTh: 'แจกันมินิมอลขาว-เขียว',
      nameEn: 'Minimalist Ivory & Botanical',
      occasion: 'wedding',
      vaseId: 'ceramic-cream',
      backdrop: 'sunlit',
      arrangement: 'meadow',
      descTh: 'คาลล่าลิลลี่ขาว ไลเซียนทัสขาว คามิเลียขาว และใบยูคาลิปตัส — เรียบหรู บริสุทธิ์ สงบใจ',
      items: [
        { kind: 'greenery', id: 'eucalyptus' },
        { kind: 'greenery', id: 'olive' },
        { kind: 'flower', id: 'calla-lily-white' },
        { kind: 'flower', id: 'lisianthus-white' },
        { kind: 'flower', id: 'camellia-white' },
        { kind: 'flower', id: 'anemone-white' },
        { kind: 'flower', id: 'rose-white' }
      ]
    },
    {
      id: 'thai-royal-fragrance',
      nameTh: 'แจกันไม้หอมมงคลไทย',
      nameEn: 'Thai Heritage Fragrant Vase',
      occasion: 'housewarming',
      vaseId: 'porcelain-blue',
      backdrop: 'sunlit',
      arrangement: 'fan',
      descTh: 'ราชพฤกษ์ บัวหลวงชมพู มะลิ จำปี และฟ้ามุ่ย — สิริมงคล ความบริสุทธิ์ และเกียรติยศแบบไทย',
      items: [
        { kind: 'greenery', id: 'fern' },
        { kind: 'greenery', id: 'ruscus' },
        { kind: 'flower', id: 'golden-shower' },
        { kind: 'flower', id: 'lotus-pink' },
        { kind: 'flower', id: 'jasmine-white' },
        { kind: 'flower', id: 'champaca-white' },
        { kind: 'flower', id: 'orchid-vanda-blue' }
      ]
    },
    {
      id: 'ikebana-spring',
      nameTh: 'อิเคบานะฤดูใบไม้ผลิญี่ปุ่น',
      nameEn: 'Japanese Spring Ikebana',
      occasion: 'graduation',
      vaseId: 'ikebana-bowl',
      backdrop: 'sage',
      arrangement: 'ikebana',
      descTh: 'ซากุระ ดอกเหมย ไอริสญี่ปุ่น และคามิเลียแดง — สุนทรียะแห่งความสงบและการเริ่มต้นใหม่',
      items: [
        { kind: 'greenery', id: 'olive' },
        { kind: 'flower', id: 'cherry-blossom' },
        { kind: 'flower', id: 'plum-blossom' },
        { kind: 'flower', id: 'iris-japanese' },
        { kind: 'flower', id: 'camellia-red' }
      ]
    },
    {
      id: 'mothers-day-love',
      nameTh: 'ช่อวันแม่รักบริสุทธิ์',
      nameEn: "Mother's Day Gratitude",
      occasion: 'mother',
      vaseId: 'glass-cylinder',
      backdrop: 'linen',
      arrangement: 'dome',
      descTh: 'มะลิขาว คาร์เนชั่นชมพู ฟรีเซียชมพู และกุหลาบชมพู — กตัญญูและรักอันเป็นนิรันดร์ของแม่',
      items: [
        { kind: 'greenery', id: 'gypsophila-spray' },
        { kind: 'greenery', id: 'ruscus' },
        { kind: 'flower', id: 'jasmine-white' },
        { kind: 'flower', id: 'carnation-pink' },
        { kind: 'flower', id: 'rose-pink' },
        { kind: 'flower', id: 'freesia-pink' },
        { kind: 'flower', id: 'orchid-phalaenopsis-pink' }
      ]
    },
    {
      id: 'graduation-sunshine',
      nameTh: 'ช่อรับปริญญาแสงตะวัน',
      nameEn: 'Graduation Sunshine Triumph',
      occasion: 'graduation',
      vaseId: 'amber-glass',
      backdrop: 'sunlit',
      arrangement: 'meadow',
      descTh: 'ทานตะวัน สแตติสม่วง เยอบีร่าเหลือง และบิลลี่บัตทอน — ความสำเร็จ มิตรภาพ และความทรงจำยั่งยืน',
      items: [
        { kind: 'greenery', id: 'pampas' },
        { kind: 'greenery', id: 'eucalyptus' },
        { kind: 'flower', id: 'sunflower' },
        { kind: 'flower', id: 'statice-purple' },
        { kind: 'flower', id: 'gerbera-yellow' },
        { kind: 'flower', id: 'billy-buttons' },
        { kind: 'flower', id: 'rose-yellow' }
      ]
    },
    {
      id: 'pet-safe-joy',
      nameTh: 'แจกันปลอดภัยต่อน้องแมว-หมา 100%',
      nameEn: '100% Pet-Safe Botanical Joy',
      occasion: 'friendship',
      vaseId: 'terracotta',
      backdrop: 'sage',
      arrangement: 'dome',
      descTh: 'รวมดอกไม้ที่ ASPCA รับรองว่าปลอดภัยต่อสัตว์เลี้ยง: กุหลาบ ทานตะวัน เยอบีร่า ฟรีเซีย และกล้วยไม้ฟาแลน',
      items: [
        { kind: 'greenery', id: 'fern' },
        { kind: 'flower', id: 'sunflower' },
        { kind: 'flower', id: 'rose-peach' },
        { kind: 'flower', id: 'gerbera-pink' },
        { kind: 'flower', id: 'freesia-yellow' },
        { kind: 'flower', id: 'orchid-phalaenopsis-white' },
        { kind: 'flower', id: 'lisianthus-pink' }
      ]
    },
    {
      id: 'velvet-dutch-master',
      nameTh: 'แจกันดัตช์มาสเตอร์โทนหรู',
      nameEn: 'Velvet Dutch Master Palette',
      occasion: 'romance',
      vaseId: 'amber-glass',
      backdrop: 'velvet',
      arrangement: 'fan',
      descTh: 'กุหลาบเบอร์กันดี คอสมอสช็อกโกแลต รานังคูลัสแดงเข้ม และใบดัสตี้มิลเลอร์ — ลุ่มลึกดุจภาพวาดสีน้ำมัน',
      items: [
        { kind: 'greenery', id: 'dusty-miller' },
        { kind: 'greenery', id: 'dusty-miller' },
        { kind: 'flower', id: 'rose-dark-crimson' },
        { kind: 'flower', id: 'cosmos-chocolate' },
        { kind: 'flower', id: 'ranunculus-burgundy' },
        { kind: 'flower', id: 'calla-lily-black' },
        { kind: 'flower', id: 'peony-coral' }
      ]
    }
  ];

  const BACKDROPS = [
    { id: 'sunlit', label: 'ผนังครีมแดดเช้า', cls: 'studio-bg-sunlit', dot: '#F4ECE0', canvasStops: ['#FFFDF8', '#F2E9DB', '#E5D8C8'] },
    { id: 'sage', label: 'ผนังเขียวเซจ', cls: 'studio-bg-sage', dot: '#D2E0D3', canvasStops: ['#EEF4EE', '#D9E4D9', '#C5D5C6'] },
    { id: 'linen', label: 'ลินินอบอุ่น', cls: 'studio-bg-linen', dot: '#E8D5C4', canvasStops: ['#FBF3EB', '#EEDFD0', '#DDC7B4'] },
    { id: 'velvet', label: 'กำมะหยี่แกลเลอรีมืด', cls: 'studio-bg-velvet', dot: '#232B27', canvasStops: ['#2D3631', '#1D2420', '#121714'] }
  ];

  // --------------------------------------------------------------------------
  // 4. STUDIO STATE & HELPERS
  // --------------------------------------------------------------------------
  const StudioState = {
    vaseId: 'glass-cylinder',
    backdrop: 'sunlit',
    items: [], // { uid, kind, refId, x, y, scale, rotation, curve, flipX, z }
    selectedUid: null,
    breeze: false,
    showLabels: false,
    pickerTab: 'flowers',
    pickerQuery: '',
    pickerColor: 'all',
    history: [],
    snapshots: []
  };

  let uidCounter = 1;
  let dragInfo = null;
  let appBridge = null; // Injected by app.js

  function nextUid() {
    return 'stem_' + Date.now().toString(36) + '_' + (uidCounter++);
  }

  function getVase(id) {
    return VASES.find(v => v.id === id) || VASES[0];
  }

  function getFlower(id) {
    return (global.FLORA_DATA || []).find(f => f.id === id);
  }

  function getGreenery(id) {
    return GREENERY_ITEMS.find(g => g.id === id);
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function pushUndo() {
    StudioState.history.push(JSON.stringify({
      vaseId: StudioState.vaseId,
      backdrop: StudioState.backdrop,
      items: StudioState.items
    }));
    if (StudioState.history.length > 25) StudioState.history.shift();
    updateUndoBtn();
  }

  function updateUndoBtn() {
    const btn = document.getElementById('studioUndoBtn');
    if (btn) btn.disabled = StudioState.history.length === 0;
  }

  function saveStudioState() {
    try {
      localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify({
        vaseId: StudioState.vaseId,
        backdrop: StudioState.backdrop,
        items: StudioState.items
      }));
    } catch { /* ignore */ }
  }

  function loadStudioState() {
    try {
      const raw = localStorage.getItem(STUDIO_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.items)) {
          StudioState.vaseId = VASES.some(v => v.id === parsed.vaseId) ? parsed.vaseId : 'glass-cylinder';
          StudioState.backdrop = BACKDROPS.some(b => b.id === parsed.backdrop) ? parsed.backdrop : 'sunlit';
          StudioState.items = parsed.items.filter(it =>
            it.kind === 'greenery' ? !!getGreenery(it.refId) : !!getFlower(it.refId)
          );
        }
      }
    } catch { /* ignore */ }

    try {
      const sRaw = localStorage.getItem(SNAPSHOTS_STORAGE_KEY);
      if (sRaw) {
        const arr = JSON.parse(sRaw);
        if (Array.isArray(arr)) StudioState.snapshots = arr;
      }
    } catch { /* ignore */ }

    // Seed an inviting starter arrangement if completely empty
    if (StudioState.items.length === 0) {
      applyRecipe('minimal-white-green', true);
    }
  }

  // --------------------------------------------------------------------------
  // 5. AUTO-ARRANGE GEOMETRY ALGORITHMS
  // --------------------------------------------------------------------------
  function autoArrange(preset, silent) {
    if (!StudioState.items.length) return;
    if (!silent) pushUndo();

    const vase = getVase(StudioState.vaseId);
    const neckY = vase.neckY;
    const greens = StudioState.items.filter(i => i.kind === 'greenery');
    const flowers = StudioState.items.filter(i => i.kind === 'flower');

    // Place greenery behind flowers as frame
    greens.forEach((g, idx) => {
      const n = greens.length;
      const frac = n === 1 ? 0 : (idx / (n - 1)) * 2 - 1; // -1 to 1
      g.z = 5 + idx;
      if (preset === 'ikebana') {
        g.x = 178 + frac * 68;
        g.y = clamp(neckY - 145 - (idx % 2) * 35, 88, neckY - 70);
        g.rotation = frac * 26 - 8;
        g.scale = 1.05;
        g.curve = frac * 22;
      } else {
        g.x = 200 + frac * 108;
        g.y = clamp(neckY - 110 - (1 - Math.abs(frac)) * 55, 80, neckY - 58);
        g.rotation = frac * 34;
        g.scale = 1.02;
        g.curve = frac * 24;
      }
    });

    // Place flower blooms with distinct florist geometry
    const total = flowers.length;
    flowers.forEach((fl, idx) => {
      const t = total === 1 ? 0.5 : idx / (total - 1); // 0..1
      const spread = (t - 0.5) * 2; // -1..1
      fl.z = 20 + idx;

      if (preset === 'dome') {
        // Layered rounded Parisian dome
        const ring = idx === 0 ? 0 : idx < 4 ? 1 : 2;
        if (total === 1) {
          fl.x = 200; fl.y = neckY - 120; fl.rotation = 0; fl.scale = 1.1; fl.curve = 0;
        } else if (ring === 0) {
          fl.x = 200;
          fl.y = clamp(neckY - 150, 95, neckY - 95);
          fl.rotation = 0;
          fl.scale = 1.08;
          fl.curve = 4;
        } else {
          const angle = (idx / (total - 1)) * Math.PI; // 0..PI arch
          const radX = ring === 1 ? 76 : 114;
          const radY = ring === 1 ? 78 : 98;
          fl.x = clamp(200 + Math.cos(Math.PI - angle) * radX, 74, 326);
          fl.y = clamp(neckY - 58 - Math.sin(angle) * radY, 85, neckY - 46);
          fl.rotation = ((fl.x - 200) / 115) * 24;
          fl.scale = ring === 1 ? 1.0 : 0.9;
          fl.curve = ((fl.x - 200) / 115) * 18;
        }
      } else if (preset === 'meadow') {
        // Airy organic wildflower heights
        const col = spread * 118;
        const wave = Math.sin(idx * 2.15) * 34;
        fl.x = clamp(200 + col, 72, 328);
        fl.y = clamp(neckY - 122 + Math.abs(spread) * 38 + wave, 74, neckY - 48);
        fl.rotation = spread * 28 + Math.cos(idx * 1.7) * 8;
        fl.scale = 0.86 + (idx % 3) * 0.12;
        fl.curve = spread * 22;
      } else if (preset === 'ikebana') {
        // Classic Shin (Heaven), Soe (Man), Hikae (Earth) asymmetric triad
        const slots = [
          { x: 172, y: neckY - 188, r: -14, s: 1.05, c: -18 }, // Shin
          { x: 252, y: neckY - 126, r: 22, s: 0.96, c: 22 },   // Soe
          { x: 146, y: neckY - 76, r: -24, s: 0.92, c: -16 },  // Hikae
          { x: 214, y: neckY - 72, r: 10, s: 0.88, c: 8 },
          { x: 274, y: neckY - 64, r: 30, s: 0.82, c: 26 }
        ];
        const s = slots[idx % slots.length];
        const jitter = idx >= slots.length ? (idx - slots.length + 1) * 16 : 0;
        fl.x = clamp(s.x + (idx % 2 === 0 ? jitter : -jitter), 72, 328);
        fl.y = clamp(s.y + (idx >= slots.length ? 12 : 0), 72, neckY - 44);
        fl.rotation = s.r;
        fl.scale = s.s;
        fl.curve = s.c;
      } else {
        // 'fan': Wide graceful radial fan
        const ang = (-0.42 + t * 0.84) * Math.PI; // -75deg to +75deg
        const radius = 128 + (idx % 2 === 0 ? 18 : -14);
        fl.x = clamp(200 + Math.sin(ang) * radius, 68, 332);
        fl.y = clamp(neckY - 22 - Math.cos(ang) * radius, 74, neckY - 46);
        fl.rotation = (ang * 180 / Math.PI) * 0.48;
        fl.scale = idx === Math.floor(total / 2) ? 1.06 : 0.92;
        fl.curve = Math.sin(ang) * 20;
      }
    });

    saveStudioState();
    renderStage();
    renderInspector();
    renderAnalyzer();
  }

  // --------------------------------------------------------------------------
  // 6. COLOR HARMONY, PET SAFETY & VICTORIAN ETIQUETTE ANALYZER
  // --------------------------------------------------------------------------
  function hexToHsl(hex) {
    const clean = (hex || '#888888').replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    const r = ((num >> 16) & 255) / 255;
    const g = ((num >> 8) & 255) / 255;
    const b = (num & 255) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h *= 60;
    }
    return { h, s, l };
  }

  function analyzeColorHarmony(flowers) {
    if (!flowers.length) return { title: 'ยังไม่มีดอกไม้', desc: 'เพิ่มดอกไม้เพื่อวิเคราะห์ความกลมกลืนของสี', score: 0 };
    const neutrals = flowers.filter(f => ['white', 'green'].includes(f.color));
    const chromatic = flowers.filter(f => !['white', 'green'].includes(f.color));
    if (chromatic.length === 0) {
      return {
        title: 'โทนมินิมอลบริสุทธิ์ (Pure Minimalist)',
        desc: 'สีขาวและเขียวธรรมชาติให้ความรู้สึกสงบ หรูหรา และสะอาดตา เข้าได้กับทุกห้อง',
        score: 96
      };
    }
    const hues = chromatic.map(f => hexToHsl(f.colorHex).h);
    if (hues.length === 1 && neutrals.length > 0) {
      return {
        title: 'โทนมินิมอลตัดสีเด่น (Classic Accent Contrast)',
        desc: `โทนสีขาว-เขียวเรียบหรูชูจุดเด่นด้วยสีของ ${chromatic[0].th} ทำให้แจกันดูสะอาดตาแต่มีเสน่ห์สะดุดตา`,
        score: 96
      };
    }
    if (hues.length === 1) {
      return {
        title: 'โทนสีเดียวเรียบหรู (Monochromatic)',
        desc: 'คุมโทนสีเดียวกันอย่างกลมกลืน สร้างจุดโฟกัสที่สง่างามและมีระดับ',
        score: 95
      };
    }
    let maxDiff = 0;
    for (let i = 0; i < hues.length; i++) {
      for (let j = i + 1; j < hues.length; j++) {
        let diff = Math.abs(hues[i] - hues[j]);
        if (diff > 180) diff = 360 - diff;
        if (diff > maxDiff) maxDiff = diff;
      }
    }
    if (maxDiff <= 32) {
      return {
        title: 'โทนสีเดียวกันละมุน (Monochromatic)',
        desc: 'ไล่เฉดสีในตระกูลเดียวกันได้อย่างนุ่มนวลและดูแพงแบบสตูดิโอดอกไม้',
        score: 96
      };
    }
    if (maxDiff <= 78) {
      return {
        title: 'โทนสีข้างเคียงกลมกลืน (Analogous Harmony)',
        desc: 'คู่สีที่อยู่ติดกันบนวงล้อสี มอบอารมณ์ละมุนสบายตาและมีมิติอย่างเป็นธรรมชาติ',
        score: 94
      };
    }
    if (maxDiff >= 145) {
      return {
        title: 'คู่สีตัดกันโดดเด่น (Complementary Contrast)',
        desc: 'สีตรงข้ามบนวงล้อสีช่วยขับให้แต่ละดอกเปล่งประกายสะดุดตา เปี่ยมชีวิตชีวา',
        score: 91
      };
    }
    return {
      title: 'สมดุลหลากโทนสี (Balanced Botanical Mix)',
      desc: 'ผสมผสานสีสันหลายโทนอย่างมีจังหวะดุจสวนดอกไม้ฤดูใบไม้ผลิ',
      score: 88
    };
  }

  function buildGiftCardText(uniqueFlowers) {
    if (!uniqueFlowers.length) return '';
    const vase = getVase(StudioState.vaseId);
    const lines = [
      `🏺 แจกันภาษาดอกไม้ (${vase.nameTh} · ${vase.nameEn})`,
      `รวมทั้งหมด ${StudioState.items.filter(i => i.kind === 'flower').length} ก้านดอกไม้:`,
      ...uniqueFlowers.map((f, i) => `${i + 1}. ${f.th} (${f.en}) — ${f.meaningTh}`),
      '',
      '✨ สารความหมายโดยรวม (Bouquet Message):',
      `"ขอส่งมอบ${uniqueFlowers.slice(0, 4).map(f => f.meaningTh.split(',')[0].trim()).join(' · ')} แด่คนพิเศษผ่านแจกันนี้"`,
      `"Wishing you ${uniqueFlowers.slice(0, 4).map(f => f.meaningEn.split(',')[0].trim().toLowerCase()).join(', ')}."`
    ];
    return lines.join('\n');
  }

  // --------------------------------------------------------------------------
  // 7. RENDERERS: VASE SELECTOR, STAGE, INSPECTOR, ANALYZER, PICKER
  // --------------------------------------------------------------------------
  function renderVaseSelector() {
    const grid = document.getElementById('vaseSelectorGrid');
    if (!grid) return;
    grid.innerHTML = VASES.map(v => {
      const active = StudioState.vaseId === v.id;
      return `
        <button type="button" data-select-vase="${v.id}"
          class="p-2 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
            active
              ? 'border-[#2F5233] bg-[#EAF1EB] text-[#2F5233] shadow-2xs ring-1 ring-[#2F5233]/30'
              : 'border-[#E5DFD3] bg-[#FAF7F2]/60 hover:bg-white hover:border-[#C7BEA9] text-[#3C453E]'
          }">
          <svg viewBox="90 250 220 225" class="w-9 h-9 overflow-visible pointer-events-none">
            ${v.backSvg}
            ${v.frontSvg}
          </svg>
          <span class="text-[10px] font-semibold leading-tight line-clamp-1">${v.nameTh}</span>
        </button>
      `;
    }).join('');

    const bgDots = document.getElementById('backdropDots');
    if (bgDots) {
      bgDots.innerHTML = BACKDROPS.map(b => `
        <button type="button" data-select-backdrop="${b.id}" title="${b.label}"
          class="w-5 h-5 rounded-full border-2 transition-transform ${StudioState.backdrop === b.id ? 'border-[#2F5233] scale-115 shadow-xs' : 'border-white shadow-2xs hover:scale-105'}"
          style="background:${b.dot}"></button>
      `).join('');
    }
  }

  function computeStemPaths(item, vase) {
    // Natural crossing anchor inside vase mouth
    const dx = item.x - vase.neckX;
    const anchorX = vase.neckX + clamp(dx * 0.24, -vase.neckSpread, vase.neckSpread);
    const anchorY = vase.neckY + 4;
    const baseX = vase.neckX - clamp(dx * 0.16, -vase.neckSpread * 0.85, vase.neckSpread * 0.85);
    const baseY = vase.bottomY;

    // Upper stem control point (organic bow controlled by item.curve)
    const ctrlX = (item.x + anchorX) / 2 + (item.curve || 0);
    const ctrlY = (item.y + anchorY) / 2 + 12;

    const upperPath = `M ${item.x.toFixed(1)},${item.y.toFixed(1)} Q ${ctrlX.toFixed(1)},${ctrlY.toFixed(1)} ${anchorX.toFixed(1)},${anchorY.toFixed(1)}`;
    const lowerPath = `M ${anchorX.toFixed(1)},${anchorY.toFixed(1)} L ${baseX.toFixed(1)},${baseY.toFixed(1)}`;

    // Mid-stem leaf point (t = 0.56 along quadratic Bezier)
    const t = 0.56;
    const mt = 1 - t;
    const leafX = mt * mt * item.x + 2 * mt * t * ctrlX + t * t * anchorX;
    const leafY = mt * mt * item.y + 2 * mt * t * ctrlY + t * t * anchorY;

    return { upperPath, lowerPath, anchorX, anchorY, baseX, baseY, leafX, leafY };
  }

  function renderStage() {
    const stage = document.getElementById('vaseStage');
    const backSvg = document.getElementById('vaseBackSvg');
    const stemsSvg = document.getElementById('vaseStemsSvg');
    const frontSvg = document.getElementById('vaseFrontSvg');
    const bloomsLayer = document.getElementById('vaseBloomsLayer');
    const emptyHint = document.getElementById('vaseEmptyHint');
    const counter = document.getElementById('stageStemCounter');
    if (!stage || !backSvg || !stemsSvg || !frontSvg || !bloomsLayer) return;

    const vase = getVase(StudioState.vaseId);
    const bgObj = BACKDROPS.find(b => b.id === StudioState.backdrop) || BACKDROPS[0];

    stage.className = `studio-stage ${bgObj.cls} ${StudioState.breeze ? 'breeze-active' : ''} rounded-xl w-full aspect-[4/5] relative`;
    backSvg.innerHTML = vase.backSvg;
    frontSvg.innerHTML = vase.frontSvg;

    const sorted = [...StudioState.items].sort((a, b) => a.z - b.z);
    emptyHint.classList.toggle('hidden', sorted.length > 0);

    const flowerCount = sorted.filter(i => i.kind === 'flower').length;
    const greenCount = sorted.filter(i => i.kind === 'greenery').length;
    counter.textContent = greenCount > 0 ? `${flowerCount} ดอก · ${greenCount} ใบแซม` : `${flowerCount} ก้าน`;

    // Update header badge too
    const badge = document.getElementById('studioCountBadge');
    if (badge) badge.textContent = String(sorted.length);

    // Build stems & greenery SVG
    const clipId = 'vaseInteriorClip';
    let stemsMarkup = `<defs><clipPath id="${clipId}"><path d="${vase.clipPath}"/></clipPath></defs>`;

    // Submerged stems inside vase (visible through glass vases!)
    if (vase.isGlass) {
      stemsMarkup += `<g clip-path="url(#${clipId})" opacity="0.72">`;
      sorted.forEach(item => {
        const g = item.kind === 'greenery' ? getGreenery(item.refId) : null;
        const strokeCol = g ? g.stemColor : '#3E6B42';
        const { lowerPath } = computeStemPaths(item, vase);
        stemsMarkup += `<path d="${lowerPath}" stroke="${strokeCol}" stroke-width="${item.kind === 'greenery' ? 2.6 : 3.4}" stroke-linecap="round" fill="none"/>`;
      });
      stemsMarkup += `</g>`;
    }

    // Above-neck stems + natural stem leaves + vector greenery heads
    sorted.forEach(item => {
      const isSelected = item.uid === StudioState.selectedUid;
      const g = item.kind === 'greenery' ? getGreenery(item.refId) : null;
      const strokeCol = g ? g.stemColor : '#3D6B3E';
      const { upperPath, leafX, leafY } = computeStemPaths(item, vase);

      stemsMarkup += `<g class="vase-stem-sway">`;
      stemsMarkup += `<path d="${upperPath}" stroke="${isSelected ? '#2F5233' : strokeCol}" stroke-width="${item.kind === 'greenery' ? 2.6 : 3.6}" stroke-linecap="round" fill="none"/>`;

      // Subtle botanical leaf along flower stems if tall enough
      if (item.kind === 'flower' && leafY < vase.neckY - 22) {
        const dir = item.x >= vase.neckX ? 1 : -1;
        stemsMarkup += `<path d="M ${leafX.toFixed(1)},${leafY.toFixed(1)} Q ${(leafX + dir * 18).toFixed(1)},${(leafY - 12).toFixed(1)} ${(leafX + dir * 24).toFixed(1)},${(leafY - 2).toFixed(1)} Q ${(leafX + dir * 12).toFixed(1)},${(leafY + 6).toFixed(1)} ${leafX.toFixed(1)},${leafY.toFixed(1)}" fill="#4A7A49" opacity="0.88"/>`;
      }

      // Render greenery foliage directly in SVG
      if (g) {
        const flip = item.flipX ? -1 : 1;
        stemsMarkup += `<g transform="translate(${item.x.toFixed(1)}, ${item.y.toFixed(1)}) rotate(${item.rotation}) scale(${flip}, 1)">${g.renderSvg(item.scale)}</g>`;
      }
      stemsMarkup += `</g>`;
    });

    stemsSvg.innerHTML = stemsMarkup;

    // Build draggable DOM nodes (real photo blooms + invisible drag handles for greenery)
    bloomsLayer.innerHTML = sorted.map(item => {
      const isSelected = item.uid === StudioState.selectedUid;
      const leftPct = (item.x / STAGE_W) * 100;
      const topPct = (item.y / STAGE_H) * 100;

      if (item.kind === 'greenery') {
        const g = getGreenery(item.refId);
        const wPct = ((58 * item.scale) / STAGE_W) * 100;
        const hPct = ((96 * item.scale) / STAGE_H) * 100;
        return `
          <div class="vase-bloom-node ${isSelected ? 'selected' : ''}" data-stem-uid="${item.uid}"
            style="left:${leftPct}%; top:${topPct}%; width:${wPct}%; height:${hPct}%; z-index:${item.z}; transform:translate(-50%,-50%) rotate(${item.rotation}deg);"
            title="${g ? g.nameTh : ''}">
            <div class="bloom-ring rounded-2xl"></div>
            ${StudioState.showLabels && g ? `<span class="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded bg-[#1F2421]/80 text-white text-[9px] pointer-events-none">${g.nameTh}</span>` : ''}
          </div>
        `;
      }

      const fl = getFlower(item.refId);
      if (!fl) return '';
      const baseDiam = 64 * item.scale;
      const wPct = (baseDiam / STAGE_W) * 100;
      const hPct = (baseDiam / STAGE_H) * 100;
      const flip = item.flipX ? 'scaleX(-1)' : '';
      const imgSrc = fl.img || (appBridge ? appBridge.fallbackSvg(fl) : '');

      return `
        <div class="vase-bloom-node ${isSelected ? 'selected' : ''}" data-stem-uid="${item.uid}"
          style="left:${leftPct}%; top:${topPct}%; width:${wPct}%; height:${hPct}%; z-index:${item.z}; transform:translate(-50%,-50%) rotate(${item.rotation}deg) ${flip};"
          title="${fl.th} (${fl.en}) — ลากเพื่อย้ายตำแหน่ง">
          <div class="bloom-ring"></div>
          <div class="bloom-photo-disc">
            <img src="${imgSrc}" alt="${fl.en}" crossorigin="anonymous"
              onerror="this.onerror=null; this.style.background='${fl.colorHex}';" />
          </div>
          ${StudioState.showLabels ? `
            <span class="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded bg-[#1F2421]/85 text-white text-[9px] font-medium pointer-events-none shadow-xs"
              style="transform:translateX(-50%) ${item.flipX ? 'scaleX(-1)' : ''} rotate(${-item.rotation}deg);">
              ${fl.th}
            </span>` : ''}
        </div>
      `;
    }).join('');
  }

  function renderInspector() {
    const el = document.getElementById('stemInspectorContent');
    if (!el) return;
    const item = StudioState.items.find(i => i.uid === StudioState.selectedUid);

    if (!item) {
      el.innerHTML = `
        <div class="py-5 px-3 text-center rounded-xl bg-[#FAF7F2] border border-dashed border-[#DCD4C4]">
          <p class="text-xs font-medium text-[#1F2421]">คลิกเลือกดอกไม้หรือใบไม้บนแจกัน</p>
          <p class="text-[11px] text-[#5C665E] mt-1">เพื่อปรับขนาด มุมเอียง ความโค้งก้าน จัดเลเยอร์หน้า-หลัง หรือทำซ้ำเพิ่มก้าน</p>
        </div>
      `;
      return;
    }

    const isFlower = item.kind === 'flower';
    const meta = isFlower ? getFlower(item.refId) : getGreenery(item.refId);
    const thumbHtml = isFlower && meta
      ? `<img src="${meta.img}" alt="${meta.en}" class="w-11 h-11 rounded-xl object-cover border border-[#E5DFD3] shrink-0" />`
      : `<div class="w-11 h-11 rounded-xl flex items-center justify-center border border-[#E5DFD3] shrink-0" style="background:${meta?.swatch || '#EAF1EB'}22"><span class="w-4 h-4 rounded-full" style="background:${meta?.swatch || '#2F5233'}"></span></div>`;

    el.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F0EAE0]">
          <div class="flex items-center gap-2.5 min-w-0">
            ${thumbHtml}
            <div class="min-w-0">
              <div class="font-serif-editorial text-base font-bold text-[#1F2421] truncate">${isFlower ? meta.th : meta.nameTh}</div>
              <div class="text-[11px] text-[#5C665E] truncate">${isFlower ? meta.en : meta.nameEn}</div>
            </div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" id="inspDupBtn" title="เพิ่มก้านซ้ำ (+1)" class="p-1.5 rounded-lg border border-[#E5DFD3] hover:bg-[#EAF1EB] text-[#2F5233]">
              <i data-lucide="copy-plus" class="w-4 h-4"></i>
            </button>
            <button type="button" id="inspDelBtn" title="ลบออกจากแจกัน" class="p-1.5 rounded-lg border border-[#E5DFD3] hover:bg-[#FAF0EC] text-[#B85D43]">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- Sliders -->
        <div class="space-y-2.5 text-xs">
          <div>
            <div class="flex justify-between mb-1"><span class="text-[#5C665E]">ขนาดดอก / กิ่ง</span><span class="font-semibold text-[#1F2421]">${Math.round(item.scale * 100)}%</span></div>
            <input id="inspScaleRange" type="range" min="0.55" max="1.6" step="0.05" value="${item.scale}" class="w-full botanical-slider" />
          </div>
          <div>
            <div class="flex justify-between mb-1"><span class="text-[#5C665E]">มุมเอียงดอก</span><span class="font-semibold text-[#1F2421]">${Math.round(item.rotation)}°</span></div>
            <input id="inspRotRange" type="range" min="-65" max="65" step="1" value="${item.rotation}" class="w-full botanical-slider" />
          </div>
          <div>
            <div class="flex justify-between mb-1"><span class="text-[#5C665E]">ความโค้งของก้าน</span><span class="font-semibold text-[#1F2421]">${Math.round(item.curve || 0)}</span></div>
            <input id="inspCurveRange" type="range" min="-55" max="55" step="1" value="${item.curve || 0}" class="w-full botanical-slider" />
          </div>
        </div>

        <!-- Quick Layer & Flip Actions -->
        <div class="grid grid-cols-3 gap-1.5 pt-1">
          <button type="button" id="inspFrontBtn" class="py-1.5 px-2 rounded-lg border border-[#E5DFD3] hover:bg-[#FAF7F2] text-[11px] font-medium text-[#1F2421] flex items-center justify-center gap-1">
            <i data-lucide="bring-to-front" class="w-3.5 h-3.5"></i> ไว้ด้านหน้า
          </button>
          <button type="button" id="inspBackBtn" class="py-1.5 px-2 rounded-lg border border-[#E5DFD3] hover:bg-[#FAF7F2] text-[11px] font-medium text-[#1F2421] flex items-center justify-center gap-1">
            <i data-lucide="send-to-back" class="w-3.5 h-3.5"></i> ไว้ด้านหลัง
          </button>
          <button type="button" id="inspFlipBtn" class="py-1.5 px-2 rounded-lg border border-[#E5DFD3] hover:bg-[#FAF7F2] text-[11px] font-medium text-[#1F2421] flex items-center justify-center gap-1">
            <i data-lucide="flip-horizontal-2" class="w-3.5 h-3.5"></i> กลับด้าน
          </button>
        </div>
      </div>
    `;

    if (global.lucide) global.lucide.createIcons();

    const bindRange = (id, prop) => {
      const inp = document.getElementById(id);
      if (!inp) return;
      inp.addEventListener('pointerdown', () => pushUndo(), { once: true });
      inp.addEventListener('input', e => {
        item[prop] = parseFloat(e.target.value);
        const label = inp.previousElementSibling?.lastElementChild;
        if (label) {
          label.textContent = prop === 'scale'
            ? `${Math.round(item.scale * 100)}%`
            : prop === 'rotation' ? `${Math.round(item.rotation)}°` : `${Math.round(item.curve)}`;
        }
        renderStage();
        saveStudioState();
      });
    };
    bindRange('inspScaleRange', 'scale');
    bindRange('inspRotRange', 'rotation');
    bindRange('inspCurveRange', 'curve');

    document.getElementById('inspFrontBtn')?.addEventListener('click', () => {
      pushUndo();
      const maxZ = Math.max(...StudioState.items.map(i => i.z), 20);
      item.z = maxZ + 1;
      saveStudioState(); renderStage();
    });
    document.getElementById('inspBackBtn')?.addEventListener('click', () => {
      pushUndo();
      const minZ = Math.min(...StudioState.items.map(i => i.z), 10);
      item.z = Math.max(1, minZ - 1);
      saveStudioState(); renderStage();
    });
    document.getElementById('inspFlipBtn')?.addEventListener('click', () => {
      pushUndo();
      item.flipX = !item.flipX;
      saveStudioState(); renderStage();
    });
    document.getElementById('inspDupBtn')?.addEventListener('click', () => {
      pushUndo();
      const clone = { ...item, uid: nextUid(), x: clamp(item.x + 24, 65, 335), y: clamp(item.y + 12, 65, 310), z: item.z + 1 };
      StudioState.items.push(clone);
      StudioState.selectedUid = clone.uid;
      saveStudioState(); renderStage(); renderInspector(); renderAnalyzer();
    });
    document.getElementById('inspDelBtn')?.addEventListener('click', () => {
      pushUndo();
      StudioState.items = StudioState.items.filter(i => i.uid !== item.uid);
      StudioState.selectedUid = null;
      saveStudioState(); renderStage(); renderInspector(); renderAnalyzer();
    });
  }

  function renderAnalyzer() {
    const el = document.getElementById('studioAnalyzerContent');
    if (!el) return;

    const flowerIds = StudioState.items.filter(i => i.kind === 'flower').map(i => i.refId);
    const uniqueIds = [...new Set(flowerIds)];
    const uniqueFlowers = uniqueIds.map(getFlower).filter(Boolean);

    if (!uniqueFlowers.length) {
      el.innerHTML = `<p class="text-xs text-[#5C665E] py-2">เพิ่มดอกไม้ลงในแจกันเพื่อดูการวิเคราะห์โทนสี ความปลอดภัยต่อสัตว์เลี้ยง และการ์ดคำแปลความหมาย</p>`;
      return;
    }

    const harmony = analyzeColorHarmony(uniqueFlowers);
    const toxicFlowers = uniqueFlowers.filter(f => f.petSafe === 'toxic');
    const cautionFlowers = uniqueFlowers.filter(f => f.petSafe === 'caution');
    const etiquetteWarns = uniqueFlowers.filter(f => f.etiquetteWarn);

    // Count stems per flower
    const counts = {};
    flowerIds.forEach(id => { counts[id] = (counts[id] || 0) + 1; });

    el.innerHTML = `
      <!-- Color Palette & Harmony -->
      <div class="p-3 rounded-xl bg-[#FAF7F2] border border-[#E5DFD3]">
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <span class="text-xs font-semibold text-[#1F2421]">${harmony.title}</span>
          <div class="flex -space-x-1">
            ${uniqueFlowers.slice(0, 7).map(f => `<span class="w-4 h-4 rounded-full border border-white shadow-2xs" style="background:${f.colorHex}" title="${f.th}"></span>`).join('')}
          </div>
        </div>
        <p class="text-[11px] text-[#5C665E] leading-relaxed">${harmony.desc}</p>
      </div>

      <!-- Pet Safety Check -->
      ${toxicFlowers.length === 0 && cautionFlowers.length === 0
        ? `<div class="p-2.5 rounded-xl bg-[#EAF1EB] border border-[#2F5233]/20 text-[11px] text-[#2F5233] flex items-start gap-2">
             <i data-lucide="paw-print" class="w-4 h-4 shrink-0 mt-0.5"></i>
             <span><strong>ปลอดภัยต่อสุนัขและแมว 100%</strong> — ทุกดอกในแจกันนี้ไม่มีพิษต่อสัตว์เลี้ยง</span>
           </div>`
        : `<div class="p-2.5 rounded-xl bg-[#FDF4E7] border border-[#D9822B]/30 text-[11px] text-[#8C4E0E] flex items-start gap-2">
             <i data-lucide="alert-triangle" class="w-4 h-4 shrink-0 mt-0.5"></i>
             <span><strong>ข้อควรระวังสัตว์เลี้ยง:</strong> ${toxicFlowers.length ? `มีพิษต่อแมว/สุนัข (${toxicFlowers.map(f => f.th).join(', ')})` : `อาจระคายเคืองเล็กน้อย (${cautionFlowers.map(f => f.th).join(', ')})`} — ควรวางแจกันให้พ้นมือสัตว์เลี้ยง</span>
           </div>`
      }

      <!-- Victorian Floriography Etiquette Checker -->
      ${etiquetteWarns.length > 0
        ? `<div class="p-2.5 rounded-xl bg-[#FAF0EC] border border-[#B85D43]/30 text-[11px] text-[#8E3C26] flex items-start gap-2">
             <i data-lucide="scroll-text" class="w-4 h-4 shrink-0 mt-0.5"></i>
             <span><strong>เกร็ดมารยาทวิกตอเรียน:</strong> ในแจกันมี <em>${etiquetteWarns.map(f => f.th).join(', ')}</em> ซึ่งในตำราโบราณมีความหมายเตือนใจ/ระมัดระวัง หากจัดเป็นของขวัญโรแมนติกอาจตรวจสอบความหมายก่อนมอบ</span>
           </div>`
        : ''
      }

      <!-- Poetic Meaning Breakdown -->
      <div class="space-y-1.5 max-h-48 overflow-y-auto thin-scroll pr-1">
        ${uniqueFlowers.map(f => `
          <div class="flex items-start justify-between gap-2 text-xs py-1.5 border-b border-[#F2ECE2] last:border-0">
            <div class="min-w-0">
              <span class="font-semibold text-[#1F2421]">${f.th}</span>
              <span class="text-[11px] text-[#5C665E]">×${counts[f.id]}</span>
              <div class="text-[11px] text-[#2F5233] leading-snug">${f.meaningTh}</div>
            </div>
            <button type="button" data-open-detail="${f.id}" class="text-[10px] text-[#5C665E] hover:text-[#2F5233] underline shrink-0">ข้อมูล</button>
          </div>
        `).join('')}
      </div>
    `;

    if (global.lucide) global.lucide.createIcons();
  }

  function renderPicker() {
    // Mini color dots in Studio
    const dotsEl = document.getElementById('studioColorDots');
    if (dotsEl && appBridge) {
      dotsEl.innerHTML = appBridge.COLORS.map(c => {
        const active = StudioState.pickerColor === c.id;
        if (c.id === 'all') {
          return `
            <button type="button" data-studio-color="all" title="ทุกสี"
              class="px-1.5 h-4 rounded-full border text-[9px] font-semibold leading-none transition shrink-0 ${active ? 'bg-[#2F5233] text-white border-[#2F5233]' : 'bg-[#FAF7F2] text-[#3C453E] border-[#CFC6B4] hover:bg-white'}">
              ทุกสี
            </button>
          `;
        }
        const dotClass = c.id === 'multi' ? 'swatch-dot-multi' : '';
        return `
          <button type="button" data-studio-color="${c.id}" title="${c.labelTh}"
            class="w-4 h-4 rounded-full border transition-transform shrink-0 ${dotClass} ${active ? 'ring-2 ring-[#2F5233] ring-offset-1 scale-110' : 'border-[#CFC6B4] hover:scale-105'}"
            style="${c.id !== 'multi' ? `background:${c.hex}` : ''}"></button>
        `;
      }).join('');
    }

    // Filtered flowers list (show top 60 matches for snappy studio picking)
    const listEl = document.getElementById('studioFlowerPickerList');
    if (listEl) {
      const q = StudioState.pickerQuery.toLowerCase().trim();
      const matched = (global.FLORA_DATA || []).filter(f => {
        if (StudioState.pickerColor !== 'all' && f.color !== StudioState.pickerColor) return false;
        if (!q) return true;
        return (`${f.th} ${f.en} ${f.sci} ${f.meaningTh} ${f.meaningEn}`).toLowerCase().includes(q);
      }).slice(0, 80);

      if (!matched.length) {
        listEl.innerHTML = `<div class="text-xs text-[#5C665E] text-center py-8">ไม่พบดอกไม้ที่ค้นหา</div>`;
      } else {
        listEl.innerHTML = matched.map(f => `
          <button type="button" data-add-studio-flower="${f.id}"
            class="w-full p-2 rounded-xl border border-[#EFE9DD] hover:border-[#2F5233]/40 hover:bg-[#FAF7F2] flex items-center gap-2.5 text-left transition group">
            <img src="${f.img}" alt="${f.en}" loading="lazy" class="w-10 h-10 rounded-lg object-cover shrink-0 bg-[#EFE9DF]" />
            <div class="min-w-0 flex-1">
              <div class="text-xs font-semibold text-[#1F2421] truncate group-hover:text-[#2F5233]">${f.th}</div>
              <div class="text-[10px] text-[#5C665E] truncate">${f.en} · ${f.meaningTh.split(',')[0]}</div>
            </div>
            <span class="w-6 h-6 rounded-full bg-[#EAF1EB] text-[#2F5233] flex items-center justify-center shrink-0 group-hover:bg-[#2F5233] group-hover:text-white transition">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            </span>
          </button>
        `).join('');
      }
    }

    // Greenery list
    const greenEl = document.getElementById('pickerGreeneryPanel');
    if (greenEl) {
      greenEl.innerHTML = GREENERY_ITEMS.map(g => `
        <button type="button" data-add-studio-greenery="${g.id}"
          class="w-full p-2.5 rounded-xl border border-[#E5DFD3] hover:border-[#2F5233] hover:bg-[#EAF1EB]/40 flex items-center gap-3 text-left transition group">
          <div class="w-11 h-11 rounded-xl bg-[#FAF7F2] border border-[#E5DFD3] flex items-center justify-center shrink-0 overflow-hidden">
            <svg viewBox="-45 -72 90 128" class="w-9 h-9">${g.renderSvg(0.95)}</svg>
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-semibold text-[#1F2421] group-hover:text-[#2F5233]">${g.nameTh}</div>
            <div class="text-[10px] text-[#5C665E] leading-snug mt-0.5">${g.descTh}</div>
          </div>
          <span class="w-6 h-6 rounded-full bg-[#EAF1EB] text-[#2F5233] flex items-center justify-center shrink-0">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
          </span>
        </button>
      `).join('');
    }

    // Recipes list
    const recEl = document.getElementById('pickerRecipesPanel');
    if (recEl) {
      recEl.innerHTML = RECIPES.map(r => `
        <div class="p-3 rounded-xl border border-[#E5DFD3] bg-[#FAF7F2]/60 space-y-2">
          <div>
            <div class="font-serif-editorial text-base font-bold text-[#1F2421] leading-snug">${r.nameTh}</div>
            <div class="text-[11px] text-[#5C665E] mt-0.5 leading-relaxed">${r.descTh}</div>
          </div>
          <button type="button" data-apply-recipe="${r.id}"
            class="w-full py-1.5 px-3 rounded-lg bg-[#2F5233] hover:bg-[#223D25] text-white text-xs font-medium transition">
            ทดลองจัดเซตนี้ลงแจกัน
          </button>
        </div>
      `).join('');
    }

    if (global.lucide) global.lucide.createIcons();
  }

  function renderSnapshots() {
    const el = document.getElementById('savedSnapshotsList');
    if (!el) return;
    if (!StudioState.snapshots.length) {
      el.innerHTML = `<p class="text-xs text-[#5C665E]">ยังไม่มีแบบจัดที่บันทึกไว้ กด "บันทึกแบบจัดนี้" เพื่อเก็บแจกันที่คุณออกแบบ</p>`;
      return;
    }
    el.innerHTML = StudioState.snapshots.map(s => `
      <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E5DFD3]">
        <button type="button" data-load-snapshot="${s.id}" class="text-left min-w-0 flex-1 hover:text-[#2F5233]">
          <div class="text-xs font-semibold text-[#1F2421] truncate">${s.title}</div>
          <div class="text-[10px] text-[#5C665E]">${s.vaseName} · ${s.items.length} ก้าน · ${s.date}</div>
        </button>
        <button type="button" data-delete-snapshot="${s.id}" class="p-1 text-[#5C665E] hover:text-[#B85D43]" title="ลบ">
          <i data-lucide="x" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    `).join('');
    if (global.lucide) global.lucide.createIcons();
  }

  // --------------------------------------------------------------------------
  // 8. PUBLIC MUTATORS (Add Flower, Add Greenery, Apply Recipe, Load Bouquet)
  // --------------------------------------------------------------------------
  function addFlowerToVase(flowerId, opts) {
    const fl = getFlower(flowerId);
    if (!fl) return;
    if (!opts?.silent) pushUndo();

    const vase = getVase(StudioState.vaseId);
    const idx = StudioState.items.filter(i => i.kind === 'flower').length;
    // Smart organic placement avoiding exact overlap
    const angle = (idx * 137.5) * (Math.PI / 180);
    const radius = Math.min(28 + idx * 14, 108);
    const x = clamp(200 + Math.cos(angle) * radius, 72, 328);
    const y = clamp(vase.neckY - 115 + Math.sin(angle) * 46, 78, vase.neckY - 46);
    const maxZ = Math.max(20, ...StudioState.items.map(i => i.z));

    const newItem = {
      uid: nextUid(),
      kind: 'flower',
      refId: fl.id,
      x, y,
      scale: 0.96 + (idx % 3) * 0.06,
      rotation: clamp(((x - 200) / 115) * 22, -32, 32),
      curve: clamp(((x - 200) / 115) * 16, -24, 24),
      flipX: false,
      z: maxZ + 1
    };

    StudioState.items.push(newItem);
    StudioState.selectedUid = newItem.uid;
    saveStudioState();
    renderStage();
    renderInspector();
    renderAnalyzer();
    if (!opts?.silent && appBridge) {
      appBridge.toast(`เพิ่ม ${fl.th} ลงในแจกันแล้ว`);
    }
  }

  function addGreeneryToVase(greeneryId) {
    const g = getGreenery(greeneryId);
    if (!g) return;
    pushUndo();
    const vase = getVase(StudioState.vaseId);
    const gCount = StudioState.items.filter(i => i.kind === 'greenery').length;
    const side = gCount % 2 === 0 ? -1 : 1;
    const newItem = {
      uid: nextUid(),
      kind: 'greenery',
      refId: g.id,
      x: clamp(200 + side * (78 + (gCount % 3) * 18), 66, 334),
      y: clamp(vase.neckY - 125 - (gCount % 2) * 25, 76, vase.neckY - 60),
      scale: 1.04,
      rotation: side * 26,
      curve: side * 18,
      flipX: side < 0,
      z: 6 + gCount
    };
    StudioState.items.push(newItem);
    StudioState.selectedUid = newItem.uid;
    saveStudioState();
    renderStage();
    renderInspector();
    renderAnalyzer();
    if (appBridge) appBridge.toast(`เพิ่ม ${g.nameTh} ลงในแจกันแล้ว`);
  }

  function applyRecipe(recipeId, silent) {
    const rec = RECIPES.find(r => r.id === recipeId);
    if (!rec) return;
    if (!silent) pushUndo();
    StudioState.vaseId = rec.vaseId;
    StudioState.backdrop = rec.backdrop || 'sunlit';
    StudioState.items = rec.items.map((it, idx) => ({
      uid: nextUid(),
      kind: it.kind,
      refId: it.id,
      x: 200, y: 180, scale: 1, rotation: 0, curve: 0, flipX: false,
      z: it.kind === 'greenery' ? 5 + idx : 20 + idx
    })).filter(it => it.kind === 'greenery' ? !!getGreenery(it.refId) : !!getFlower(it.refId));
    StudioState.selectedUid = null;
    renderVaseSelector();
    autoArrange(rec.arrangement || 'dome', true);
    if (!silent && appBridge) appBridge.toast(`จัดเซต "${rec.nameTh}" ลงแจกันแล้ว`);
  }

  function loadFlowersBatch(flowerIds, vaseId, preset) {
    if (!flowerIds || !flowerIds.length) return;
    pushUndo();
    if (vaseId && VASES.some(v => v.id === vaseId)) StudioState.vaseId = vaseId;
    StudioState.items = [
      { uid: nextUid(), kind: 'greenery', refId: 'eucalyptus', x: 120, y: 180, scale: 1, rotation: -24, curve: -18, flipX: true, z: 5 },
      { uid: nextUid(), kind: 'greenery', refId: 'eucalyptus', x: 280, y: 180, scale: 1, rotation: 24, curve: 18, flipX: false, z: 6 },
      ...flowerIds.filter(id => !!getFlower(id)).map((id, idx) => ({
        uid: nextUid(), kind: 'flower', refId: id,
        x: 200, y: 180, scale: 1, rotation: 0, curve: 0, flipX: false, z: 20 + idx
      }))
    ];
    StudioState.selectedUid = null;
    renderVaseSelector();
    autoArrange(preset || 'dome', true);
  }

  // --------------------------------------------------------------------------
  // 9. HIGH-RESOLUTION PNG EXPORT (HTML5 CANVAS)
  // --------------------------------------------------------------------------
  function loadImageSafe(src, crossOrigin) {
    return new Promise(resolve => {
      const img = new Image();
      if (crossOrigin) img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function svgStringToImage(svgInner) {
    const full = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${STAGE_W} ${STAGE_H}" width="${STAGE_W * 3}" height="${STAGE_H * 3}">${svgInner}</svg>`;
    const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(full);
    return loadImageSafe(url, false);
  }

  async function exportArrangementToPng() {
    if (appBridge) appBridge.toast('กำลังสร้างภาพแจกันความละเอียดสูง...');
    const W = 1200, H = 1560;
    const scale = 3; // 400x500 -> 1200x1500 + 60px editorial caption footer
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // 1. Backdrop gradient
    const bgObj = BACKDROPS.find(b => b.id === StudioState.backdrop) || BACKDROPS[0];
    const grad = ctx.createRadialGradient(W * 0.32, H * 0.2, 60, W * 0.5, H * 0.5, W * 0.9);
    grad.addColorStop(0, bgObj.canvasStops[0]);
    grad.addColorStop(0.55, bgObj.canvasStops[1]);
    grad.addColorStop(1, bgObj.canvasStops[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, 1500);

    // Tabletop horizon
    ctx.fillStyle = StudioState.backdrop === 'velvet' ? 'rgba(0,0,0,0.32)' : 'rgba(160,140,115,0.14)';
    ctx.fillRect(0, 1500 * 0.78, W, 1500 * 0.22);

    // 2. Render SVG layers (Back Vase -> Stems & Greenery -> Front Vase)
    const backImg = await svgStringToImage(document.getElementById('vaseBackSvg').innerHTML);
    if (backImg) ctx.drawImage(backImg, 0, 0, 1200, 1500);

    const stemsImg = await svgStringToImage(document.getElementById('vaseStemsSvg').innerHTML);
    if (stemsImg) ctx.drawImage(stemsImg, 0, 0, 1200, 1500);

    const frontImg = await svgStringToImage(document.getElementById('vaseFrontSvg').innerHTML);
    if (frontImg) ctx.drawImage(frontImg, 0, 0, 1200, 1500);

    // 3. Draw real flower bloom discs on top
    const flowers = [...StudioState.items].filter(i => i.kind === 'flower').sort((a, b) => a.z - b.z);
    for (const item of flowers) {
      const fl = getFlower(item.refId);
      if (!fl) continue;
      const cx = item.x * scale;
      const cy = item.y * scale;
      const rad = (32 * item.scale) * scale;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((item.rotation * Math.PI) / 180);
      if (item.flipX) ctx.scale(-1, 1);

      // Soft botanical shadow
      ctx.shadowColor = 'rgba(24, 28, 25, 0.34)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 14;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fillStyle = fl.colorHex || '#E5DFD3';
      ctx.fill();

      // Clip & draw photo
      ctx.shadowColor = 'transparent';
      ctx.clip();
      const photo = fl.img ? await loadImageSafe(fl.img, true) : null;
      if (photo) {
        const aspect = photo.width / photo.height;
        let dw = rad * 2, dh = rad * 2;
        if (aspect > 1) dw = dh * aspect; else dh = dw / aspect;
        ctx.drawImage(photo, -dw / 2, -dh / 2, dw, dh);
      }

      // Subtle glass rim highlight
      ctx.strokeStyle = 'rgba(255,255,255,0.52)';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.restore();
    }

    // 4. Editorial Botanical Footer Banner
    ctx.fillStyle = '#FAF7F2';
    ctx.fillRect(0, 1445, W, 115);
    ctx.strokeStyle = '#E5DFD3';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 1445); ctx.lineTo(W, 1445); ctx.stroke();

    const uniqueFlowers = [...new Set(flowers.map(f => f.refId))].map(getFlower).filter(Boolean);
    const vase = getVase(StudioState.vaseId);
    ctx.fillStyle = '#1F2421';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText('Flora Lexicon · Virtual Vase Arrangement', 42, 1492);
    ctx.fillStyle = '#2F5233';
    ctx.font = '20px sans-serif';
    const summaryText = uniqueFlowers.length
      ? `${vase.nameTh} · ${uniqueFlowers.slice(0, 5).map(f => f.th).join(' · ')}${uniqueFlowers.length > 5 ? ' …' : ''}`
      : vase.nameTh;
    ctx.fillText(summaryText, 42, 1528);

    try {
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `flora-lexicon-vase-${Date.now()}.png`;
      a.click();
      if (appBridge) appBridge.toast('ดาวน์โหลดภาพแจกัน (.PNG) สำเร็จแล้ว!');
    } catch {
      if (appBridge) appBridge.toast('เบราว์เซอร์จำกัดการส่งออกภาพข้ามโดเมนในโหมด file:// ลองเปิดผ่านเซิร์ฟเวอร์ท้องถิ่น');
    }
  }

  // --------------------------------------------------------------------------
  // 10. POINTER DRAG & DROP INTERACTION ENGINE
  // --------------------------------------------------------------------------
  function bindDragEvents() {
    const stage = document.getElementById('vaseStage');
    const bloomsLayer = document.getElementById('vaseBloomsLayer');
    if (!stage || !bloomsLayer) return;

    bloomsLayer.addEventListener('pointerdown', e => {
      const node = e.target.closest('[data-stem-uid]');
      if (!node) {
        StudioState.selectedUid = null;
        renderStage();
        renderInspector();
        return;
      }
      e.preventDefault();
      const uid = node.dataset.stemUid;
      const item = StudioState.items.find(i => i.uid === uid);
      if (!item) return;

      pushUndo();
      StudioState.selectedUid = uid;
      const rect = stage.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * STAGE_W;
      const py = ((e.clientY - rect.top) / rect.height) * STAGE_H;

      dragInfo = {
        uid,
        offsetX: item.x - px,
        offsetY: item.y - py,
        rect
      };
      node.setPointerCapture?.(e.pointerId);
      renderStage();
      renderInspector();
    });

    stage.addEventListener('pointerdown', e => {
      if (!e.target.closest('[data-stem-uid]') && !e.target.closest('button')) {
        StudioState.selectedUid = null;
        renderStage();
        renderInspector();
      }
    });

    window.addEventListener('pointermove', e => {
      if (!dragInfo) return;
      const item = StudioState.items.find(i => i.uid === dragInfo.uid);
      if (!item) return;
      const rect = document.getElementById('vaseStage').getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * STAGE_W;
      const py = ((e.clientY - rect.top) / rect.height) * STAGE_H;
      const vase = getVase(StudioState.vaseId);

      item.x = clamp(px + dragInfo.offsetX, 42, STAGE_W - 42);
      item.y = clamp(py + dragInfo.offsetY, 44, vase.neckY - 24);
      // Gentle natural auto-tilt as user drags left/right
      item.rotation = clamp(((item.x - vase.neckX) / 130) * 26, -55, 55);
      renderStage();
    });

    window.addEventListener('pointerup', () => {
      if (!dragInfo) return;
      dragInfo = null;
      saveStudioState();
      renderInspector();
    });
  }

  // --------------------------------------------------------------------------
  // 11. EVENT BINDING & INITIALIZATION
  // --------------------------------------------------------------------------
  function bindStudioEvents() {
    // Picker sub-tabs
    document.querySelectorAll('.picker-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        StudioState.pickerTab = btn.dataset.pickerTab;
        document.querySelectorAll('.picker-tab-btn').forEach(b => {
          const active = b.dataset.pickerTab === StudioState.pickerTab;
          b.className = `picker-tab-btn py-2 rounded-lg transition ${active ? 'bg-[#2F5233] text-white' : 'text-[#5C665E] hover:text-[#1F2421]'}`;
        });
        document.getElementById('pickerFlowersPanel').classList.toggle('hidden', StudioState.pickerTab !== 'flowers');
        document.getElementById('pickerGreeneryPanel').classList.toggle('hidden', StudioState.pickerTab !== 'greenery');
        document.getElementById('pickerRecipesPanel').classList.toggle('hidden', StudioState.pickerTab !== 'recipes');
      });
    });

    // Studio search & color dots
    document.getElementById('studioSearchInput')?.addEventListener('input', e => {
      StudioState.pickerQuery = e.target.value;
      renderPicker();
    });

    document.getElementById('studioColorDots')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-studio-color]');
      if (!btn) return;
      StudioState.pickerColor = btn.dataset.studioColor;
      renderPicker();
    });

    // Add flower / greenery / recipe
    document.getElementById('studioFlowerPickerList')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-add-studio-flower]');
      if (btn) addFlowerToVase(btn.dataset.addStudioFlower);
    });

    document.getElementById('pickerGreeneryPanel')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-add-studio-greenery]');
      if (btn) addGreeneryToVase(btn.dataset.addStudioGreenery);
    });

    document.getElementById('pickerRecipesPanel')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-apply-recipe]');
      if (btn) applyRecipe(btn.dataset.applyRecipe);
    });

    // Vase & Backdrop selector
    document.getElementById('vaseSelectorGrid')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-select-vase]');
      if (!btn) return;
      pushUndo();
      StudioState.vaseId = btn.dataset.selectVase;
      // Keep items cleanly above the new vase's neck
      const newVase = getVase(StudioState.vaseId);
      StudioState.items.forEach(it => {
        if (it.y > newVase.neckY - 28) it.y = newVase.neckY - 58;
      });
      saveStudioState();
      renderVaseSelector();
      renderStage();
      renderAnalyzer();
    });

    document.getElementById('backdropDots')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-select-backdrop]');
      if (!btn) return;
      StudioState.backdrop = btn.dataset.selectBackdrop;
      saveStudioState();
      renderVaseSelector();
      renderStage();
    });

    // Stage toggles & auto-arrange buttons
    document.getElementById('toggleBreezeBtn')?.addEventListener('click', e => {
      StudioState.breeze = !StudioState.breeze;
      e.currentTarget.classList.toggle('bg-[#EAF1EB]', StudioState.breeze);
      e.currentTarget.classList.toggle('border-[#2F5233]', StudioState.breeze);
      renderStage();
    });

    document.getElementById('toggleLabelsBtn')?.addEventListener('click', e => {
      StudioState.showLabels = !StudioState.showLabels;
      e.currentTarget.classList.toggle('bg-[#EAF1EB]', StudioState.showLabels);
      e.currentTarget.classList.toggle('border-[#2F5233]', StudioState.showLabels);
      renderStage();
    });

    document.querySelectorAll('.arrange-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => autoArrange(btn.dataset.arrange));
    });

    document.getElementById('studioShuffleBtn')?.addEventListener('click', () => {
      if (!StudioState.items.length) return;
      pushUndo();
      const vase = getVase(StudioState.vaseId);
      StudioState.items.forEach(it => {
        it.x = clamp(90 + Math.random() * 220, 68, 332);
        it.y = clamp(76 + Math.random() * (vase.neckY - 125), 72, vase.neckY - 46);
        it.rotation = clamp(((it.x - 200) / 115) * 28 + (Math.random() * 14 - 7), -42, 42);
        it.curve = clamp(((it.x - 200) / 115) * 20, -28, 28);
      });
      saveStudioState(); renderStage(); renderInspector();
    });

    document.getElementById('studioClearBtn')?.addEventListener('click', () => {
      if (!StudioState.items.length) return;
      pushUndo();
      StudioState.items = [];
      StudioState.selectedUid = null;
      saveStudioState(); renderStage(); renderInspector(); renderAnalyzer();
      if (appBridge) appBridge.toast('ล้างดอกไม้ในแจกันทั้งหมดแล้ว');
    });

    document.getElementById('studioUndoBtn')?.addEventListener('click', () => {
      if (!StudioState.history.length) return;
      const prev = JSON.parse(StudioState.history.pop());
      StudioState.vaseId = prev.vaseId;
      StudioState.backdrop = prev.backdrop;
      StudioState.items = prev.items;
      StudioState.selectedUid = null;
      updateUndoBtn();
      saveStudioState();
      renderVaseSelector(); renderStage(); renderInspector(); renderAnalyzer();
    });

    // Export PNG & Copy Card & Save Snapshot
    document.getElementById('studioExportPngBtn')?.addEventListener('click', exportArrangementToPng);

    document.getElementById('copyStudioCardBtn')?.addEventListener('click', () => {
      const uniqueIds = [...new Set(StudioState.items.filter(i => i.kind === 'flower').map(i => i.refId))];
      const uniqueFlowers = uniqueIds.map(getFlower).filter(Boolean);
      if (!uniqueFlowers.length) return;
      const txt = buildGiftCardText(uniqueFlowers);
      if (appBridge) appBridge.copyText(txt, 'คัดลอกการ์ดความหมายแจกันแล้ว');
    });

    document.getElementById('studioSaveSnapshotBtn')?.addEventListener('click', () => {
      if (!StudioState.items.length) {
        if (appBridge) appBridge.toast('กรุณาเพิ่มดอกไม้ก่อนบันทึก');
        return;
      }
      const vase = getVase(StudioState.vaseId);
      const firstFlower = StudioState.items.find(i => i.kind === 'flower');
      const fl = firstFlower ? getFlower(firstFlower.refId) : null;
      const snap = {
        id: 'snap_' + Date.now(),
        title: fl ? `แจกัน${fl.th}และผองเพื่อน` : `แจกัน ${vase.nameTh}`,
        vaseId: StudioState.vaseId,
        vaseName: vase.nameTh,
        backdrop: StudioState.backdrop,
        items: JSON.parse(JSON.stringify(StudioState.items)),
        date: new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })
      };
      StudioState.snapshots.unshift(snap);
      if (StudioState.snapshots.length > 8) StudioState.snapshots.pop();
      try { localStorage.setItem(SNAPSHOTS_STORAGE_KEY, JSON.stringify(StudioState.snapshots)); } catch {}
      renderSnapshots();
      if (appBridge) appBridge.toast(`บันทึกแบบจัด "${snap.title}" แล้ว`);
    });

    document.getElementById('savedSnapshotsList')?.addEventListener('click', e => {
      const del = e.target.closest('[data-delete-snapshot]');
      if (del) {
        StudioState.snapshots = StudioState.snapshots.filter(s => s.id !== del.dataset.deleteSnapshot);
        try { localStorage.setItem(SNAPSHOTS_STORAGE_KEY, JSON.stringify(StudioState.snapshots)); } catch {}
        renderSnapshots();
        return;
      }
      const load = e.target.closest('[data-load-snapshot]');
      if (load) {
        const snap = StudioState.snapshots.find(s => s.id === load.dataset.loadSnapshot);
        if (!snap) return;
        pushUndo();
        StudioState.vaseId = snap.vaseId;
        StudioState.backdrop = snap.backdrop || 'sunlit';
        StudioState.items = JSON.parse(JSON.stringify(snap.items));
        StudioState.selectedUid = null;
        saveStudioState();
        renderVaseSelector(); renderStage(); renderInspector(); renderAnalyzer();
        if (appBridge) appBridge.toast(`โหลดแบบจัด "${snap.title}" แล้ว`);
      }
    });

    document.getElementById('studioAnalyzerContent')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-open-detail]');
      if (btn && appBridge) appBridge.openDetail(btn.dataset.openDetail);
    });

    bindDragEvents();
  }

  function initStudio(bridge) {
    appBridge = bridge;
    loadStudioState();
    bindStudioEvents();
    renderVaseSelector();
    renderPicker();
    renderStage();
    renderInspector();
    renderAnalyzer();
    renderSnapshots();
  }

  global.FloraStudio = {
    init: initStudio,
    addFlower: addFlowerToVase,
    applyRecipe,
    loadFlowersBatch,
    RECIPES,
    VASES,
    refresh: () => {
      renderPicker();
      renderStage();
      renderInspector();
      renderAnalyzer();
    }
  };
})(window);
