/* ============================================================================
   FLORA LEXICON — MAIN APPLICATION CONTROLLER
   800+ Verified Flowers · Multi-Color Filter · Pet Safety · Birth Months ·
   Thai 7-Day Colors · Daily Oracle · Interactive Virtual Vase Bridge
   ============================================================================ */

(function (global) {
  'use strict';

  const FLOWERS = global.FLORA_DATA || [];

  // --------------------------------------------------------------------------
  // 1. VERIFIED REFERENCE REGISTRY & CONFIGURATION
  // --------------------------------------------------------------------------
  const REF_MAP = {
    ALMANAC: { label: "The Old Farmer's Almanac", url: 'https://www.almanac.com/flower-meanings-language-flowers' },
    ALMANAC_BIRTH: { label: 'Almanac — Birth Month Flowers', url: 'https://www.almanac.com/content/birth-month-flowers-and-their-meanings' },
    ALMANAC_AUG: { label: 'Almanac — August Birth Flowers', url: 'https://www.almanac.com/content/august-birth-flowers' },
    WIKI_LANG: { label: 'Wikipedia — Language of flowers', url: 'https://en.wikipedia.org/wiki/Language_of_flowers' },
    WIKI_SYM: { label: 'Wikipedia — List of plants with symbolism', url: 'https://en.wikipedia.org/wiki/List_of_plants_with_symbolism' },
    HANAKOTOBA: { label: 'Wikipedia — Hanakotoba (花言葉)', url: 'https://en.wikipedia.org/wiki/Hanakotoba' },
    INTERFLORA: { label: 'Interflora — Flower Meanings', url: 'https://www.interflora.co.uk/blog/flower-guides/flower-meanings' },
    INTERFLORA_BIRTH: { label: 'Interflora — Birth Flowers', url: 'https://www.interflora.co.uk/blog/flower-guides/birth-flowers' },
    INTERFLORA_ROSE: { label: 'Interflora — Meaning of Roses', url: 'https://www.interflora.com.au/blog/the-meaning-of-roses' },
    TELEFLORA: { label: 'Teleflora — Meaning of Flowers', url: 'https://www.teleflora.com/meaning-of-flowers' },
    TELEFLORA_ROSE: { label: 'Teleflora — Rose Color Meanings', url: 'https://www.teleflora.com/floral-facts/rose-color-meaning' },
    FTD: { label: 'FTD — Flower Meanings & Symbolism', url: 'https://www.ftd.com/blog/flower-meanings-and-symbolism' },
    TWELVE: { label: 'Twelve Silver Trees — Victorian Glossary', url: 'https://twelvesilvertrees.com/pages/language-of-flowers-glossary' },
    BRITANNICA_PASSION: { label: 'Britannica — Passion Flower', url: 'https://www.britannica.com/plant/passion-flower' },
    THAI_BOTANY: { label: 'ฐานข้อมูลพรรณไม้ & ไม้มงคลไทย (BGO / QSBG)', url: 'https://www.qsbg.org/' }
  };

  const COLORS = [
    { id: 'all', labelTh: 'ทุกสี', labelEn: 'All Colors', hex: '#FAF7F2' },
    { id: 'red', labelTh: 'แดง', labelEn: 'Red', hex: '#C82834' },
    { id: 'pink', labelTh: 'ชมพู', labelEn: 'Pink', hex: '#E884A8' },
    { id: 'orange', labelTh: 'ส้ม', labelEn: 'Orange', hex: '#EC7024' },
    { id: 'yellow', labelTh: 'เหลือง', labelEn: 'Yellow', hex: '#F4C624' },
    { id: 'white', labelTh: 'ขาว-ครีม', labelEn: 'White & Cream', hex: '#F5F2EA' },
    { id: 'purple', labelTh: 'ม่วง', labelEn: 'Purple', hex: '#8A5CB8' },
    { id: 'blue', labelTh: 'น้ำเงิน-ฟ้า', labelEn: 'Blue', hex: '#4674CE' },
    { id: 'green', labelTh: 'เขียว', labelEn: 'Green', hex: '#5D9B52' },
    { id: 'burgundy', labelTh: 'แดงเข้ม-ดำ', labelEn: 'Burgundy & Dark', hex: '#561A2A' },
    { id: 'multi', labelTh: 'หลากสี', labelEn: 'Multicolor', hex: '#D95D78' }
  ];

  const COLOR_PALETTE_PRESETS = [
    { id: 'pastel', label: 'โทนพาสเทลหวาน', colors: ['pink', 'white', 'purple'] },
    { id: 'minimal', label: 'มินิมอลขาว-เขียว', colors: ['white', 'green'] },
    { id: 'sunset', label: 'อบอุ่นซันเซ็ต', colors: ['red', 'orange', 'yellow'] },
    { id: 'moody', label: 'หรูเบอร์กันดี-ม่วง', colors: ['burgundy', 'purple'] }
  ];

  const MOODS = {
    all: { labelTh: 'ทุกความหมาย', labelEn: 'All Moods' },
    'Love & Romance': { labelTh: 'ความรัก', labelEn: 'Love & Romance', dot: '#C04851', chipBg: '#FDF1F2', chipText: '#9B2C36' },
    'Friendship & Joy': { labelTh: 'มิตรภาพและความสุข', labelEn: 'Friendship & Joy', dot: '#D9822B', chipBg: '#FEF7EC', chipText: '#9A5410' },
    'Purity & Grace': { labelTh: 'ความบริสุทธิ์สง่างาม', labelEn: 'Purity & Grace', dot: '#5B7C8D', chipBg: '#F0F6F9', chipText: '#325161' },
    'Hope & Renewal': { labelTh: 'ความหวังและเริ่มต้นใหม่', labelEn: 'Hope & Renewal', dot: '#3D7A52', chipBg: '#EEF7F1', chipText: '#235334' },
    'Strength & Courage': { labelTh: 'ความเข้มแข็งกล้าหาญ', labelEn: 'Strength & Courage', dot: '#7A5438', chipBg: '#F7F1EB', chipText: '#5C3B22' },
    'Remembrance & Sympathy': { labelTh: 'การรำลึกและปลอบโยน', labelEn: 'Remembrance & Sympathy', dot: '#6E5A8A', chipBg: '#F4F1F8', chipText: '#4F3D69' },
    'Mystery & Caution': { labelTh: 'ปริศนาและคำเตือน', labelEn: 'Mystery & Caution', dot: '#7B3E4B', chipBg: '#F9EFF1', chipText: '#612935' }
  };

  const ORIGINS = [
    { id: 'all', labelTh: 'ทุกวัฒนธรรม', labelEn: 'All Traditions' },
    { id: 'international', labelTh: 'สากล', labelEn: 'International' },
    { id: 'victorian', labelTh: 'วิกตอเรียน', labelEn: 'Victorian' },
    { id: 'thai', labelTh: 'ดอกไม้ไทย', labelEn: 'Thai Heritage' },
    { id: 'japanese', labelTh: 'ญี่ปุ่น (ฮานะโคโตบะ)', labelEn: 'Japanese Hanakotoba' }
  ];

  const OCCASION_LABELS = {
    romance: 'ความรัก / วาเลนไทน์',
    wedding: 'งานแต่งงาน / ช่อเจ้าสาว',
    mother: 'วันแม่ / ผู้ใหญ่ที่เคารพ',
    friendship: 'มิตรภาพ / ขอบคุณ',
    graduation: 'รับปริญญา / แสดงความยินดี',
    getwell: 'เยี่ยมไข้ / ให้กำลังใจ',
    housewarming: 'ขึ้นบ้านใหม่ / มงคล',
    apology: 'ขอโทษ / ง้อคืนดี',
    sympathy: 'ไว้อาลัย / รำลึกถึง'
  };

  const SEASON_LABELS = {
    spring: 'ฤดูใบไม้ผลิ / แล้ง',
    summer: 'ฤดูร้อน / ฝน',
    autumn: 'ฤดูใบไม้ร่วง',
    winter: 'ฤดูหนาว',
    'all-year': 'บานได้ตลอดปี'
  };

  const QUICK_MEANINGS = [
    { label: 'ความรัก / Love', query: 'รัก' },
    { label: 'มิตรภาพ / Friendship', query: 'มิตรภาพ' },
    { label: 'ความหวัง / Hope', query: 'ความหวัง' },
    { label: 'บริสุทธิ์ / Purity', query: 'บริสุทธิ์' },
    { label: 'โชคลาภ / Fortune', query: 'โชคลาภ' },
    { label: 'ขอโทษ / Forgive', query: 'ขอโทษ' },
    { label: 'รำลึกถึง / Remember', query: 'รำลึก' },
    { label: 'รักแรกพบ / First Sight', query: 'รักแรกพบ' }
  ];

  const BIRTH_MONTHS = [
    { m: 1, short: 'ม.ค.', th: 'มกราคม', en: 'January', summaryTh: 'คาร์เนชั่น และ สโนว์ดรอป — ความรักอันซื่อสัตย์ ความโดดเด่น และความหวังที่ผลิบานฝ่าลมหนาว', vase: 'ceramic-cream' },
    { m: 2, short: 'ก.พ.', th: 'กุมภาพันธ์', en: 'February', summaryTh: 'ไวโอเล็ต พริมโรส และ ไอริส — ความถ่อมตน ความซื่อสัตย์ภักดี และความรักวัยเยาว์', vase: 'glass-cylinder' },
    { m: 3, short: 'มี.ค.', th: 'มีนาคม', en: 'March', summaryTh: 'แดฟโฟดิล (ดารารัตน์) และ จองควิล — การเริ่มต้นใหม่ โชคลาภ และความเคารพรักอันหาที่เปรียบมิได้', vase: 'amber-glass' },
    { m: 4, short: 'เม.ย.', th: 'เมษายน', en: 'April', summaryTh: 'เดซี่ และ สวีทพี — ความไร้เดียงสาบริสุทธิ์ ความสุขสำราญ และคำขอบคุณสำหรับช่วงเวลาดีๆ', vase: 'bouquet-wrap' },
    { m: 5, short: 'พ.ค.', th: 'พฤษภาคม', en: 'May', summaryTh: 'ลิลลี่ออฟเดอะวัลเลย์ และ ฮอว์ธอร์น — การกลับมาของความสุข ความอ่อนหวาน และความหวังอันสูงสุด', vase: 'bud-vase' },
    { m: 6, short: 'มิ.ย.', th: 'มิถุนายน', en: 'June', summaryTh: 'กุหลาบ และ สายน้ำผึ้ง — ความรักโรแมนติกทุกรูปแบบและสายสัมพันธ์อันแนบแน่นยั่งยืน', vase: 'bouquet-wrap' },
    { m: 7, short: 'ก.ค.', th: 'กรกฎาคม', en: 'July', summaryTh: 'เดลฟิเนียม (ลาร์คสเปอร์) และ บัวสาย — การเปิดใจ ความคิดบวก และจิตใจอันบริสุทธิ์ผ่องใส', vase: 'porcelain-blue' },
    { m: 8, short: 'ส.ค.', th: 'สิงหาคม', en: 'August', summaryTh: 'แกลดิโอลัส และ ป๊อปปี้ — ความเข้มแข็งทางจิตใจ ความซื่อสัตย์สุจริต และการรำลึกถึง', vase: 'glass-cylinder' },
    { m: 9, short: 'ก.ย.', th: 'กันยายน', en: 'September', summaryTh: 'แอสเตอร์ และ มอร์นิ่งกลอรี่ — สติปัญญา ความอดทนมั่นคง และการทะนุถนอมทุกช่วงเวลา', vase: 'ceramic-cream' },
    { m: 10, short: 'ต.ค.', th: 'ตุลาคม', en: 'October', summaryTh: 'ดาวเรือง คาเลนดูลา และ คอสมอส — ความอบอุ่น ความเจริญรุ่งเรือง และความสงบกลมกลืน', vase: 'terracotta' },
    { m: 11, short: 'พ.ย.', th: 'พฤศจิกายน', en: 'November', summaryTh: 'เบญจมาศ — ความซื่อสัตย์ มิตรภาพยืนยาว อายุยืน และความสุขใจ', vase: 'ikebana-bowl' },
    { m: 12, short: 'ธ.ค.', th: 'ธันวาคม', en: 'December', summaryTh: 'นาร์ซิสซัสขาว ฮอลลี่ และ ต้นคริสต์มาส — โชคลาภ การปกป้องคุ้มครอง และความรื่นเริงในครอบครัว', vase: 'amber-glass' }
  ];

  const THAI_DAYS = [
    { id: 'sun', dayTh: 'วันอาทิตย์', colorName: 'สีแดง', colorId: 'red', hex: '#C82834', bless: 'เสริมพลังอำนาจ ความกล้าหาญ และความรักที่เปี่ยมเสน่ห์' },
    { id: 'mon', dayTh: 'วันจันทร์', colorName: 'สีเหลือง / ขาวนวล', colorId: 'yellow', hex: '#F4C624', bless: 'เสริมเมตตามหานิยม ความอ่อนโยน และความเจริญรุ่งเรือง' },
    { id: 'tue', dayTh: 'วันอังคาร', colorName: 'สีชมพู', colorId: 'pink', hex: '#E884A8', bless: 'เสริมความนุ่มนวล เสน่ห์รักใคร่ และมิตรภาพที่อบอุ่น' },
    { id: 'wed', dayTh: 'วันพุธ', colorName: 'สีเขียว', colorId: 'green', hex: '#5D9B52', bless: 'เสริมความสดชื่น ก้าวหน้า การเจรจาราบรื่น และสุขภาพดี' },
    { id: 'thu', dayTh: 'วันพฤหัสบดี', colorName: 'สีส้ม / แสด', colorId: 'orange', hex: '#EC7024', bless: 'เสริมสติปัญญา บารมี ความสำเร็จ และความอบอุ่น' },
    { id: 'fri', dayTh: 'วันศุกร์', colorName: 'สีฟ้า / น้ำเงิน', colorId: 'blue', hex: '#4674CE', bless: 'เสริมความสงบเย็น โชคลาภ ศิลปะ และความรักที่ซื่อสัตย์' },
    { id: 'sat', dayTh: 'วันเสาร์', colorName: 'สีม่วง', colorId: 'purple', hex: '#8A5CB8', bless: 'เสริมความมั่นคงหนักแน่น ศักดิ์ศรี และเสน่ห์อันน่าเกรงขาม' }
  ];

  const STORAGE_BOUQUET_KEY = 'flora_lexicon_bouquet_v2';
  const PAGE_SIZE = 36;

  // --------------------------------------------------------------------------
  // 2. APPLICATION STATE
  // --------------------------------------------------------------------------
  const State = {
    view: 'catalog', // 'catalog' | 'studio' | 'guides'
    query: '',
    searchMode: 'all',
    colors: new Set(), // empty = all colors
    mood: 'all',
    origin: 'all',
    occasion: 'all',
    petSafeOnly: false,
    hideCaution: false,
    letter: 'ALL',
    sort: 'en-asc',
    lang: 'both',
    visibleLimit: PAGE_SIZE,
    bouquetIds: loadSavedBouquet(),
    activeFlowerId: null,
    activeBirthMonth: new Date().getMonth() + 1,
    activeThaiDay: THAI_DAYS[new Date().getDay()].id,
    oracleFlowerId: null
  };

  function loadSavedBouquet() {
    try {
      const raw = localStorage.getItem(STORAGE_BOUQUET_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter(id => FLOWERS.some(f => f.id === id)) : [];
    } catch {
      return [];
    }
  }

  function persistBouquet() {
    try { localStorage.setItem(STORAGE_BOUQUET_KEY, JSON.stringify(State.bouquetIds)); } catch {}
  }

  // --------------------------------------------------------------------------
  // 3. UTILITIES & BOTANICAL SVG FALLBACK
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(v) {
    return String(v || '').toLowerCase().trim();
  }

  function createBotanicalFallbackSvg(flower) {
    const accent = flower.colorHex || '#2F5233';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><defs><radialGradient id="g" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="${accent}" stop-opacity="0.3"/><stop offset="100%" stop-color="#F2EDE4" stop-opacity="0.96"/></radialGradient></defs><rect width="400" height="300" fill="url(#g)"/><g transform="translate(200,130)" fill="none" stroke="${accent}" stroke-opacity="0.68" stroke-width="1.6"><circle cx="0" cy="0" r="14" fill="${accent}" fill-opacity="0.35"/><ellipse cx="0" cy="-34" rx="14" ry="26" fill="${accent}" fill-opacity="0.22"/><ellipse cx="0" cy="34" rx="14" ry="26" fill="${accent}" fill-opacity="0.22"/><ellipse cx="-34" cy="0" rx="26" ry="14" fill="${accent}" fill-opacity="0.22"/><ellipse cx="34" cy="0" rx="26" ry="14" fill="${accent}" fill-opacity="0.22"/><path d="M0,48 Q-4,82 0,115" stroke="#2F5233" stroke-opacity="0.45" stroke-width="2"/></g><text x="200" y="274" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#5C665E">${escapeHtml(flower.sci)}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2600);
  }

  function copyTextSafely(text, toastMsg) {
    const done = () => showToast(toastMsg || 'คัดลอกเรียบร้อยแล้ว');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb(); } catch { showToast('ไม่สามารถคัดลอกอัตโนมัติได้'); }
    document.body.removeChild(ta);
  }

  // --------------------------------------------------------------------------
  // 4. FILTER & SEARCH ENGINE
  // --------------------------------------------------------------------------
  function matchesSearch(flower, q, mode) {
    if (!q) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    const nameCorpus = normalizeText(`${flower.en} ${flower.th} ${flower.sci}`);
    const colObj = COLORS.find(c => c.id === flower.color);
    const meaningCorpus = normalizeText(
      `${flower.meaningEn} ${flower.meaningTh} ${flower.contextEn} ${flower.contextTh} ${flower.mood} ${MOODS[flower.mood]?.labelTh || ''} ${colObj?.labelTh || ''} ${colObj?.labelEn || ''}`
    );
    const target = mode === 'name' ? nameCorpus : mode === 'meaning' ? meaningCorpus : `${nameCorpus} ${meaningCorpus}`;
    return tokens.every(tok => target.includes(tok));
  }

  function getFilteredFlowers() {
    const q = normalizeText(State.query);
    const colorOrder = COLORS.map(c => c.id);

    const list = FLOWERS.filter(f => {
      if (State.colors.size > 0 && !State.colors.has(f.color)) return false;
      if (State.mood !== 'all' && f.mood !== State.mood) return false;
      if (State.origin !== 'all' && f.origin !== State.origin) return false;
      if (State.occasion !== 'all' && !(f.occasions || []).includes(State.occasion)) return false;
      if (State.petSafeOnly && f.petSafe !== 'safe') return false;
      if (State.hideCaution && f.etiquetteWarn) return false;
      if (State.letter !== 'ALL' && f.en[0].toUpperCase() !== State.letter) return false;
      return matchesSearch(f, q, State.searchMode);
    });

    return list.sort((a, b) => {
      if (State.sort === 'en-desc') return b.en.localeCompare(a.en);
      if (State.sort === 'th-asc') return a.th.localeCompare(b.th, 'th');
      if (State.sort === 'color') return (colorOrder.indexOf(a.color) - colorOrder.indexOf(b.color)) || a.en.localeCompare(b.en);
      if (State.sort === 'mood') return a.mood.localeCompare(b.mood) || a.en.localeCompare(b.en);
      return a.en.localeCompare(b.en);
    });
  }

  function findHarmoniousCompanions(flower) {
    const harmonyMap = {
      red: ['pink', 'white', 'burgundy', 'green'],
      pink: ['white', 'purple', 'red', 'orange'],
      orange: ['yellow', 'red', 'white', 'green'],
      yellow: ['white', 'orange', 'blue', 'purple'],
      white: ['green', 'pink', 'blue', 'purple'],
      purple: ['pink', 'white', 'blue', 'yellow'],
      blue: ['white', 'yellow', 'purple', 'pink'],
      green: ['white', 'yellow', 'pink', 'orange'],
      burgundy: ['pink', 'white', 'orange', 'purple'],
      multi: ['white', 'green', 'pink', 'yellow']
    };
    const idealColors = harmonyMap[flower.color] || ['white', 'green'];
    return FLOWERS
      .filter(f => f.id !== flower.id && f.wiki !== flower.wiki && !f.etiquetteWarn)
      .map(f => {
        let score = 0;
        if (idealColors.includes(f.color)) score += 3;
        if (f.mood === flower.mood) score += 2;
        if (f.petSafe === flower.petSafe) score += 1;
        // Deterministic variety hash based on IDs
        const hash = ((f.id.charCodeAt(0) * 17 + flower.id.charCodeAt(0) * 31) % 7) * 0.1;
        return { f, score: score + hash };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(x => x.f);
  }

  // --------------------------------------------------------------------------
  // 5. CATALOG UI RENDERERS
  // --------------------------------------------------------------------------
  function renderQuickMeaningChips() {
    const el = document.getElementById('quickMeaningChips');
    if (!el) return;
    el.innerHTML = QUICK_MEANINGS.map(chip => `
      <button type="button" data-quick-meaning="${escapeHtml(chip.query)}"
        class="px-2.5 py-1 rounded-full text-xs border border-[#E5DFD3] bg-[#FAF7F2] hover:bg-[#EAF1EB] hover:border-[#2F5233]/30 hover:text-[#2F5233] text-[#4A534C] transition-colors">
        ${escapeHtml(chip.label)}
      </button>
    `).join('');
  }

  function renderColorFilters() {
    const bar = document.getElementById('colorFilterBar');
    const presetsEl = document.getElementById('colorPalettePresets');
    if (!bar) return;

    const counts = { all: FLOWERS.length };
    FLOWERS.forEach(f => { counts[f.color] = (counts[f.color] || 0) + 1; });

    bar.innerHTML = COLORS.map(c => {
      const isAll = c.id === 'all';
      const isActive = isAll ? State.colors.size === 0 : State.colors.has(c.id);
      const label = State.lang === 'en' ? c.labelEn : c.labelTh;
      const dotStyle = c.id === 'multi' ? '' : `background:${c.hex};`;
      const dotCls = c.id === 'multi' ? 'swatch-dot-multi' : (c.id === 'white' || c.id === 'all' ? 'border border-[#CFC6B4]' : 'border border-black/10');
      return `
        <button type="button" data-color-filter="${c.id}"
          class="color-swatch-btn inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-medium ${
            isActive
              ? 'active bg-[#2F5233] text-white border-[#2F5233]'
              : 'bg-[#FAF7F2]/80 text-[#2E3530] border-[#E5DFD3] hover:bg-white hover:border-[#C7BEA9]'
          }">
          ${isAll ? '' : `<span class="w-3.5 h-3.5 rounded-full shrink-0 ${dotCls}" style="${dotStyle}"></span>`}
          <span>${escapeHtml(label)}</span>
          <span class="text-[10px] opacity-75">(${counts[c.id] || 0})</span>
        </button>
      `;
    }).join('');

    if (presetsEl) {
      presetsEl.innerHTML = COLOR_PALETTE_PRESETS.map(p => `
        <button type="button" data-palette-preset="${p.id}"
          class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#FAF7F2] hover:bg-[#EAF1EB] border border-[#E5DFD3] text-[11px] font-medium text-[#4A534C] hover:text-[#2F5233] transition">
          <span class="flex -space-x-1">
            ${p.colors.map(cid => {
              const co = COLORS.find(x => x.id === cid);
              return `<span class="w-2.5 h-2.5 rounded-full border border-white" style="background:${co?.hex || '#ccc'}"></span>`;
            }).join('')}
          </span>
          <span>${p.label}</span>
        </button>
      `).join('');
    }
  }

  function renderMoodFilters() {
    const el = document.getElementById('moodFilters');
    if (!el) return;
    const counts = { all: FLOWERS.length };
    FLOWERS.forEach(f => { counts[f.mood] = (counts[f.mood] || 0) + 1; });

    el.innerHTML = Object.entries(MOODS).map(([key, meta]) => {
      const active = State.mood === key;
      const label = State.lang === 'en' ? meta.labelEn : meta.labelTh;
      return `
        <button type="button" data-mood="${escapeHtml(key)}"
          class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${
            active ? 'bg-[#2F5233] text-white border-[#2F5233]' : 'bg-white text-[#3C453E] border-[#E5DFD3] hover:border-[#2F5233]/40'
          }">
          ${meta.dot ? `<span class="w-2 h-2 rounded-full shrink-0" style="background:${active ? '#FFFFFF' : meta.dot}"></span>` : ''}
          <span>${escapeHtml(label)}</span>
          <span class="opacity-70 text-[10px]">(${counts[key] || 0})</span>
        </button>
      `;
    }).join('');
  }

  function renderOriginFilters() {
    const el = document.getElementById('originFilters');
    if (!el) return;
    const counts = { all: FLOWERS.length };
    FLOWERS.forEach(f => { counts[f.origin] = (counts[f.origin] || 0) + 1; });

    el.innerHTML = ORIGINS.map(o => {
      const active = State.origin === o.id;
      const label = State.lang === 'en' ? o.labelEn : o.labelTh;
      return `
        <button type="button" data-origin="${o.id}"
          class="px-2.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${
            active ? 'bg-[#1F2421] text-white border-[#1F2421]' : 'bg-white text-[#4A534C] border-[#E5DFD3] hover:border-[#1F2421]/30'
          }">
          ${escapeHtml(label)} <span class="opacity-65 text-[10px]">(${counts[o.id] || 0})</span>
        </button>
      `;
    }).join('');
  }

  function renderAlphaBar() {
    const el = document.getElementById('alphaBar');
    if (!el) return;
    const available = new Set(FLOWERS.map(f => f.en[0].toUpperCase()));
    const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
    el.innerHTML = letters.map(l => {
      const has = l === 'ALL' || available.has(l);
      const active = State.letter === l;
      if (!has) return `<span class="px-2 py-1 text-xs text-[#C5BFA8] select-none">${l}</span>`;
      return `
        <button type="button" data-letter="${l}"
          class="px-2.5 py-1 rounded-md text-xs transition-colors shrink-0 ${active ? 'bg-[#2F5233] text-white font-semibold' : 'text-[#5C665E] hover:bg-white hover:text-[#1F2421]'}">
          ${l === 'ALL' ? 'A–Z' : l}
        </button>
      `;
    }).join('');
  }

  function renderFlowerCard(flower) {
    const moodMeta = MOODS[flower.mood] || MOODS['Purity & Grace'];
    const isSaved = State.bouquetIds.includes(flower.id);
    const imgSrc = flower.img || createBotanicalFallbackSvg(flower);
    const fallback = createBotanicalFallbackSvg(flower);

    const primaryTitle = State.lang === 'en' ? flower.en : flower.th;
    const secondaryTitle = State.lang === 'both' ? flower.en : flower.sci;
    const meaningPrimary = State.lang === 'en' ? flower.meaningEn : flower.meaningTh;
    const meaningSecondary = State.lang === 'both' ? flower.meaningEn : '';

    const originBadge = flower.origin === 'thai'
      ? '<span class="px-1.5 py-0.5 rounded bg-[#FAF0EC] text-[#B85D43] text-[10px] font-semibold">ไทย</span>'
      : flower.origin === 'japanese'
      ? '<span class="px-1.5 py-0.5 rounded bg-[#FDF1F2] text-[#9B2C36] text-[10px] font-semibold">ญี่ปุ่น</span>'
      : '';

    const petBadge = flower.petSafe === 'safe'
      ? '<span title="ปลอดภัยต่อสุนัขและแมว" class="inline-flex items-center gap-0.5 text-[10px] text-[#2F5233] bg-[#EAF1EB] px-1.5 py-0.5 rounded-full font-medium">🐾 ปลอดภัย</span>'
      : flower.petSafe === 'toxic'
      ? '<span title="มีพิษต่อสุนัขและแมว" class="inline-flex items-center gap-0.5 text-[10px] text-[#9A5410] bg-[#FEF7EC] px-1.5 py-0.5 rounded-full font-medium">⚠️ สัตว์เลี้ยง</span>'
      : '';

    return `
      <article class="specimen-card rounded-2xl overflow-hidden flex flex-col cursor-pointer group" data-flower-id="${escapeHtml(flower.id)}">
        <div class="photo-frame aspect-[4/3] w-full">
          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(flower.en)} (${escapeHtml(flower.th)})"
            loading="lazy"
            class="w-full h-full object-cover"
            onerror="this.onerror=null; this.src='${fallback}';"
          />
          <div class="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1 max-w-[70%]">
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shadow-xs backdrop-blur-xs"
              style="background:${moodMeta.chipBg}EE; color:${moodMeta.chipText};">
              <span class="w-1.5 h-1.5 rounded-full" style="background:${moodMeta.dot}"></span>
              ${escapeHtml(State.lang === 'en' ? moodMeta.labelEn : moodMeta.labelTh)}
            </span>
          </div>

          <div class="absolute top-2.5 right-2.5 flex items-center gap-1">
            <button type="button" data-quick-vase="${escapeHtml(flower.id)}" title="ใส่ลงแจกันในสตูดิโอ"
              class="w-8 h-8 rounded-full bg-white/92 hover:bg-[#B85D43] text-[#B85D43] hover:text-white flex items-center justify-center shadow-xs transition-colors">
              <i data-lucide="palette" class="w-3.5 h-3.5"></i>
            </button>
            <button type="button" data-toggle-bouquet="${escapeHtml(flower.id)}" title="${isSaved ? 'บันทึกไว้แล้ว' : 'บันทึกลงช่อความหมาย'}"
              class="w-8 h-8 rounded-full flex items-center justify-center shadow-xs transition-colors ${isSaved ? 'bg-[#2F5233] text-white' : 'bg-white/92 text-[#5C665E] hover:bg-white hover:text-[#2F5233]'}">
              <i data-lucide="${isSaved ? 'check' : 'bookmark-plus'}" class="w-3.5 h-3.5"></i>
            </button>
          </div>

          <div class="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
            <div class="flex items-center gap-1">
              ${flower.birthMonth > 0 ? `<span class="px-2 py-0.5 rounded-full bg-[#1F2421]/72 text-white text-[10px] font-medium backdrop-blur-xs">เดือนเกิด ${BIRTH_MONTHS[flower.birthMonth - 1].short}</span>` : ''}
            </div>
            <span class="w-4 h-4 rounded-full border-2 border-white shadow-xs ${flower.color === 'multi' ? 'swatch-dot-multi' : ''}"
              style="${flower.color !== 'multi' ? `background:${flower.colorHex}` : ''}" title="โทนสีดอกไม้"></span>
          </div>
        </div>

        <div class="p-4 flex-1 flex flex-col">
          <div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <h3 class="font-serif-editorial text-xl font-bold text-[#1F2421] leading-snug group-hover:text-[#2F5233] transition-colors">
                ${escapeHtml(primaryTitle)}
              </h3>
              ${originBadge}
            </div>
            <div class="text-xs text-[#5C665E] mt-0.5 flex flex-wrap items-center gap-x-1.5">
              <span class="font-medium text-[#3C453E]">${escapeHtml(secondaryTitle)}</span>
              ${State.lang === 'both' ? `<span class="text-[#A8A295]">·</span><span class="italic text-[11px]">${escapeHtml(flower.sci)}</span>` : ''}
            </div>
          </div>

          <div class="mt-2.5 pt-2.5 border-t border-[#F0EAE0] flex-1">
            <p class="text-xs sm:text-[13px] font-medium text-[#1F2421] leading-relaxed">${escapeHtml(meaningPrimary)}</p>
            ${meaningSecondary ? `<p class="mt-1 text-[11px] text-[#5C665E] leading-relaxed line-clamp-2">${escapeHtml(meaningSecondary)}</p>` : ''}
          </div>

          <div class="mt-3 pt-2 flex items-center justify-between gap-2 text-[11px]">
            ${petBadge || `<span class="text-[#5C665E]">${SEASON_LABELS[flower.season] || ''}</span>`}
            <span class="inline-flex items-center gap-1 text-[#2F5233] font-semibold">
              ดูรายละเอียด
              <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
            </span>
          </div>
        </div>
      </article>
    `;
  }

  function renderGrid() {
    const allFiltered = getFilteredFlowers();
    const grid = document.getElementById('flowerGrid');
    const empty = document.getElementById('emptyState');
    const visibleCount = document.getElementById('visibleCount');
    const totalCount = document.getElementById('totalCount');
    const summary = document.getElementById('activeFilterSummary');
    const resetBtn = document.getElementById('resetAllFiltersBtn');
    const loadMoreWrap = document.getElementById('loadMoreWrap');
    const loadMoreLabel = document.getElementById('loadMoreLabel');
    const loadMoreHint = document.getElementById('loadMoreHint');

    visibleCount.textContent = String(allFiltered.length);
    totalCount.textContent = String(FLOWERS.length);

    const activeParts = [];
    if (State.query.trim()) activeParts.push(`"${State.query.trim()}"`);
    if (State.colors.size > 0) {
      const names = [...State.colors].map(id => COLORS.find(c => c.id === id)?.labelTh || id);
      activeParts.push(`สี${names.join('+')}`);
    }
    if (State.mood !== 'all') activeParts.push(MOODS[State.mood].labelTh);
    if (State.origin !== 'all') activeParts.push(ORIGINS.find(o => o.id === State.origin)?.labelTh || '');
    if (State.occasion !== 'all') activeParts.push(OCCASION_LABELS[State.occasion]);
    if (State.petSafeOnly) activeParts.push('ปลอดภัยต่อสัตว์เลี้ยง');
    if (State.hideCaution) activeParts.push('ซ่อนคำเตือนวิกตอเรียน');
    if (State.letter !== 'ALL') activeParts.push(`อักษร ${State.letter}`);

    summary.textContent = activeParts.length ? `· ${activeParts.join(' · ')}` : '';
    resetBtn.classList.toggle('hidden', activeParts.length === 0);

    if (allFiltered.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      loadMoreWrap.classList.add('hidden');
    } else {
      empty.classList.add('hidden');
      const slice = allFiltered.slice(0, State.visibleLimit);
      grid.innerHTML = slice.map(renderFlowerCard).join('');

      const remaining = allFiltered.length - slice.length;
      if (remaining > 0) {
        loadMoreWrap.classList.remove('hidden');
        const nextBatch = Math.min(PAGE_SIZE, remaining);
        loadMoreLabel.textContent = `โหลดดอกไม้เพิ่มอีก ${nextBatch} ชนิด`;
        loadMoreHint.textContent = `กำลังแสดง ${slice.length} จาก ${allFiltered.length} ชนิดที่ตรงเงื่อนไข`;
      } else {
        loadMoreWrap.classList.add('hidden');
      }
    }

    if (global.lucide) global.lucide.createIcons();
  }

  // --------------------------------------------------------------------------
  // 6. RICH SPECIMEN DETAIL MODAL
  // --------------------------------------------------------------------------
  function renderModal(flowerId) {
    const flower = FLOWERS.find(f => f.id === flowerId);
    const modal = document.getElementById('detailModal');
    if (!flower) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      State.activeFlowerId = null;
      return;
    }

    State.activeFlowerId = flowerId;
    const moodMeta = MOODS[flower.mood] || MOODS['Purity & Grace'];
    const colorMeta = COLORS.find(c => c.id === flower.color) || COLORS[0];
    const originMeta = ORIGINS.find(o => o.id === flower.origin) || ORIGINS[1];
    const isSaved = State.bouquetIds.includes(flower.id);
    const imgSrc = flower.img || createBotanicalFallbackSvg(flower);
    const fallback = createBotanicalFallbackSvg(flower);
    const wikiPageUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(flower.wiki)}`;
    const companions = findHarmoniousCompanions(flower);

    const petInfo = flower.petSafe === 'safe'
      ? { badge: '🐾 ปลอดภัยต่อสุนัขและแมว', cls: 'bg-[#EAF1EB] text-[#2F5233] border-[#2F5233]/20' }
      : flower.petSafe === 'toxic'
      ? { badge: '⚠️ มีพิษต่อสุนัข/แมว (ห้ามสัตว์เลี้ยงกัดกิน)', cls: 'bg-[#FDF1F2] text-[#9B2C36] border-[#C04851]/25' }
      : { badge: '⚡ อาจระคายเคืองสัตว์เลี้ยงเล็กน้อย', cls: 'bg-[#FEF7EC] text-[#9A5410] border-[#D9822B]/25' };

    const refsResolved = (flower.refs || []).map(k => REF_MAP[k]).filter(Boolean);
    refsResolved.push({ label: `Wikipedia: ${flower.wiki.replace(/_/g, ' ')}`, url: wikiPageUrl });

    document.getElementById('modalContent').innerHTML = `
      <div class="photo-frame h-64 sm:h-80 w-full">
        <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(flower.en)}"
          class="w-full h-full object-cover"
          onerror="this.onerror=null; this.src='${fallback}';" />
        <div class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent pointer-events-none"></div>
        <div class="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold shadow"
            style="background:${moodMeta.chipBg}F5; color:${moodMeta.chipText};">
            <span class="w-2 h-2 rounded-full" style="background:${moodMeta.dot}"></span>
            ${escapeHtml(moodMeta.labelTh)} · ${escapeHtml(moodMeta.labelEn)}
          </span>
          <a href="${wikiPageUrl}" target="_blank" rel="noopener noreferrer"
            class="px-2.5 py-1 rounded-full bg-[#1F2421]/80 text-white text-[11px] hover:bg-[#1F2421] transition">
            Wikimedia Verified ↗
          </a>
        </div>
      </div>

      <div class="p-5 sm:p-7 space-y-5">
        <!-- Title & Primary Actions -->
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <h2 id="modalTitle" class="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#1F2421] leading-tight">
              ${escapeHtml(flower.th)}
            </h2>
            <div class="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#5C665E]">
              <span class="font-semibold text-[#2F5233]">${escapeHtml(flower.en)}</span>
              <span>·</span>
              <span class="italic">${escapeHtml(flower.sci)}</span>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" data-modal-vase="${escapeHtml(flower.id)}"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B85D43] hover:bg-[#9E4C35] text-white text-xs sm:text-sm font-medium shadow-xs transition">
              <i data-lucide="palette" class="w-4 h-4"></i>
              <span>ใส่ลงแจกันจำลอง</span>
            </button>
            <button type="button" data-modal-bouquet="${escapeHtml(flower.id)}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                isSaved ? 'bg-[#EAF1EB] text-[#2F5233] border border-[#2F5233]/30' : 'bg-[#2F5233] text-white hover:bg-[#223D25]'
              }">
              <i data-lucide="${isSaved ? 'check' : 'bookmark-plus'}" class="w-4 h-4"></i>
              <span>${isSaved ? 'บันทึกแล้ว' : 'บันทึกช่อ'}</span>
            </button>
          </div>
        </div>

        <!-- Botanical Profile Chips -->
        <div class="flex flex-wrap gap-2 text-xs">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E5DFD3] text-[#1F2421] font-medium">
            <span class="w-3 h-3 rounded-full border border-black/10 ${flower.color === 'multi' ? 'swatch-dot-multi' : ''}" style="${flower.color !== 'multi' ? `background:${flower.colorHex}` : ''}"></span>
            สี${escapeHtml(colorMeta.labelTh)} (${escapeHtml(colorMeta.labelEn)})
          </span>
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#E5DFD3] text-[#3C453E]">
            <i data-lucide="globe-2" class="w-3.5 h-3.5 text-[#2F5233]"></i>
            ${escapeHtml(originMeta.labelTh)}
          </span>
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#E5DFD3] text-[#3C453E]">
            <i data-lucide="sun" class="w-3.5 h-3.5 text-[#C6953B]"></i>
            ${escapeHtml(SEASON_LABELS[flower.season] || flower.season)}
          </span>
          ${flower.birthMonth > 0 ? `
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FBF6EA] border border-[#C6953B]/35 text-[#8A621C] font-medium">
              🎂 ดอกไม้ประจำเดือน${BIRTH_MONTHS[flower.birthMonth - 1].th}
            </span>` : ''}
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-medium ${petInfo.cls}">
            ${petInfo.badge}
          </span>
        </div>

        ${flower.etiquetteWarn ? `
          <div class="p-3.5 rounded-xl bg-[#FAF0EC] border border-[#B85D43]/30 text-xs text-[#8E3C26] flex items-start gap-2.5">
            <i data-lucide="alert-circle" class="w-4 h-4 shrink-0 mt-0.5"></i>
            <div><strong>หมายเหตุตามมารยาทภาษาดอกไม้วิกตอเรียน:</strong> ดอกไม้ชนิดนี้มีความหมายเชิงเตือนใจ ปฏิเสธ หรือระมัดระวังในตำราโบราณ กรุณาพิจารณาบริบทและวัฒนธรรมของผู้รับก่อนมอบเป็นของขวัญ</div>
          </div>` : ''}

        <!-- Meanings Bilingual Box -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-4 rounded-xl bg-white border border-[#E5DFD3]">
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#2F5233] mb-1.5">ความหมายสากล (ภาษาไทย)</div>
            <p class="text-sm font-medium text-[#1F2421] leading-relaxed">${escapeHtml(flower.meaningTh)}</p>
          </div>
          <div class="p-4 rounded-xl bg-white border border-[#E5DFD3]">
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#5C665E] mb-1.5">International Meaning (English)</div>
            <p class="text-sm font-medium text-[#1F2421] leading-relaxed">${escapeHtml(flower.meaningEn)}</p>
          </div>
        </div>

        <!-- Cultural & Historical Context -->
        <div class="p-4 sm:p-5 rounded-xl bg-white border border-[#E5DFD3] space-y-2.5">
          <div class="flex items-center gap-2 text-xs font-bold text-[#B85D43]">
            <i data-lucide="scroll-text" class="w-4 h-4"></i>
            <span>บริบทวัฒนธรรมและประวัติศาสตร์ · Cultural Context</span>
          </div>
          <p class="text-sm text-[#1F2421] leading-relaxed">${escapeHtml(flower.contextTh)}</p>
          <p class="text-xs sm:text-sm text-[#5C665E] leading-relaxed border-t border-[#F0EAE0] pt-2.5">${escapeHtml(flower.contextEn)}</p>
          ${(flower.occasions || []).length ? `
            <div class="pt-2 flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-semibold text-[#5C665E]">เหมาะกับโอกาส:</span>
              ${flower.occasions.map(oc => `<span class="px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-[#E5DFD3] text-[11px] text-[#3C453E]">${escapeHtml(OCCASION_LABELS[oc] || oc)}</span>`).join('')}
            </div>` : ''}
        </div>

        <!-- Harmonious Vase Companion Suggestions -->
        <div>
          <div class="text-xs font-bold text-[#1F2421] mb-2.5 flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-4 h-4 text-[#C6953B]"></i>
            <span>ดอกไม้ที่จัดแจกันคู่กันแล้วเข้าโทนสวย (Harmonious Companions)</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            ${companions.map(c => `
              <div class="rounded-xl bg-white border border-[#E5DFD3] overflow-hidden flex flex-col">
                <button type="button" data-open-companion="${escapeHtml(c.id)}" class="text-left group flex-1">
                  <img src="${escapeHtml(c.img || createBotanicalFallbackSvg(c))}" alt="${escapeHtml(c.en)}" class="w-full h-20 object-cover bg-[#EFE9DF]" />
                  <div class="p-2">
                    <div class="text-xs font-bold text-[#1F2421] truncate group-hover:text-[#2F5233]">${escapeHtml(c.th)}</div>
                    <div class="text-[10px] text-[#5C665E] truncate">${escapeHtml(c.en)}</div>
                  </div>
                </button>
                <button type="button" data-pair-to-vase="${escapeHtml(flower.id)}|${escapeHtml(c.id)}"
                  class="py-1.5 border-t border-[#F0EAE0] bg-[#FAF7F2] hover:bg-[#EAF1EB] text-[10px] font-semibold text-[#2F5233] transition">
                  + จัดคู่ลงแจกัน
                </button>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Verified References & Image File Attribution -->
        <div class="pt-1 border-t border-[#E5DFD3]">
          <div class="text-xs font-semibold text-[#5C665E] mb-2">แหล่งอ้างอิงที่ตรวจสอบแล้ว (Verified References)</div>
          <div class="flex flex-wrap gap-2">
            ${refsResolved.map(ref => `
              <a href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E5DFD3] hover:border-[#2F5233] text-xs font-medium text-[#2F5233] transition">
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                <span>${escapeHtml(ref.label)}</span>
              </a>
            `).join('')}
          </div>
          ${flower.imgFile ? `<p class="mt-2 text-[10px] text-[#7D857E] truncate">ภาพถ่ายอ้างอิง Wikimedia Commons: ${escapeHtml(flower.imgFile)}</p>` : ''}
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (global.lucide) global.lucide.createIcons();
  }

  // --------------------------------------------------------------------------
  // 7. GUIDES VIEW (DAILY ORACLE, 12 BIRTH MONTHS, THAI 7-DAY COLORS, RECIPES)
  // --------------------------------------------------------------------------
  function pickOracleFlower(random) {
    const positive = FLOWERS.filter(f => !f.etiquetteWarn);
    if (!positive.length) return FLOWERS[0];
    if (random) {
      return positive[Math.floor(Math.random() * positive.length)];
    }
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    return positive[seed % positive.length];
  }

  function renderDailyOracle(flower) {
    const fl = flower || FLOWERS.find(f => f.id === State.oracleFlowerId) || pickOracleFlower(false);
    if (!fl) return;
    State.oracleFlowerId = fl.id;

    const banner = document.getElementById('dailyOracleBanner');
    if (banner) {
      banner.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div class="md:col-span-4">
            <div class="rounded-2xl overflow-hidden border border-[#DCD4C4] shadow-md aspect-[4/3] bg-[#EFE9DF]">
              <img src="${escapeHtml(fl.img || createBotanicalFallbackSvg(fl))}" alt="${escapeHtml(fl.en)}" class="w-full h-full object-cover" />
            </div>
          </div>
          <div class="md:col-span-8 space-y-3">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF6EA] border border-[#C6953B]/35 text-[#8A621C] text-xs font-semibold">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
              <span>ดอกไม้สื่อใจประจำวันนี้ · Daily Flower Oracle</span>
            </div>
            <div>
              <h2 class="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#1F2421]">${escapeHtml(fl.th)}</h2>
              <p class="text-sm text-[#2F5233] font-semibold">${escapeHtml(fl.en)} · <span class="italic font-normal text-[#5C665E]">${escapeHtml(fl.sci)}</span></p>
            </div>
            <p class="text-base font-medium text-[#1F2421] leading-relaxed">"${escapeHtml(fl.meaningTh)}"</p>
            <p class="text-xs sm:text-sm text-[#5C665E] leading-relaxed">${escapeHtml(fl.contextTh)}</p>
            <div class="pt-1 flex flex-wrap gap-2">
              <button type="button" id="oracleReshuffleBtn" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#CFC6B4] hover:border-[#2F5233] text-xs sm:text-sm font-medium text-[#1F2421] transition">
                <i data-lucide="dices" class="w-4 h-4 text-[#C6953B]"></i>
                <span>สุ่มดอกไม้ใบใหม่</span>
              </button>
              <button type="button" data-oracle-to-vase="${escapeHtml(fl.id)}" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2F5233] hover:bg-[#223D25] text-white text-xs sm:text-sm font-medium transition">
                <i data-lucide="palette" class="w-4 h-4"></i>
                <span>นำดอกนี้ไปจัดลงแจกัน</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    const modalContent = document.getElementById('oracleModalContent');
    if (modalContent) {
      modalContent.innerHTML = `
        <div class="h-56 w-full bg-[#EFE9DF] relative overflow-hidden">
          <img src="${escapeHtml(fl.img || createBotanicalFallbackSvg(fl))}" alt="${escapeHtml(fl.en)}" class="w-full h-full object-cover" />
          <div class="absolute bottom-3 left-4">
            <span class="px-3 py-1 rounded-full bg-[#FBF6EA]/95 text-[#8A621C] text-xs font-bold shadow">✨ ดอกไม้สื่อใจของคุณ</span>
          </div>
        </div>
        <div class="p-6 space-y-3 text-center">
          <h3 class="font-serif-editorial text-3xl font-bold text-[#1F2421]">${escapeHtml(fl.th)}</h3>
          <div class="text-xs text-[#2F5233] font-semibold">${escapeHtml(fl.en)} · <span class="italic font-normal text-[#5C665E]">${escapeHtml(fl.sci)}</span></div>
          <p class="text-sm font-semibold text-[#1F2421] bg-white border border-[#E5DFD3] rounded-xl p-3">"${escapeHtml(fl.meaningTh)}"</p>
          <p class="text-xs text-[#5C665E] leading-relaxed">${escapeHtml(fl.contextTh)}</p>
          <div class="pt-2 flex justify-center gap-2">
            <button type="button" id="oracleModalShuffleBtn" class="px-4 py-2 rounded-xl border border-[#CFC6B4] bg-white hover:bg-[#FAF7F2] text-xs font-semibold text-[#1F2421] inline-flex items-center gap-1.5">
              <i data-lucide="dices" class="w-4 h-4 text-[#C6953B]"></i> สุ่มใหม่
            </button>
            <button type="button" data-oracle-to-vase="${escapeHtml(fl.id)}" class="px-4 py-2 rounded-xl bg-[#2F5233] hover:bg-[#223D25] text-white text-xs font-semibold inline-flex items-center gap-1.5">
              <i data-lucide="palette" class="w-4 h-4"></i> ใส่ลงแจกันเลย
            </button>
          </div>
        </div>
      `;
    }

    if (global.lucide) global.lucide.createIcons();
  }

  function renderBirthMonths() {
    const tabsEl = document.getElementById('birthMonthTabs');
    const detailEl = document.getElementById('birthMonthDetail');
    if (!tabsEl || !detailEl) return;

    tabsEl.innerHTML = BIRTH_MONTHS.map(bm => {
      const active = State.activeBirthMonth === bm.m;
      return `
        <button type="button" data-birth-month="${bm.m}"
          class="py-2 px-2 rounded-xl border text-xs font-semibold transition ${
            active ? 'bg-[#2F5233] text-white border-[#2F5233] shadow-xs' : 'bg-white text-[#4A534C] border-[#E5DFD3] hover:border-[#2F5233]/40'
          }">
          ${bm.short}
        </button>
      `;
    }).join('');

    const cur = BIRTH_MONTHS.find(b => b.m === State.activeBirthMonth) || BIRTH_MONTHS[0];
    const monthFlowers = FLOWERS.filter(f => f.birthMonth === cur.m).slice(0, 8);

    detailEl.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#F0EAE0]">
        <div>
          <h3 class="font-serif-editorial text-2xl font-bold text-[#1F2421]">เดือน${cur.th} (${cur.en})</h3>
          <p class="text-xs sm:text-sm text-[#5C665E] mt-0.5">${cur.summaryTh}</p>
        </div>
        <button type="button" data-birth-to-vase="${cur.m}"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B85D43] hover:bg-[#9E4C35] text-white text-xs font-semibold transition">
          <i data-lucide="palette" class="w-4 h-4"></i>
          <span>จัดช่อเดือน${cur.th}ลงแจกัน</span>
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        ${monthFlowers.map(f => `
          <div class="rounded-xl border border-[#E5DFD3] bg-[#FAF7F2]/60 overflow-hidden flex flex-col cursor-pointer hover:border-[#2F5233]/40 transition" data-flower-id="${escapeHtml(f.id)}">
            <img src="${escapeHtml(f.img || createBotanicalFallbackSvg(f))}" alt="${escapeHtml(f.en)}" loading="lazy" class="w-full h-32 object-cover bg-[#EFE9DF]" />
            <div class="p-3 flex-1 flex flex-col">
              <div class="font-serif-editorial text-lg font-bold text-[#1F2421]">${escapeHtml(f.th)}</div>
              <div class="text-[11px] text-[#5C665E]">${escapeHtml(f.en)}</div>
              <p class="text-xs text-[#2F5233] mt-1.5 line-clamp-2">${escapeHtml(f.meaningTh)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    if (global.lucide) global.lucide.createIcons();
  }

  function renderThaiDays() {
    const tabsEl = document.getElementById('thaiDayTabs');
    const gridEl = document.getElementById('thaiDayResults');
    if (!tabsEl || !gridEl) return;

    tabsEl.innerHTML = THAI_DAYS.map(d => {
      const active = State.activeThaiDay === d.id;
      return `
        <button type="button" data-thai-day="${d.id}"
          class="p-2.5 rounded-xl border text-left transition flex items-center gap-2 ${
            active ? 'bg-[#1F2421] text-white border-[#1F2421] shadow-xs' : 'bg-white text-[#1F2421] border-[#E5DFD3] hover:border-[#C7BEA9]'
          }">
          <span class="w-4 h-4 rounded-full shrink-0 border border-white/60" style="background:${d.hex}"></span>
          <div class="min-w-0">
            <div class="text-xs font-bold truncate">${d.dayTh}</div>
            <div class="text-[10px] opacity-75 truncate">${d.colorName}</div>
          </div>
        </button>
      `;
    }).join('');

    const cur = THAI_DAYS.find(d => d.id === State.activeThaiDay) || THAI_DAYS[0];
    // Prioritize Thai + beloved international blooms in that lucky color
    const matches = FLOWERS
      .filter(f => f.color === cur.colorId && !f.etiquetteWarn)
      .sort((a, b) => (b.origin === 'thai' ? 1 : 0) - (a.origin === 'thai' ? 1 : 0))
      .slice(0, 8);

    gridEl.innerHTML = `
      <div class="col-span-full flex flex-wrap items-center justify-between gap-2 bg-white border border-[#E5DFD3] rounded-xl px-4 py-3">
        <div class="flex items-center gap-2.5">
          <span class="w-5 h-5 rounded-full border border-black/10 shrink-0" style="background:${cur.hex}"></span>
          <div class="text-xs sm:text-sm text-[#1F2421]">
            <strong>${cur.dayTh} (${cur.colorName}):</strong> <span class="text-[#5C665E]">${cur.bless}</span>
          </div>
        </div>
        <button type="button" data-jump-color="${cur.colorId}" class="text-xs font-semibold text-[#2F5233] hover:underline">
          ดูดอกไม้สีนี้ทั้งหมดในสารานุกรม →
        </button>
      </div>
      ${matches.map(f => `
        <div class="rounded-xl bg-white border border-[#E5DFD3] overflow-hidden flex flex-col cursor-pointer hover:border-[#2F5233]/40 transition" data-flower-id="${escapeHtml(f.id)}">
          <img src="${escapeHtml(f.img || createBotanicalFallbackSvg(f))}" alt="${escapeHtml(f.en)}" loading="lazy" class="w-full h-36 object-cover bg-[#EFE9DF]" />
          <div class="p-3.5">
            <div class="font-serif-editorial text-lg font-bold text-[#1F2421]">${escapeHtml(f.th)}</div>
            <div class="text-[11px] text-[#5C665E]">${escapeHtml(f.en)}</div>
            <p class="text-xs text-[#2F5233] mt-1.5 line-clamp-2">${escapeHtml(f.meaningTh)}</p>
          </div>
        </div>
      `).join('')}
    `;
  }

  function renderOccasionRecipes() {
    const grid = document.getElementById('occasionRecipesGrid');
    if (!grid || !global.FloraStudio) return;
    grid.innerHTML = global.FloraStudio.RECIPES.map(rec => {
      const previewFlowers = rec.items.filter(i => i.kind === 'flower').map(i => FLOWERS.find(f => f.id === i.id)).filter(Boolean).slice(0, 4);
      return `
        <div class="bg-white border border-[#E5DFD3] rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-[#C7BEA9] transition">
          <div class="space-y-2.5">
            <div class="flex items-center -space-x-2">
              ${previewFlowers.map(f => `<img src="${escapeHtml(f.img || createBotanicalFallbackSvg(f))}" alt="${escapeHtml(f.en)}" class="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs bg-[#EFE9DF]" />`).join('')}
            </div>
            <div>
              <h3 class="font-serif-editorial text-xl font-bold text-[#1F2421]">${escapeHtml(rec.nameTh)}</h3>
              <div class="text-[11px] text-[#5C665E]">${escapeHtml(rec.nameEn)}</div>
              <p class="text-xs text-[#4A534C] mt-1.5 leading-relaxed">${escapeHtml(rec.descTh)}</p>
            </div>
          </div>
          <button type="button" data-launch-recipe="${rec.id}"
            class="w-full py-2 px-3.5 rounded-xl bg-[#2F5233] hover:bg-[#223D25] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition">
            <i data-lucide="palette" class="w-3.5 h-3.5"></i>
            <span>ลองจัดเซตนี้ลงแจกันทันที</span>
          </button>
        </div>
      `;
    }).join('');
    if (global.lucide) global.lucide.createIcons();
  }

  // --------------------------------------------------------------------------
  // 8. BOUQUET DRAWER & VIEW NAVIGATION
  // --------------------------------------------------------------------------
  function renderBouquetDrawer() {
    const badge = document.getElementById('bouquetCountBadge');
    const list = document.getElementById('bouquetList');
    const copyBtn = document.getElementById('copyBouquetBtn');
    const clearBtn = document.getElementById('clearBouquetBtn');
    const sendBtn = document.getElementById('sendBouquetToStudioBtn');

    badge.textContent = String(State.bouquetIds.length);
    const selected = State.bouquetIds.map(id => FLOWERS.find(f => f.id === id)).filter(Boolean);
    copyBtn.disabled = selected.length === 0;
    clearBtn.disabled = selected.length === 0;
    if (sendBtn) sendBtn.disabled = selected.length === 0;

    if (!selected.length) {
      list.innerHTML = `
        <div class="py-12 px-4 text-center">
          <div class="w-11 h-11 mx-auto rounded-full bg-white border border-[#E5DFD3] flex items-center justify-center text-[#5C665E] mb-3">
            <i data-lucide="flower" class="w-5 h-5"></i>
          </div>
          <p class="text-sm font-medium text-[#1F2421]">ยังไม่มีดอกไม้ที่บันทึกไว้</p>
          <p class="text-xs text-[#5C665E] mt-1">กดไอคอนบันทึกบนการ์ดดอกไม้เพื่อรวบรวมความหมาย หรือกดไอคอนจานสีเพื่อใส่ลงแจกันโดยตรง</p>
        </div>
      `;
    } else {
      list.innerHTML = selected.map(f => `
        <div class="p-3 rounded-xl bg-white border border-[#E5DFD3] flex items-start justify-between gap-3">
          <div class="flex items-start gap-3 min-w-0">
            <img src="${escapeHtml(f.img || createBotanicalFallbackSvg(f))}" alt="${escapeHtml(f.en)}" class="w-13 h-13 rounded-lg object-cover shrink-0 bg-[#EFE9DF]" />
            <div class="min-w-0">
              <div class="font-serif-editorial text-base font-bold text-[#1F2421] truncate">${escapeHtml(f.th)} · ${escapeHtml(f.en)}</div>
              <div class="text-xs text-[#2F5233] mt-0.5 leading-snug">${escapeHtml(f.meaningTh)}</div>
            </div>
          </div>
          <button type="button" data-remove-bouquet="${escapeHtml(f.id)}" aria-label="ลบออก" class="p-1.5 rounded-lg text-[#5C665E] hover:bg-[#FAF7F2] hover:text-[#B85D43] shrink-0">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      `).join('');
    }
    if (global.lucide) global.lucide.createIcons();
  }

  function switchView(viewName) {
    State.view = viewName;
    document.getElementById('catalogView').classList.toggle('hidden', viewName !== 'catalog');
    document.getElementById('studioView').classList.toggle('hidden', viewName !== 'studio');
    document.getElementById('guidesView').classList.toggle('hidden', viewName !== 'guides');

    document.querySelectorAll('.view-tab-btn').forEach(btn => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle('nav-tab-active', active);
      btn.classList.toggle('text-[#5C665E]', !active);
    });

    if (viewName === 'studio' && global.FloraStudio) {
      global.FloraStudio.refresh();
    }
    if (viewName === 'guides') {
      renderDailyOracle();
      renderBirthMonths();
      renderThaiDays();
      renderOccasionRecipes();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleBouquetItem(flowerId) {
    const idx = State.bouquetIds.indexOf(flowerId);
    const fl = FLOWERS.find(f => f.id === flowerId);
    if (idx >= 0) {
      State.bouquetIds.splice(idx, 1);
      showToast(`นำ ${fl?.th || ''} ออกจากรายการที่บันทึกแล้ว`);
    } else {
      State.bouquetIds.push(flowerId);
      showToast(`บันทึก ${fl?.th || ''} ลงช่อความหมายแล้ว`);
    }
    persistBouquet();
    renderGrid();
    renderBouquetDrawer();
    if (State.activeFlowerId === flowerId) renderModal(flowerId);
  }

  function resetAllFilters() {
    State.query = '';
    State.searchMode = 'all';
    State.colors.clear();
    State.mood = 'all';
    State.origin = 'all';
    State.occasion = 'all';
    State.petSafeOnly = false;
    State.hideCaution = false;
    State.letter = 'ALL';
    State.visibleLimit = PAGE_SIZE;

    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    document.getElementById('clearSearchBtn')?.classList.add('hidden');
    const ocSel = document.getElementById('occasionSelect');
    if (ocSel) ocSel.value = 'all';
    updateToggleButtonStyle('petSafeToggleBtn', false);
    updateToggleButtonStyle('onlyPositiveToggleBtn', false);
    updateSearchModeButtons();
    renderColorFilters();
    renderMoodFilters();
    renderOriginFilters();
    renderAlphaBar();
    renderGrid();
  }

  function updateToggleButtonStyle(btnId, active) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.classList.toggle('bg-[#2F5233]', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('border-[#2F5233]', active);
    btn.classList.toggle('bg-white', !active);
    btn.classList.toggle('text-[#3C453E]', !active);
    btn.classList.toggle('border-[#E5DFD3]', !active);
  }

  function updateSearchModeButtons() {
    document.querySelectorAll('.search-mode-btn').forEach(btn => {
      const active = btn.dataset.searchMode === State.searchMode;
      btn.className = `search-mode-btn px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
        active ? 'bg-[#2F5233] text-white' : 'text-[#5C665E] hover:text-[#1F2421]'
      }`;
    });
  }

  function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === State.lang;
      btn.className = `lang-btn px-2 py-1 rounded-md transition-colors ${
        active ? 'bg-[#2F5233] text-white' : 'text-[#5C665E] hover:text-[#1F2421]'
      }`;
    });
  }

  // --------------------------------------------------------------------------
  // 9. EVENT CONTROLLER
  // --------------------------------------------------------------------------
  function bindEvents() {
    // View tabs
    document.querySelectorAll('.view-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.getElementById('heroLaunchStudioBtn')?.addEventListener('click', () => switchView('studio'));

    // Search
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    let searchTimer = null;
    searchInput?.addEventListener('input', e => {
      State.query = e.target.value;
      State.visibleLimit = PAGE_SIZE;
      clearSearchBtn.classList.toggle('hidden', !State.query);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(renderGrid, 110);
    });

    clearSearchBtn?.addEventListener('click', () => {
      State.query = '';
      State.visibleLimit = PAGE_SIZE;
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
      searchInput.focus();
      renderGrid();
    });

    document.querySelectorAll('.search-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        State.searchMode = btn.dataset.searchMode;
        State.visibleLimit = PAGE_SIZE;
        updateSearchModeButtons();
        renderGrid();
      });
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        State.lang = btn.dataset.lang;
        updateLanguageButtons();
        renderColorFilters();
        renderMoodFilters();
        renderOriginFilters();
        renderGrid();
      });
    });

    document.getElementById('quickMeaningChips')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-quick-meaning]');
      if (!btn) return;
      State.searchMode = 'meaning';
      State.query = btn.dataset.quickMeaning;
      State.visibleLimit = PAGE_SIZE;
      searchInput.value = State.query;
      clearSearchBtn.classList.remove('hidden');
      updateSearchModeButtons();
      renderGrid();
    });

    // Multi-Color Filter & Palette Presets
    document.getElementById('colorFilterBar')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-color-filter]');
      if (!btn) return;
      const cid = btn.dataset.colorFilter;
      if (cid === 'all') {
        State.colors.clear();
      } else {
        if (State.colors.has(cid)) State.colors.delete(cid);
        else State.colors.add(cid);
      }
      State.visibleLimit = PAGE_SIZE;
      renderColorFilters();
      renderGrid();
    });

    document.getElementById('colorPalettePresets')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-palette-preset]');
      if (!btn) return;
      const p = COLOR_PALETTE_PRESETS.find(x => x.id === btn.dataset.palettePreset);
      if (!p) return;
      State.colors = new Set(p.colors);
      State.visibleLimit = PAGE_SIZE;
      renderColorFilters();
      renderGrid();
      showToast(`กรองตามชุดสี "${p.label}" แล้ว`);
    });

    // Mood, Origin, Occasion, Pet-Safe, Caution, Alpha, Sort
    document.getElementById('moodFilters')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-mood]');
      if (!btn) return;
      State.mood = btn.dataset.mood;
      State.visibleLimit = PAGE_SIZE;
      renderMoodFilters();
      renderGrid();
    });

    document.getElementById('originFilters')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-origin]');
      if (!btn) return;
      State.origin = btn.dataset.origin;
      State.visibleLimit = PAGE_SIZE;
      renderOriginFilters();
      renderGrid();
    });

    document.getElementById('occasionSelect')?.addEventListener('change', e => {
      State.occasion = e.target.value;
      State.visibleLimit = PAGE_SIZE;
      renderGrid();
    });

    document.getElementById('petSafeToggleBtn')?.addEventListener('click', () => {
      State.petSafeOnly = !State.petSafeOnly;
      State.visibleLimit = PAGE_SIZE;
      updateToggleButtonStyle('petSafeToggleBtn', State.petSafeOnly);
      renderGrid();
    });

    document.getElementById('onlyPositiveToggleBtn')?.addEventListener('click', () => {
      State.hideCaution = !State.hideCaution;
      State.visibleLimit = PAGE_SIZE;
      updateToggleButtonStyle('onlyPositiveToggleBtn', State.hideCaution);
      renderGrid();
    });

    document.getElementById('alphaBar')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-letter]');
      if (!btn) return;
      State.letter = btn.dataset.letter;
      State.visibleLimit = PAGE_SIZE;
      renderAlphaBar();
      renderGrid();
    });

    document.getElementById('sortSelect')?.addEventListener('change', e => {
      State.sort = e.target.value;
      renderGrid();
    });

    document.getElementById('loadMoreBtn')?.addEventListener('click', () => {
      State.visibleLimit += PAGE_SIZE;
      renderGrid();
    });

    // Grid Card clicks
    document.getElementById('flowerGrid')?.addEventListener('click', e => {
      const vaseBtn = e.target.closest('[data-quick-vase]');
      if (vaseBtn) {
        e.stopPropagation();
        global.FloraStudio?.addFlower(vaseBtn.dataset.quickVase);
        return;
      }
      const toggleBtn = e.target.closest('[data-toggle-bouquet]');
      if (toggleBtn) {
        e.stopPropagation();
        toggleBouquetItem(toggleBtn.dataset.toggleBouquet);
        return;
      }
      const card = e.target.closest('[data-flower-id]');
      if (card) renderModal(card.dataset.flowerId);
    });

    // Modal clicks
    document.getElementById('modalContent')?.addEventListener('click', e => {
      const vaseBtn = e.target.closest('[data-modal-vase]');
      if (vaseBtn) {
        global.FloraStudio?.addFlower(vaseBtn.dataset.modalVase);
        renderModal(null);
        switchView('studio');
        return;
      }
      const pairBtn = e.target.closest('[data-pair-to-vase]');
      if (pairBtn) {
        const [a, b] = pairBtn.dataset.pairToVase.split('|');
        global.FloraStudio?.loadFlowersBatch([a, b, a], 'glass-cylinder', 'dome');
        renderModal(null);
        switchView('studio');
        showToast('จัดคู่ดอกไม้ลงแจกันจำลองแล้ว');
        return;
      }
      const compBtn = e.target.closest('[data-open-companion]');
      if (compBtn) {
        renderModal(compBtn.dataset.openCompanion);
        return;
      }
      const bBtn = e.target.closest('[data-modal-bouquet]');
      if (bBtn) toggleBouquetItem(bBtn.dataset.modalBouquet);
    });

    document.getElementById('closeModalBtn')?.addEventListener('click', () => renderModal(null));
    document.getElementById('modalBackdrop')?.addEventListener('click', () => renderModal(null));

    // Oracle Modal & Guides View interactions
    const oracleModal = document.getElementById('oracleModal');
    document.getElementById('openOracleQuickBtn')?.addEventListener('click', () => {
      renderDailyOracle(pickOracleFlower(true));
      oracleModal.classList.remove('hidden');
      oracleModal.classList.add('flex');
    });
    document.getElementById('closeOracleBtn')?.addEventListener('click', () => {
      oracleModal.classList.add('hidden');
      oracleModal.classList.remove('flex');
    });
    document.getElementById('oracleBackdrop')?.addEventListener('click', () => {
      oracleModal.classList.add('hidden');
      oracleModal.classList.remove('flex');
    });

    document.body.addEventListener('click', e => {
      if (e.target.closest('#oracleReshuffleBtn') || e.target.closest('#oracleModalShuffleBtn')) {
        renderDailyOracle(pickOracleFlower(true));
        return;
      }
      const oVase = e.target.closest('[data-oracle-to-vase]');
      if (oVase) {
        oracleModal.classList.add('hidden');
        oracleModal.classList.remove('flex');
        global.FloraStudio?.addFlower(oVase.dataset.oracleToVase);
        switchView('studio');
        return;
      }
      const bmBtn = e.target.closest('[data-birth-month]');
      if (bmBtn) {
        State.activeBirthMonth = parseInt(bmBtn.dataset.birthMonth, 10);
        renderBirthMonths();
        return;
      }
      const bmVase = e.target.closest('[data-birth-to-vase]');
      if (bmVase) {
        const m = parseInt(bmVase.dataset.birthToVase, 10);
        const cur = BIRTH_MONTHS.find(b => b.m === m);
        const ids = FLOWERS.filter(f => f.birthMonth === m && !f.etiquetteWarn).slice(0, 5).map(f => f.id);
        global.FloraStudio?.loadFlowersBatch(ids, cur?.vase || 'glass-cylinder', 'dome');
        switchView('studio');
        showToast(`จัดช่อดอกไม้ประจำเดือน${cur?.th || ''}ลงแจกันแล้ว`);
        return;
      }
      const tdBtn = e.target.closest('[data-thai-day]');
      if (tdBtn) {
        State.activeThaiDay = tdBtn.dataset.thaiDay;
        renderThaiDays();
        return;
      }
      const jumpColor = e.target.closest('[data-jump-color]');
      if (jumpColor) {
        resetAllFilters();
        State.colors.add(jumpColor.dataset.jumpColor);
        renderColorFilters();
        renderGrid();
        switchView('catalog');
        return;
      }
      const launchRec = e.target.closest('[data-launch-recipe]');
      if (launchRec) {
        global.FloraStudio?.applyRecipe(launchRec.dataset.launchRecipe);
        switchView('studio');
        return;
      }
      // Card clicks inside Guides View
      if (State.view === 'guides') {
        const guideCard = e.target.closest('#guidesView [data-flower-id]');
        if (guideCard) renderModal(guideCard.dataset.flowerId);
      }
    });

    // Bouquet Drawer
    const drawer = document.getElementById('bouquetDrawer');
    document.getElementById('openBouquetBtn')?.addEventListener('click', () => {
      renderBouquetDrawer();
      drawer.classList.remove('hidden');
    });
    document.getElementById('closeDrawerBtn')?.addEventListener('click', () => drawer.classList.add('hidden'));
    document.getElementById('drawerBackdrop')?.addEventListener('click', () => drawer.classList.add('hidden'));

    document.getElementById('bouquetList')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-remove-bouquet]');
      if (btn) toggleBouquetItem(btn.dataset.removeBouquet);
    });

    document.getElementById('sendBouquetToStudioBtn')?.addEventListener('click', () => {
      if (!State.bouquetIds.length) return;
      global.FloraStudio?.loadFlowersBatch(State.bouquetIds.slice(0, 12), 'glass-cylinder', 'dome');
      drawer.classList.add('hidden');
      switchView('studio');
      showToast('ส่งช่อที่บันทึกไปจัดลงแจกันแล้ว!');
    });

    document.getElementById('copyBouquetBtn')?.addEventListener('click', () => {
      const selected = State.bouquetIds.map(id => FLOWERS.find(f => f.id === id)).filter(Boolean);
      if (!selected.length) return;
      const lines = [
        '💐 ช่อภาษาดอกไม้ (Flora Lexicon Bouquet)',
        ...selected.map((f, i) => `${i + 1}. ${f.th} (${f.en}) — ${f.meaningTh} / ${f.meaningEn}`)
      ];
      copyTextSafely(lines.join('\n'), 'คัดลอกคำแปลความหมายช่อดอกไม้แล้ว');
    });

    document.getElementById('clearBouquetBtn')?.addEventListener('click', () => {
      State.bouquetIds = [];
      persistBouquet();
      renderGrid();
      renderBouquetDrawer();
      showToast('ล้างรายการที่บันทึกทั้งหมดแล้ว');
    });

    // Reset buttons
    document.getElementById('resetAllFiltersBtn')?.addEventListener('click', resetAllFilters);
    document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);
    document.getElementById('brandResetBtn')?.addEventListener('click', () => {
      resetAllFilters();
      switchView('catalog');
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (State.activeFlowerId) renderModal(null);
        if (!oracleModal.classList.contains('hidden')) {
          oracleModal.classList.add('hidden');
          oracleModal.classList.remove('flex');
        }
        if (!drawer.classList.contains('hidden')) drawer.classList.add('hidden');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 10. BOOTSTRAP
  // --------------------------------------------------------------------------
  function initApp() {
    const badge = document.getElementById('heroStatsBadge');
    if (badge) {
      const thaiCount = FLOWERS.filter(f => f.origin === 'thai').length;
      badge.textContent = `${FLOWERS.length} ดอกไม้ที่ตรวจสอบความหมายและภาพจริงแล้ว (รวมดอกไม้ไทย ${thaiCount} ชนิด) · Verified Botanical Lexicon`;
    }

    renderQuickMeaningChips();
    renderColorFilters();
    renderMoodFilters();
    renderOriginFilters();
    renderAlphaBar();
    renderGrid();
    renderBouquetDrawer();
    bindEvents();

    // Initialize Virtual Vase Studio with clean bridge
    global.FloraStudio?.init({
      COLORS,
      toast: showToast,
      copyText: copyTextSafely,
      fallbackSvg: createBotanicalFallbackSvg,
      openDetail: renderModal
    });

    if (global.lucide) global.lucide.createIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})(window);
