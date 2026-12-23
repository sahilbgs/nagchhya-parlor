/* =====================================================================
   Paan Shop Khata — Live Customer Tabs, Keyword Search & WhatsApp Bills
   Pure Vanilla JS + localStorage (Zero dependencies, instant offline use)
   ===================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'paan_shop_khata_v1';

  const CATEGORIES = [
    'Gutka / Masala',
    'Paan',
    'Chai / Drink',
    'Chips',
    'Cookies',
    'Cigarette',
    'Other',
  ];

  const EMOJI_CHOICES = ['🌿', '🍃', '☕', '🥤', '🥔', '🍪', '🚬', '🍬', '🔥', '💧', '🍫', '📦', '🧂', '🫖'];

  const STARTER_ITEMS = [
    { name: 'Vimal Elaichi ₹10', price: 10, category: 'Gutka / Masala', keywords: 'vimal, vim, gutka, masala, elaichi, pan masala, 10', emoji: '🌿' },
    { name: 'Vimal Bada ₹20', price: 20, category: 'Gutka / Masala', keywords: 'vimal, vim, bada, big, gutka, masala, 20', emoji: '🌿' },
    { name: 'Rajnigandha ₹20', price: 20, category: 'Gutka / Masala', keywords: 'rajnigandha, rajni, rg, masala, gutka', emoji: '🌿' },
    { name: 'Shikhar / Tulsi ₹10', price: 10, category: 'Gutka / Masala', keywords: 'shikhar, tulsi, gutka, zarda, masala', emoji: '🌿' },
    { name: 'Sweet Supari ₹5', price: 5, category: 'Gutka / Masala', keywords: 'supari, meethi, sweet, pass pass, saunf', emoji: '🍬' },

    { name: 'Sada Paan', price: 20, category: 'Paan', keywords: 'sada, safa, paan, pan, kalkatta', emoji: '🍃' },
    { name: 'Meetha Paan', price: 30, category: 'Paan', keywords: 'meetha, mitha, sweet, paan, pan, gulkand', emoji: '🍃' },
    { name: 'Masala Paan', price: 30, category: 'Paan', keywords: 'masala, paan, pan, banarasi', emoji: '🍃' },
    { name: 'Special Banarasi Paan', price: 40, category: 'Paan', keywords: 'special, banarasi, paan, pan, fire, ice', emoji: '🍃' },

    { name: 'Cutting Chai', price: 10, category: 'Chai / Drink', keywords: 'chai, chay, tea, cutting, half, adha', emoji: '☕' },
    { name: 'Masala Chai (Full)', price: 15, category: 'Chai / Drink', keywords: 'chai, chay, tea, masala, full, special, adrak', emoji: '☕' },
    { name: 'Hot Coffee', price: 20, category: 'Chai / Drink', keywords: 'coffee, cofi, kofi, hot, drink', emoji: '☕' },
    { name: 'Cold Drink (250ml)', price: 20, category: 'Chai / Drink', keywords: 'cold drink, coke, pepsi, thums up, sprite, fanta, soda, cola', emoji: '🥤' },
    { name: 'Water Bottle', price: 20, category: 'Chai / Drink', keywords: 'pani, water, bottle, bisleri, kinley', emoji: '💧' },
    { name: 'Nimbu Soda', price: 20, category: 'Chai / Drink', keywords: 'nimbu, soda, shikanji, lemon, cold', emoji: '🥤' },

    { name: 'Lays Classic ₹10', price: 10, category: 'Chips', keywords: 'lays, chip, chips, wafer, salted, yellow', emoji: '🥔' },
    { name: 'Lays Magic Masala ₹20', price: 20, category: 'Chips', keywords: 'lays, blue, magic, masala, chip, chips, 20', emoji: '🥔' },
    { name: 'Kurkure Masala ₹10', price: 10, category: 'Chips', keywords: 'kurkure, chip, chips, masala, namkeen, orange', emoji: '🥔' },
    { name: 'Balaji Wafers ₹10', price: 10, category: 'Chips', keywords: 'balaji, wafer, chip, chips, namkeen', emoji: '🥔' },
    { name: 'Aloo Bhujia ₹10', price: 10, category: 'Chips', keywords: 'bhujia, aloo, haldiram, namkeen, sev, chip', emoji: '🧂' },

    { name: 'Parle-G ₹5', price: 5, category: 'Cookies', keywords: 'parle, parleg, biscuit, biskut, cookie, cookies, 5', emoji: '🍪' },
    { name: 'Good Day Butter ₹10', price: 10, category: 'Cookies', keywords: 'good day, goodday, biscuit, biskut, cookie, cookies, butter', emoji: '🍪' },
    { name: 'Oreo ₹10', price: 10, category: 'Cookies', keywords: 'oreo, chocolate, cream, biscuit, biskut, cookie, cookies', emoji: '🍪' },
    { name: 'Hide & Seek ₹20', price: 20, category: 'Cookies', keywords: 'hide, seek, choco, biscuit, biskut, cookie, cookies', emoji: '🍪' },
    { name: 'Khari / Toast', price: 15, category: 'Cookies', keywords: 'khari, toast, rusk, chai, biscuit, cookies', emoji: '🍪' },

    { name: 'Gold Flake Small', price: 12, category: 'Cigarette', keywords: 'gold, flake, gf, small, choti, cig, cigarette, sutta', emoji: '🚬' },
    { name: 'Gold Flake King', price: 18, category: 'Cigarette', keywords: 'gold, flake, king, gf, bada, cig, cigarette, sutta', emoji: '🚬' },
    { name: 'Classic Milds', price: 18, category: 'Cigarette', keywords: 'classic, milds, mild, cig, cigarette, sutta', emoji: '🚬' },
    { name: 'Marlboro Advance', price: 18, category: 'Cigarette', keywords: 'marlboro, advance, adv, cig, cigarette, sutta', emoji: '🚬' },

    { name: 'Lighter', price: 15, category: 'Other', keywords: 'lighter, lyt, machis, fire, matchbox', emoji: '🔥' },
    { name: 'Center Fresh / Gum', price: 2, category: 'Other', keywords: 'center fresh, chewing gum, gum, mint, toffee', emoji: '🍬' },
    { name: 'Mouth Freshener', price: 5, category: 'Other', keywords: 'freshener, pass pass, rajni, saunf, mint', emoji: '🍬' },
    { name: 'Hajmola / Eno', price: 10, category: 'Other', keywords: 'hajmola, eno, gas, digestion, goli', emoji: '📦' },
  ];

  /* -------------------- STATE -------------------- */
  let state = loadState();
  let ui = {
    view: 'counter',
    selectedCategory: 'All',
    searchQuery: '',
    pendingItem: null, // If user tapped item before selecting customer
    finalBillPayMode: 'Cash',
    confirmCallback: null,
  };

  function defaultState() {
    return {
      settings: {
        shopName: 'Apni Paan Shop',
        shopPhone: '',
        shopAddress: '',
        upiId: '',
        autoWp: true,
        wpMode: 'wame', // 'wame' | 'web'
        sameTab: true,
        includeItemTime: true,
      },
      items: STARTER_ITEMS.map((item, i) => ({
        id: 'itm_seed_' + (i + 1),
        ...item,
      })),
      customers: [],
      activeTabs: {}, // customerId -> { customerId, openedAt, items: [], waLog: [] }
      activeCustomerId: null,
      bills: [],
      nextBillNo: 1,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const def = defaultState();
      return {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        items: Array.isArray(parsed.items) ? parsed.items : def.items,
        customers: Array.isArray(parsed.customers) ? parsed.customers : [],
        activeTabs: parsed.activeTabs && typeof parsed.activeTabs === 'object' ? parsed.activeTabs : {},
        bills: Array.isArray(parsed.bills) ? parsed.bills : [],
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Storage full ho gaya! Backup download karo.', 'error');
    }
  }

  /* -------------------- HELPERS -------------------- */
  const $ = (id) => document.getElementById(id);

  function uid(prefix = 'id') {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtMoney(n) {
    const val = Number(n) || 0;
    const formatted = Number.isInteger(val) ? val.toString() : val.toFixed(2).replace(/\.00$/, '');
    return '₹' + formatted;
  }

  function normalizePhone(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    return digits;
  }

  function fmtPhoneDisplay(digits10) {
    const d = normalizePhone(digits10);
    if (d.length !== 10) return String(digits10 || '');
    return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
  }

  function fmtTime(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  function fmtDateTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' +
      d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  function fmtDurationSince(iso) {
    const mins = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
    if (mins < 1) return 'abhi baithe hain';
    if (mins < 60) return `${mins} min se`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m ? `${h}h ${m}m se` : `${h}h se`;
  }

  function isToday(iso) {
    const d = new Date(iso);
    const now = new Date();
    return d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate();
  }

  function isWithinDays(iso, days) {
    const diff = Date.now() - new Date(iso).getTime();
    return diff <= days * 86400000;
  }

  function getCustomer(id) {
    return state.customers.find((c) => c.id === id) || null;
  }

  function getTabTotals(tab) {
    if (!tab || !Array.isArray(tab.items)) return { count: 0, total: 0 };
    let count = 0;
    let total = 0;
    for (const line of tab.items) {
      count += Number(line.qty) || 0;
      total += (Number(line.qty) || 0) * (Number(line.price) || 0);
    }
    return { count, total };
  }

  function getCustomerStats(custId) {
    let visits = 0;
    let totalSpent = 0;
    let udharBalance = 0;
    for (const b of state.bills) {
      if (b.customerId !== custId) continue;
      visits++;
      totalSpent += Number(b.total) || 0;
      if (b.paymentMode === 'Udhar' && !b.udharPaid) {
        udharBalance += Number(b.total) || 0;
      }
    }
    return { visits, totalSpent, udharBalance };
  }

  function buildWhatsAppUrl(phone10, message) {
    const clean = normalizePhone(phone10);
    const encoded = encodeURIComponent(message);
    if (state.settings.wpMode === 'web') {
      return `https://web.whatsapp.com/send?phone=91${clean}&text=${encoded}`;
    }
    return `https://wa.me/91${clean}?text=${encoded}`;
  }

  function buildItemAddedMessage(customer, addedLine, deltaQty, tab) {
    const { count, total } = getTabTotals(tab);
    const timeStr = state.settings.includeItemTime ? ` (${fmtTime(new Date().toISOString())})` : '';
    const shop = state.settings.shopName || 'Paan Shop';
    const qtyLabel = deltaQty > 0 ? `+${deltaQty}` : `${deltaQty}`;
    const lineAmt = Math.abs(deltaQty) * addedLine.price;

    const lines = [
      `*${shop}*`,
      `Namaste ${customer.name} ji!`,
      deltaQty > 0
        ? `Aapke bill me add hua${timeStr}:`
        : `Aapke bill se hataya gaya${timeStr}:`,
      `${qtyLabel} × ${addedLine.name} (${fmtMoney(addedLine.price)}) = ${fmtMoney(lineAmt)}`,
      '',
      `Abhi tak ka Total: *${fmtMoney(total)}*`,
      `(${count} item${count === 1 ? '' : 's'} chal rahe hain)`,
    ];
    return lines.join('\n');
  }

  function buildRunningSummaryMessage(customer, tab) {
    const { count, total } = getTabTotals(tab);
    const shop = state.settings.shopName || 'Paan Shop';
    const lines = [
      `*${shop}* — Running Bill`,
      `Customer: ${customer.name}`,
      `Date: ${fmtDateTime(new Date().toISOString())}`,
      '----------------',
    ];
    if (!tab.items.length) {
      lines.push('(Abhi koi item add nahi hai)');
    } else {
      tab.items.forEach((l, idx) => {
        lines.push(`${idx + 1}. ${l.name} — ${l.qty} × ${fmtMoney(l.price)} = ${fmtMoney(l.qty * l.price)}`);
      });
    }
    lines.push('----------------');
    lines.push(`*Abhi tak Total (${count} items): ${fmtMoney(total)}*`);
    if (state.settings.upiId) {
      lines.push(`UPI: ${state.settings.upiId}`);
    }
    return lines.join('\n');
  }

  function buildFinalBillMessage(bill) {
    const shop = state.settings.shopName || 'Paan Shop';
    const lines = [
      `*${shop}*`,
    ];
    if (state.settings.shopAddress) lines.push(state.settings.shopAddress);
    if (state.settings.shopPhone) lines.push(`Ph: ${state.settings.shopPhone}`);
    lines.push('================');
    lines.push(`*FINAL BILL #${bill.billNo}*`);
    lines.push(`Customer: ${bill.customerName}`);
    lines.push(`Date: ${fmtDateTime(bill.createdAt)}`);
    lines.push('----------------');
    bill.items.forEach((l, idx) => {
      lines.push(`${idx + 1}. ${l.name} — ${l.qty} × ${fmtMoney(l.price)} = ${fmtMoney(l.qty * l.price)}`);
    });
    lines.push('----------------');
    lines.push(`Subtotal (${bill.itemCount} items): ${fmtMoney(bill.subtotal)}`);
    if (bill.discount > 0) {
      lines.push(`Discount: -${fmtMoney(bill.discount)}`);
    }
    lines.push(`*GRAND TOTAL: ${fmtMoney(bill.total)}*`);
    if (bill.paymentMode === 'Udhar') {
      lines.push(bill.udharPaid
        ? `Status: PAID ✅ (Udhar Clear - ${bill.udharPaidMode || 'Cash'})`
        : 'Status: *UDHAR (Pending)* ⏳');
    } else {
      lines.push(`Status: PAID ✅ (${bill.paymentMode})`);
    }
    if (bill.note) lines.push(`Note: ${bill.note}`);
    if (state.settings.upiId && !bill.udharPaid && bill.paymentMode !== 'Cash') {
      lines.push(`\nUPI ID: ${state.settings.upiId}`);
    } else if (state.settings.upiId && bill.paymentMode === 'Udhar' && !bill.udharPaid) {
      lines.push(`\nUPI se bhejne ke liye: ${state.settings.upiId}`);
    }
    lines.push('\nDhanyawad! Phir aayiyega 🙏');
    return lines.join('\n');
  }

  function openWhatsApp(phone10, message, autoTriggered = false) {
    const url = buildWhatsAppUrl(phone10, message);
    const sameTab = state.settings.sameTab !== false;
    const target = sameTab ? 'paan_shop_wp' : '_blank';
    const features = sameTab ? '' : 'noopener,noreferrer';
    try {
      const win = features ? window.open(url, target, features) : window.open(url, target);
      if (!win && autoTriggered) {
        return { url, blocked: true };
      }
      return { url, blocked: false };
    } catch {
      return { url, blocked: true };
    }
  }

  function copyText(text, successMsg = 'Message copy ho gaya!') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('Copy nahi ho paya — manually select karein.', 'error');
    }
    ta.remove();
  }

  function showToast(message, type = 'normal', wpUrl = null, copyPayload = null) {
    const container = $('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const span = document.createElement('span');
    span.textContent = message;
    el.appendChild(span);

    if (wpUrl || copyPayload) {
      const actions = document.createElement('div');
      actions.className = 'toast-actions';
      if (wpUrl) {
        const a = document.createElement('a');
        a.href = wpUrl;
        a.target = state.settings.sameTab ? 'paan_shop_wp' : '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'toast-btn';
        a.textContent = '📲 Send WP';
        actions.appendChild(a);
      }
      if (copyPayload) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'toast-btn toast-btn-alt';
        b.textContent = 'Copy';
        b.addEventListener('click', () => copyText(copyPayload));
        actions.appendChild(b);
      }
      el.appendChild(actions);
    }

    container.appendChild(el);
    const timeout = wpUrl ? 5500 : 2800;
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, timeout);
  }

  function showConfirm(title, message, onConfirm) {
    $('confirmTitle').textContent = title;
    $('confirmMessage').textContent = message;
    ui.confirmCallback = onConfirm;
    openModal('modalConfirm');
  }

  function openModal(id) {
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
    if (id === 'modalCustomer') {
      ui.pendingItem = null;
    }
  }

  function switchView(viewName) {
    ui.view = viewName;
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === 'view-' + viewName);
    });
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    closeMobileBillDrawer();
    render();
    if (viewName === 'counter') {
      setTimeout(() => $('itemSearchInput').focus({ preventScroll: true }), 80);
    }
  }

  function openMobileBillDrawer() {
    $('posRightDrawer').classList.add('drawer-open');
    $('drawerBackdrop').classList.remove('hidden');
  }

  function closeMobileBillDrawer() {
    $('posRightDrawer').classList.remove('drawer-open');
    $('drawerBackdrop').classList.add('hidden');
  }

  /* -------------------- KEYWORD SEARCH ENGINE -------------------- */
  function getFilteredCatalogItems(query, category = 'All') {
    const q = (query || '').trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const matches = [];
    for (const item of state.items) {
      if (category !== 'All' && item.category !== category) continue;
      if (!tokens.length) {
        matches.push({ item, score: 0 });
        continue;
      }
      const nameL = (item.name || '').toLowerCase();
      const kwL = (item.keywords || '').toLowerCase();
      const catL = (item.category || '').toLowerCase();
      const haystack = `${nameL} ${kwL} ${catL}`;

      const allMatch = tokens.every((t) => haystack.includes(t));
      if (!allMatch) continue;

      const nameWords = nameL.split(/[\s\/(),₹-]+/).filter(Boolean);
      const kwTokens = kwL.split(/[,\s]+/).filter(Boolean);
      let score = 10;
      if (nameL === q) score += 150;
      else if (nameL.startsWith(q)) score += 100;
      else if (nameWords.includes(q)) score += 85;
      else if (nameL.includes(q)) score += 60;
      else if (kwTokens.some((k) => k === q)) score += 45;
      else if (kwTokens.some((k) => k.startsWith(q))) score += 25;
      else if (catL.includes(q)) score += 15;
      matches.push({ item, score });
    }

    if (tokens.length) {
      matches.sort((a, b) => b.score - a.score || (a.item.price - b.item.price) || a.item.name.localeCompare(b.item.name));
    }
    return matches.map((m) => m.item);
  }

  /* -------------------- CORE ACTIONS -------------------- */
  function ensureActiveTab(customerId) {
    if (!state.activeTabs[customerId]) {
      state.activeTabs[customerId] = {
        customerId,
        openedAt: new Date().toISOString(),
        items: [],
        waLog: [],
      };
    }
    return state.activeTabs[customerId];
  }

  function seatCustomer(customerId) {
    const cust = getCustomer(customerId);
    if (!cust) return;
    ensureActiveTab(customerId);
    state.activeCustomerId = customerId;
    saveState();
    render();
    showToast(`${cust.name} ka live bill chalu ho gaya!`, 'wp');
    if (ui.pendingItem) {
      const pending = ui.pendingItem;
      ui.pendingItem = null;
      addItemToActiveTab(pending.item, pending.qty || 1);
    }
  }

  function addItemToActiveTab(item, qtyToAdd = 1) {
    const qty = Math.max(1, Number(qtyToAdd) || 1);
    if (!state.activeCustomerId || !state.activeTabs[state.activeCustomerId] || !getCustomer(state.activeCustomerId)) {
      ui.pendingItem = { item, qty };
      openCustomerModal(null, true);
      showToast('Pehle customer add ya select karo — item uske bill me jud jayega!');
      return;
    }

    const cust = getCustomer(state.activeCustomerId);
    const tab = ensureActiveTab(cust.id);
    const key = item.id || `manual_${item.name.toLowerCase()}_${item.price}`;
    let line = tab.items.find((l) => l.key === key);
    const nowIso = new Date().toISOString();

    if (line) {
      line.qty += qty;
      line.lastAddedAt = nowIso;
    } else {
      line = {
        key,
        itemId: item.id || null,
        name: item.name,
        price: Number(item.price),
        qty,
        emoji: item.emoji || '📦',
        category: item.category || 'Other',
        addedAt: nowIso,
        lastAddedAt: nowIso,
      };
      tab.items.push(line);
    }

    const wpMsg = buildItemAddedMessage(cust, line, qty, tab);
    const wpUrl = buildWhatsAppUrl(cust.phone, wpMsg);

    tab.waLog = tab.waLog || [];
    tab.waLog.unshift({
      time: nowIso,
      summary: `+${qty} ${line.name} (${fmtMoney(qty * line.price)})`,
      url: wpUrl,
    });
    if (tab.waLog.length > 15) tab.waLog.length = 15;

    saveState();
    render();

    // Subtle pop feedback on the clicked item card
    if (item.id) {
      const card = document.querySelector(`.item-card[data-item-id="${CSS.escape(item.id)}"]`);
      if (card) {
        card.classList.remove('pop-anim');
        void card.offsetWidth;
        card.classList.add('pop-anim');
      }
    }

    if (state.settings.autoWp) {
      const res = openWhatsApp(cust.phone, wpMsg, true);
      if (res.blocked) {
        showToast(`+${qty} ${line.name} added! Popup block hua — yahan se WP bhejo:`, 'wp', wpUrl, wpMsg);
      } else {
        showToast(`+${qty} ${line.name} → ${cust.name} (WP opened!)`, 'wp', wpUrl, wpMsg);
      }
    } else {
      showToast(`+${qty} ${line.name} added to ${cust.name}`, 'normal', wpUrl, wpMsg);
    }
  }

  function changeLineQty(lineKey, delta) {
    const cust = getCustomer(state.activeCustomerId);
    const tab = state.activeTabs[state.activeCustomerId];
    if (!cust || !tab) return;

    const idx = tab.items.findIndex((l) => l.key === lineKey);
    if (idx === -1) return;
    const line = tab.items[idx];
    const nextQty = line.qty + delta;
    const snapshot = { ...line };

    if (nextQty <= 0) {
      tab.items.splice(idx, 1);
    } else {
      line.qty = nextQty;
      line.lastAddedAt = new Date().toISOString();
    }

    saveState();
    render();

    if (delta > 0) {
      const msg = buildItemAddedMessage(cust, snapshot, delta, tab);
      const url = buildWhatsAppUrl(cust.phone, msg);
      tab.waLog.unshift({
        time: new Date().toISOString(),
        summary: `+${delta} ${snapshot.name}`,
        url,
      });
      if (tab.waLog.length > 15) tab.waLog.length = 15;
      saveState();
      if (state.settings.autoWp) openWhatsApp(cust.phone, msg, true);
      showToast(`+${delta} ${snapshot.name}`, state.settings.autoWp ? 'wp' : 'normal', url, msg);
    } else {
      const msg = buildItemAddedMessage(cust, snapshot, delta, tab);
      const url = buildWhatsAppUrl(cust.phone, msg);
      showToast(`${snapshot.name} kam kiya`, 'normal', url, msg);
    }
  }

  function sendSingleLineWp(lineKey) {
    const cust = getCustomer(state.activeCustomerId);
    const tab = state.activeTabs[state.activeCustomerId];
    if (!cust || !tab) return;
    const line = tab.items.find((l) => l.key === lineKey);
    if (!line) return;
    const msg = buildItemAddedMessage(cust, line, line.qty, tab);
    openWhatsApp(cust.phone, msg);
    showToast(`WhatsApp khul raha hai → ${cust.name}`, 'wp');
  }

  function sendRunningBillWp() {
    const cust = getCustomer(state.activeCustomerId);
    const tab = state.activeTabs[state.activeCustomerId];
    if (!cust || !tab) return;
    const msg = buildRunningSummaryMessage(cust, tab);
    openWhatsApp(cust.phone, msg);
    showToast(`Running bill WP khul raha hai → ${cust.name}`, 'wp');
  }

  function removeActiveTab(customerId) {
    const cust = getCustomer(customerId);
    const tab = state.activeTabs[customerId];
    if (!tab) return;
    const { count, total } = getTabTotals(tab);
    const label = cust ? cust.name : 'Customer';
    const msg = count > 0
      ? `${label} ke bill me ${count} items (${fmtMoney(total)}) chal rahe hain. Bina save kiye tab band karein?`
      : `${label} ka khali tab band karein?`;

    showConfirm('Tab Band Karein?', msg, () => {
      delete state.activeTabs[customerId];
      if (state.activeCustomerId === customerId) {
        const remaining = Object.keys(state.activeTabs);
        state.activeCustomerId = remaining.length ? remaining[0] : null;
      }
      saveState();
      closeMobileBillDrawer();
      render();
      showToast(`${label} ka tab hata diya.`);
    });
  }

  /* -------------------- FINAL BILL MODAL -------------------- */
  function openFinalBillModal() {
    const cust = getCustomer(state.activeCustomerId);
    const tab = state.activeTabs[state.activeCustomerId];
    if (!cust || !tab) return;
    if (!tab.items.length) {
      showToast('Bill khali hai! Pehle kam se kam ek item add karo.', 'error');
      return;
    }

    ui.finalBillPayMode = 'Cash';
    $('finalBillDiscount').value = '0';
    $('finalBillNote').value = '';
    document.querySelectorAll('.pay-mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === 'Cash');
    });

    $('finalBillHeaderInfo').innerHTML = `
      <div>
        <strong>${esc(cust.name)}</strong>
        <div class="customer-card-phone">${esc(fmtPhoneDisplay(cust.phone))}</div>
      </div>
      <span class="badge badge-green">Bill #${String(state.nextBillNo).padStart(3, '0')}</span>
    `;

    updateFinalBillPreview();
    openModal('modalFinalBill');
  }

  function buildDraftBillObject() {
    const cust = getCustomer(state.activeCustomerId);
    const tab = state.activeTabs[state.activeCustomerId];
    if (!cust || !tab) return null;
    const { count, total: subtotal } = getTabTotals(tab);
    const rawDisc = Number($('finalBillDiscount').value) || 0;
    const discount = Math.max(0, Math.min(subtotal, rawDisc));
    const total = Math.max(0, subtotal - discount);

    return {
      id: uid('bill'),
      billNo: String(state.nextBillNo).padStart(3, '0'),
      customerId: cust.id,
      customerName: cust.name,
      customerPhone: cust.phone,
      items: tab.items.map((l) => ({
        name: l.name,
        price: l.price,
        qty: l.qty,
        emoji: l.emoji || '📦',
      })),
      itemCount: count,
      subtotal,
      discount,
      total,
      paymentMode: ui.finalBillPayMode,
      udharPaid: false,
      udharPaidMode: null,
      udharPaidAt: null,
      note: $('finalBillNote').value.trim(),
      createdAt: new Date().toISOString(),
    };
  }

  function updateFinalBillPreview() {
    const draft = buildDraftBillObject();
    if (!draft) return;
    $('finalTotalsBox').innerHTML = `
      <div class="ft-row"><span>Items</span><strong>${draft.itemCount}</strong></div>
      <div class="ft-row"><span>Subtotal</span><strong>${fmtMoney(draft.subtotal)}</strong></div>
      ${draft.discount > 0 ? `<div class="ft-row"><span>Discount</span><strong>-${fmtMoney(draft.discount)}</strong></div>` : ''}
      <div class="ft-row grand"><span>Grand Total</span><span>${fmtMoney(draft.total)}</span></div>
    `;
    $('finalBillPreview').textContent = buildFinalBillMessage(draft);
  }

  function submitFinalBill(sendWp = true) {
    const draft = buildDraftBillObject();
    if (!draft) return;

    state.bills.unshift(draft);
    state.nextBillNo += 1;
    delete state.activeTabs[draft.customerId];
    const remaining = Object.keys(state.activeTabs);
    state.activeCustomerId = remaining.length ? remaining[0] : null;
    saveState();

    closeModal('modalFinalBill');
    closeMobileBillDrawer();
    render();

    const msg = buildFinalBillMessage(draft);
    const url = buildWhatsAppUrl(draft.customerPhone, msg);

    if (sendWp) {
      const res = openWhatsApp(draft.customerPhone, msg, true);
      showToast(
        res.blocked
          ? `Bill #${draft.billNo} saved! WhatsApp bhejne ke liye tap karo:`
          : `Final Bill #${draft.billNo} saved & WhatsApp opened!`,
        'wp',
        url,
        msg
      );
    } else {
      showToast(`Final Bill #${draft.billNo} (${fmtMoney(draft.total)}) save ho gaya!`, 'normal', url, msg);
    }
  }

  function markUdharPaid(billId, mode = 'Cash') {
    const bill = state.bills.find((b) => b.id === billId);
    if (!bill) return;
    bill.udharPaid = true;
    bill.udharPaidMode = mode;
    bill.udharPaidAt = new Date().toISOString();
    saveState();
    render();

    const msg = buildFinalBillMessage(bill);
    const url = buildWhatsAppUrl(bill.customerPhone, msg);
    showToast(`Bill #${bill.billNo} Udhar Paid (${mode}) mark ho gaya!`, 'wp', url, msg);
  }

  /* -------------------- CUSTOMER MODAL -------------------- */
  function openCustomerModal(editId = null, seatMode = true) {
    $('custError').classList.add('hidden');
    $('custId').value = editId || '';
    $('custSeatNow').checked = seatMode;

    if (editId) {
      const c = getCustomer(editId);
      if (!c) return;
      $('modalCustomerTitle').textContent = 'Customer Edit Karo';
      $('btnSaveCustomer').textContent = 'Update Customer';
      $('custName').value = c.name;
      $('custPhone').value = c.phone;
      $('custNote').value = c.note || '';
      $('custSeatNowWrap').classList.add('hidden');
      $('custSuggestionsWrap').classList.add('hidden');
    } else {
      $('modalCustomerTitle').textContent = seatMode ? 'Customer Bithao / Add Karo' : 'Naya Customer Add Karo';
      $('btnSaveCustomer').textContent = seatMode ? 'Save & Start Bill' : 'Save Customer';
      $('custName').value = '';
      $('custPhone').value = '';
      $('custNote').value = '';
      $('custSeatNowWrap').classList.toggle('hidden', !seatMode);

      // Show saved unseated customers for 1-tap seating
      const unseated = state.customers.filter((c) => !state.activeTabs[c.id]);
      if (seatMode && unseated.length) {
        $('custSuggestionsWrap').classList.remove('hidden');
        $('custSuggestions').innerHTML = unseated
          .slice(0, 12)
          .map((c) => `<button type="button" class="quick-cust-btn" data-quick-seat="${esc(c.id)}">${esc(c.name)} • ${esc(c.phone.slice(-4))}</button>`)
          .join('');
      } else {
        $('custSuggestionsWrap').classList.add('hidden');
      }
    }

    openModal('modalCustomer');
    setTimeout(() => $('custName').focus(), 60);
  }

  function handleSaveCustomer(e) {
    e.preventDefault();
    const editId = $('custId').value;
    const name = $('custName').value.trim();
    const phone = normalizePhone($('custPhone').value);
    const note = $('custNote').value.trim();
    const seatNow = $('custSeatNow').checked;
    const errEl = $('custError');

    if (!name) {
      errEl.textContent = 'Customer ka naam likhna zaroori hai.';
      errEl.classList.remove('hidden');
      $('custName').focus();
      return;
    }
    if (phone.length !== 10) {
      errEl.textContent = 'Sahi 10-digit WhatsApp mobile number daalo (e.g. 9876543210).';
      errEl.classList.remove('hidden');
      $('custPhone').focus();
      return;
    }

    if (editId) {
      const c = getCustomer(editId);
      if (c) {
        c.name = name;
        c.phone = phone;
        c.note = note;
      }
      saveState();
      closeModal('modalCustomer');
      render();
      showToast(`${name} ki details update ho gayi.`);
      return;
    }

    // Check if phone already exists
    let existing = state.customers.find((c) => c.phone === phone);
    if (existing) {
      existing.name = name || existing.name;
      existing.note = note || existing.note;
      saveState();
      closeModal('modalCustomer');
      if (seatNow) {
        seatCustomer(existing.id);
      } else {
        render();
        showToast('Ye number pehle se save tha — details update kar di!');
      }
      return;
    }

    const newCust = {
      id: uid('cust'),
      name,
      phone,
      note,
      createdAt: new Date().toISOString(),
    };
    state.customers.unshift(newCust);
    saveState();

    const pending = ui.pendingItem;
    ui.pendingItem = null;
    closeModal('modalCustomer');

    if (seatNow) {
      ensureActiveTab(newCust.id);
      state.activeCustomerId = newCust.id;
      saveState();
      render();
      showToast(`${name} add ho gaya aur bill chalu!`, 'wp');
      if (pending) addItemToActiveTab(pending.item, pending.qty);
    } else {
      render();
      showToast(`${name} customer list me save ho gaya.`);
    }
  }

  /* -------------------- ITEM MODAL -------------------- */
  function openItemModal(editId = null) {
    $('itemError').classList.add('hidden');
    $('itemId').value = editId || '';

    if (editId) {
      const item = state.items.find((i) => i.id === editId);
      if (!item) return;
      $('modalItemTitle').textContent = 'Item Edit Karo';
      $('itemName').value = item.name;
      $('itemPrice').value = item.price;
      $('itemCategory').value = item.category || 'Other';
      $('itemKeywords').value = item.keywords || '';
      $('itemEmoji').value = item.emoji || '📦';
    } else {
      $('modalItemTitle').textContent = 'Naya Item Add Karo';
      $('itemName').value = '';
      $('itemPrice').value = '';
      $('itemCategory').value = CATEGORIES[0];
      $('itemKeywords').value = '';
      $('itemEmoji').value = '🌿';
    }

    openModal('modalItem');
    setTimeout(() => $('itemName').focus(), 60);
  }

  function handleSaveItem(e) {
    e.preventDefault();
    const editId = $('itemId').value;
    const name = $('itemName').value.trim();
    const price = Number($('itemPrice').value);
    const category = $('itemCategory').value || 'Other';
    const keywords = $('itemKeywords').value.trim();
    const emoji = $('itemEmoji').value.trim() || '📦';
    const errEl = $('itemError');

    if (!name) {
      errEl.textContent = 'Item ka naam likhna zaroori hai.';
      errEl.classList.remove('hidden');
      return;
    }
    if (!price || price <= 0) {
      errEl.textContent = 'Sahi rate (₹) daalo.';
      errEl.classList.remove('hidden');
      return;
    }

    if (editId) {
      const item = state.items.find((i) => i.id === editId);
      if (item) {
        item.name = name;
        item.price = price;
        item.category = category;
        item.keywords = keywords;
        item.emoji = emoji;
      }
      showToast(`${name} update ho gaya!`);
    } else {
      state.items.unshift({
        id: uid('itm'),
        name,
        price,
        category,
        keywords: keywords || name.toLowerCase(),
        emoji,
      });
      showToast(`${name} (${fmtMoney(price)}) menu me add ho gaya!`);
    }

    saveState();
    closeModal('modalItem');
    render();
  }

  /* -------------------- CUSTOM MANUAL ITEM -------------------- */
  function toggleCustomItemPanel(forceShow = null) {
    const panel = $('customItemPanel');
    const show = forceShow !== null ? forceShow : panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !show);
    if (show) {
      const q = $('itemSearchInput').value.trim();
      if (q && !$('customItemName').value.trim()) {
        $('customItemName').value = q;
      }
      setTimeout(() => ($('customItemName').value ? $('customItemPrice') : $('customItemName')).focus(), 40);
    }
  }

  function handleAddCustomItem() {
    const name = $('customItemName').value.trim();
    const price = Number($('customItemPrice').value);
    const qty = Math.max(1, parseInt($('customItemQty').value, 10) || 1);
    const category = $('customItemCategory').value || 'Other';
    const saveToCat = $('customSaveToCatalog').checked;

    if (!name) {
      showToast('Manual item ka naam likho!', 'error');
      $('customItemName').focus();
      return;
    }
    if (!price || price <= 0) {
      showToast('Item ka sahi rate (₹) daalo!', 'error');
      $('customItemPrice').focus();
      return;
    }

    let itemObj = {
      id: null,
      name,
      price,
      category,
      emoji: '📦',
      keywords: name.toLowerCase(),
    };

    if (saveToCat) {
      const newItem = {
        id: uid('itm'),
        name,
        price,
        category,
        keywords: name.toLowerCase(),
        emoji: category === 'Paan' ? '🍃' : category === 'Chai / Drink' ? '☕' : category === 'Chips' ? '🥔' : category === 'Cookies' ? '🍪' : category === 'Gutka / Masala' ? '🌿' : category === 'Cigarette' ? '🚬' : '📦',
      };
      state.items.unshift(newItem);
      itemObj = newItem;
      saveState();
    }

    $('customItemName').value = '';
    $('customItemPrice').value = '';
    $('customItemQty').value = '1';
    toggleCustomItemPanel(false);
    addItemToActiveTab(itemObj, qty);
  }

  /* -------------------- RENDERING -------------------- */
  function render() {
    renderHeader();
    if (ui.view === 'counter') renderCounter();
    else if (ui.view === 'items') renderItemsView();
    else if (ui.view === 'customers') renderCustomersView();
    else if (ui.view === 'history') renderHistoryView();
  }

  function renderHeader() {
    $('headerShopName').textContent = state.settings.shopName || 'Apni Paan Shop';
    const activeIds = Object.keys(state.activeTabs).filter((id) => getCustomer(id));
    $('headerActiveCount').textContent = activeIds.length;
    $('autoWpToggle').checked = !!state.settings.autoWp;

    const todayTotal = state.bills
      .filter((b) => isToday(b.createdAt))
      .reduce((acc, b) => acc + (Number(b.total) || 0), 0);
    $('headerTodaySale').textContent = fmtMoney(todayTotal);
  }

  function renderCounter() {
    renderSeatedStrip();
    renderCategoryChips();
    renderItemGrid();
    renderActiveBillPanel();
  }

  function renderSeatedStrip() {
    const strip = $('seatedStrip');
    const seatedIds = Object.keys(state.activeTabs).filter((id) => getCustomer(id));
    $('seatedCountBadge').textContent = seatedIds.length;

    if (!seatedIds.length) {
      strip.innerHTML = `
        <div class="seated-empty">
          <span>Abhi koi customer nahi baitha hai. Pehle customer ka naam aur WhatsApp number add karo.</span>
          <button type="button" class="btn btn-outline btn-sm" id="btnEmptySeatCustomer">+ Customer Bithao</button>
        </div>
      `;
      const btn = $('btnEmptySeatCustomer');
      if (btn) btn.addEventListener('click', () => openCustomerModal(null, true));
      return;
    }

    if (!state.activeCustomerId || !state.activeTabs[state.activeCustomerId]) {
      state.activeCustomerId = seatedIds[0];
    }

    strip.innerHTML = seatedIds.map((id) => {
      const cust = getCustomer(id);
      const tab = state.activeTabs[id];
      const { count, total } = getTabTotals(tab);
      const active = id === state.activeCustomerId ? 'active' : '';
      return `
        <button type="button" class="cust-pill ${active}" data-select-cust="${esc(id)}">
          <div class="cust-pill-top">
            <span class="cust-pill-name">${esc(cust.name)}</span>
            <span class="cust-pill-total">${fmtMoney(total)}</span>
          </div>
          <span class="cust-pill-meta">${count} item${count === 1 ? '' : 's'} • ${esc(fmtDurationSince(tab.openedAt))}</span>
        </button>
      `;
    }).join('');
  }

  function renderCategoryChips() {
    const el = $('categoryChips');
    const cats = ['All', ...CATEGORIES];
    el.innerHTML = cats.map((cat) => {
      const label = cat === 'All' ? 'Sab Items' : cat;
      const active = ui.selectedCategory === cat ? 'active' : '';
      return `<button type="button" class="chip ${active}" data-cat="${esc(cat)}">${esc(label)}</button>`;
    }).join('');
  }

  function renderItemGrid() {
    const grid = $('itemGrid');
    const empty = $('itemEmptyState');
    const hint = $('searchResultHint');
    const quickBtn = $('btnQuickAddFromSearch');
    const q = ui.searchQuery.trim();
    const matches = getFilteredCatalogItems(q, ui.selectedCategory);
    const activeTab = state.activeTabs[state.activeCustomerId];

    $('clearSearchBtn').classList.toggle('hidden', !q);

    if (q) {
      if (matches.length) {
        hint.innerHTML = `<strong>${matches.length}</strong> match — Enter dabao → <strong>${esc(matches[0].name)} (${fmtMoney(matches[0].price)})</strong> add hoga`;
        quickBtn.classList.add('hidden');
      } else {
        hint.innerHTML = `"${esc(q)}" menu me nahi mila`;
        quickBtn.textContent = `+ "${q}" manual add karo`;
        quickBtn.classList.remove('hidden');
      }
    } else {
      hint.textContent = `Total ${matches.length} items — keyword likho ya seedha tap karke add karo`;
      quickBtn.classList.add('hidden');
    }

    if (!matches.length) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }

    empty.classList.add('hidden');
    grid.innerHTML = matches.map((item, idx) => {
      const line = activeTab ? activeTab.items.find((l) => l.itemId === item.id) : null;
      const qty = line ? line.qty : 0;
      const cls = ['item-card'];
      if (qty > 0) cls.push('in-tab');
      if (q && idx === 0) cls.push('top-match');
      return `
        <button type="button" class="${cls.join(' ')}" data-item-id="${esc(item.id)}">
          <div class="item-card-top">
            <span class="item-emoji" aria-hidden="true">${esc(item.emoji || '📦')}</span>
            ${qty > 0 ? `<span class="item-qty-badge">${qty}</span>` : ''}
          </div>
          <div>
            <div class="item-name">${esc(item.name)}</div>
            ${item.keywords ? `<div class="item-kw">${esc(item.keywords)}</div>` : ''}
          </div>
          <div class="item-card-bottom">
            <span class="item-price">${fmtMoney(item.price)}</span>
            <span class="item-add-dot" aria-hidden="true">+</span>
          </div>
        </button>
      `;
    }).join('');
  }

  function renderActiveBillPanel() {
    const panel = $('activeTabPanel');
    const mobileBar = $('mobileBillBar');
    const cust = getCustomer(state.activeCustomerId);
    const tab = cust ? state.activeTabs[cust.id] : null;

    if (!cust || !tab) {
      mobileBar.classList.add('hidden');
      panel.innerHTML = `
        <div class="bill-placeholder">
          <div class="empty-emoji">🧾</div>
          <h3>Koi Customer Selected Nahi</h3>
          <p>Jab customer aake baithe, uska naam aur WhatsApp number add karo. Fir jo-jo lega, add karte jao!</p>
          <button type="button" class="btn btn-primary" id="btnPlaceholderAddCust">+ Naya Customer Bithao</button>
        </div>
      `;
      const b = $('btnPlaceholderAddCust');
      if (b) b.addEventListener('click', () => openCustomerModal(null, true));
      return;
    }

    const { count, total } = getTabTotals(tab);
    const { udharBalance } = getCustomerStats(cust.id);

    // Update mobile floating bar
    mobileBar.classList.toggle('hidden', ui.view !== 'counter');
    $('mobileBillName').textContent = cust.name;
    $('mobileBillCount').textContent = count;
    $('mobileBillTotal').textContent = fmtMoney(total);

    const rowsHtml = tab.items.length
      ? tab.items.map((line) => `
          <div class="bill-row">
            <div class="bill-row-info">
              <div class="bill-row-name">${esc(line.emoji || '')} ${esc(line.name)}</div>
              <div class="bill-row-sub">${fmtMoney(line.price)} each • last ${esc(fmtTime(line.lastAddedAt || line.addedAt))}</div>
            </div>
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-qty-key="${esc(line.key)}" data-qty-delta="-1" aria-label="Kam karo">−</button>
              <span class="qty-val">${line.qty}</span>
              <button type="button" class="qty-btn" data-qty-key="${esc(line.key)}" data-qty-delta="1" aria-label="Badhao">+</button>
            </div>
            <div class="bill-row-total">${fmtMoney(line.qty * line.price)}</div>
            <button type="button" class="bill-row-wp" data-wp-line="${esc(line.key)}" title="Is item ka WhatsApp message bhejo" aria-label="Send item on WhatsApp">📲</button>
          </div>
        `).join('')
      : `<div class="bill-items-empty"><span>☕</span>Left side se item search karo ya tap karke add karo!</div>`;

    const waLog = tab.waLog || [];
    const waLogHtml = waLog.length ? `
      <details class="wa-log-details">
        <summary>WhatsApp Log (${waLog.length})</summary>
        <div class="wa-log-list">
          ${waLog.map((entry) => `
            <div class="wa-log-item">
              <span>${esc(fmtTime(entry.time))} • ${esc(entry.summary)}</span>
              <a href="${esc(entry.url)}" target="${state.settings.sameTab ? 'paan_shop_wp' : '_blank'}" rel="noopener noreferrer">Send ↗</a>
            </div>
          `).join('')}
        </div>
      </details>
    ` : '';

    panel.innerHTML = `
      <div class="bill-header">
        <div class="bill-header-top">
          <div>
            <div class="bill-cust-name">${esc(cust.name)}</div>
            <div class="bill-cust-phone">${esc(fmtPhoneDisplay(cust.phone))}${cust.note ? ` • ${esc(cust.note)}` : ''}</div>
          </div>
          <div class="bill-header-actions">
            <button type="button" class="bill-icon-btn" data-edit-active-cust="${esc(cust.id)}" title="Customer Edit">✏️</button>
            <button type="button" class="bill-icon-btn" data-close-active-tab="${esc(cust.id)}" title="Tab Hatao">🗑️</button>
            <button type="button" class="bill-icon-btn bill-close-drawer" id="btnCloseDrawer" title="Close">✕</button>
          </div>
        </div>
        <div class="bill-meta-strip">
          <span>🪑 Baithe hain ${esc(fmtDurationSince(tab.openedAt))}</span>
          ${udharBalance > 0 ? `<span class="badge badge-amber">Purana Udhar: ${fmtMoney(udharBalance)}</span>` : `<span>${count} item${count === 1 ? '' : 's'}</span>`}
        </div>
      </div>

      <div class="bill-items-wrap">${rowsHtml}</div>
      ${waLogHtml}

      <div class="bill-footer">
        <div class="bill-total-row">
          <span class="bill-total-label">Running Total (${count} items)</span>
          <span class="bill-total-amount">${fmtMoney(total)}</span>
        </div>
        <div class="bill-footer-btns">
          <button type="button" class="btn btn-whatsapp btn-lg btn-block" id="btnOpenFinalBill" ${tab.items.length ? '' : 'disabled style="opacity:0.55;cursor:not-allowed;"'}>
            ✅ Final Bill &amp; Send WhatsApp
          </button>
          <div class="bill-secondary-btns">
            <button type="button" class="btn btn-outline btn-sm" id="btnSendRunningWp">📲 Running Bill WP Bhejo</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btnCopyRunning">Copy</button>
          </div>
        </div>
      </div>
    `;

    const closeBtn = $('btnCloseDrawer');
    if (closeBtn) closeBtn.addEventListener('click', closeMobileBillDrawer);
    const finalBtn = $('btnOpenFinalBill');
    if (finalBtn && tab.items.length) finalBtn.addEventListener('click', openFinalBillModal);
    $('btnSendRunningWp').addEventListener('click', sendRunningBillWp);
    $('btnCopyRunning').addEventListener('click', () => copyText(buildRunningSummaryMessage(cust, tab), 'Running bill copy ho gaya!'));
  }

  /* -------------------- ITEMS VIEW -------------------- */
  function renderItemsView() {
    const q = $('catalogSearchInput').value.trim();
    const cat = $('catalogCategoryFilter').value || 'All';
    const items = getFilteredCatalogItems(q, cat);
    $('catalogCountBadge').textContent = `${items.length} items`;

    const list = $('catalogList');
    if (!items.length) {
      list.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <div class="empty-emoji">📦</div>
          <h3>Koi item nahi mila</h3>
          <p>Naya item add karne ke liye upar "+ Naya Item Add Karo" dabao.</p>
        </div>`;
      return;
    }

    list.innerHTML = items.map((item) => `
      <div class="catalog-card">
        <div class="catalog-card-top">
          <div class="catalog-emoji">${esc(item.emoji || '📦')}</div>
          <div class="catalog-meta">
            <div class="catalog-name">${esc(item.name)}</div>
            <span class="badge badge-soft">${esc(item.category || 'Other')}</span>
          </div>
          <div class="catalog-price">${fmtMoney(item.price)}</div>
        </div>
        <div class="catalog-keywords" title="${esc(item.keywords || '')}">
          <strong>Keywords:</strong> ${esc(item.keywords || '—')}
        </div>
        <div class="catalog-actions">
          <button type="button" class="btn btn-outline btn-sm" data-edit-item="${esc(item.id)}">✏️ Edit</button>
          <button type="button" class="btn btn-danger-ghost btn-sm" data-del-item="${esc(item.id)}">🗑️ Delete</button>
        </div>
      </div>
    `).join('');
  }

  /* -------------------- CUSTOMERS VIEW -------------------- */
  function renderCustomersView() {
    const q = $('customerSearchInput').value.trim().toLowerCase();
    const filter = $('customerFilter').value || 'all';

    let totalUdhar = 0;
    let udharCustCount = 0;
    for (const c of state.customers) {
      const s = getCustomerStats(c.id);
      if (s.udharBalance > 0) {
        totalUdhar += s.udharBalance;
        udharCustCount++;
      }
    }
    const seatedCount = Object.keys(state.activeTabs).filter((id) => getCustomer(id)).length;

    $('customerStatsRow').innerHTML = `
      <div class="stat-card">
        <div class="stat-card-label">Total Customers</div>
        <div class="stat-card-value green">${state.customers.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">Abhi Baithe Hue</div>
        <div class="stat-card-value wp">${seatedCount}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">Total Udhar Baaki</div>
        <div class="stat-card-value ${totalUdhar > 0 ? 'red' : ''}">${fmtMoney(totalUdhar)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">Udhar Customers</div>
        <div class="stat-card-value amber">${udharCustCount}</div>
      </div>
    `;

    const filtered = state.customers.filter((c) => {
      const isSeated = !!state.activeTabs[c.id];
      const stats = getCustomerStats(c.id);
      if (filter === 'seated' && !isSeated) return false;
      if (filter === 'udhar' && stats.udharBalance <= 0) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.phone.includes(q) || (c.note || '').toLowerCase().includes(q);
    });

    const list = $('customerList');
    if (!filtered.length) {
      list.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <div class="empty-emoji">👥</div>
          <h3>Koi customer nahi mila</h3>
          <p>Naya customer aur unka WhatsApp number add karne ke liye "+ Naya Customer Add Karo" dabao.</p>
        </div>`;
      return;
    }

    list.innerHTML = filtered.map((c) => {
      const isSeated = !!state.activeTabs[c.id];
      const tab = isSeated ? state.activeTabs[c.id] : null;
      const tabTotal = tab ? getTabTotals(tab).total : 0;
      const stats = getCustomerStats(c.id);
      return `
        <div class="customer-card ${isSeated ? 'is-seated' : ''}">
          <div class="customer-card-top">
            <div>
              <div class="customer-card-name">${esc(c.name)}</div>
              <div class="customer-card-phone">${esc(fmtPhoneDisplay(c.phone))}</div>
              ${c.note ? `<div class="customer-card-note">${esc(c.note)}</div>` : ''}
            </div>
            ${isSeated ? `<span class="badge badge-wp">● Baitha hai (${fmtMoney(tabTotal)})</span>` : ''}
          </div>
          <div class="customer-stats-row">
            <span class="badge badge-soft">${stats.visits} Bills</span>
            <span class="badge badge-green">Total: ${fmtMoney(stats.totalSpent)}</span>
            ${stats.udharBalance > 0 ? `<span class="badge badge-red">Udhar: ${fmtMoney(stats.udharBalance)}</span>` : ''}
          </div>
          <div class="customer-actions">
            <button type="button" class="btn btn-primary btn-sm" data-seat-and-go="${esc(c.id)}">
              ${isSeated ? '🧾 Bill Kholo' : '🪑 Bill Chalu Karo'}
            </button>
            <a class="btn btn-outline btn-sm" href="${esc(buildWhatsAppUrl(c.phone, `Namaste ${c.name} ji! — ${state.settings.shopName}`))}" target="${state.settings.sameTab ? 'paan_shop_wp' : '_blank'}" rel="noopener noreferrer" style="text-decoration:none;">
              📲 WP
            </a>
            <button type="button" class="btn btn-ghost btn-sm" data-edit-cust="${esc(c.id)}">✏️</button>
            <button type="button" class="btn btn-ghost btn-sm" data-del-cust="${esc(c.id)}" title="Delete">🗑️</button>
          </div>
        </div>
      `;
    }).join('');
  }

  /* -------------------- HISTORY VIEW -------------------- */
  function renderHistoryView() {
    const dateFilter = $('historyDateFilter').value || 'today';
    const statusFilter = $('historyStatusFilter').value || 'all';
    const q = $('historySearchInput').value.trim().toLowerCase();

    const dateBills = state.bills.filter((b) => {
      if (dateFilter === 'today') return isToday(b.createdAt);
      if (dateFilter === 'week') return isWithinDays(b.createdAt, 7);
      return true;
    });

    let totalSale = 0;
    let cashTotal = 0;
    let upiTotal = 0;
    let udharPending = 0;
    for (const b of dateBills) {
      totalSale += b.total;
      if (b.paymentMode === 'Cash') cashTotal += b.total;
      else if (b.paymentMode === 'UPI') upiTotal += b.total;
      else if (b.paymentMode === 'Udhar') {
        if (b.udharPaid) {
          if (b.udharPaidMode === 'UPI') upiTotal += b.total;
          else cashTotal += b.total;
        } else {
          udharPending += b.total;
        }
      }
    }

    $('historyStatsRow').innerHTML = `
      <div class="stat-card">
        <div class="stat-card-label">Total Sale (${dateBills.length} Bills)</div>
        <div class="stat-card-value green">${fmtMoney(totalSale)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">💵 Cash Mila</div>
        <div class="stat-card-value">${fmtMoney(cashTotal)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">📱 UPI Mila</div>
        <div class="stat-card-value wp">${fmtMoney(upiTotal)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-label">📒 Udhar Baaki</div>
        <div class="stat-card-value ${udharPending > 0 ? 'red' : ''}">${fmtMoney(udharPending)}</div>
      </div>
    `;

    const filtered = dateBills.filter((b) => {
      if (statusFilter === 'Cash' && b.paymentMode !== 'Cash') return false;
      if (statusFilter === 'UPI' && b.paymentMode !== 'UPI') return false;
      if (statusFilter === 'Udhar' && !(b.paymentMode === 'Udhar' && !b.udharPaid)) return false;
      if (!q) return true;
      return b.customerName.toLowerCase().includes(q) ||
        b.customerPhone.includes(q) ||
        String(b.billNo).toLowerCase().includes(q);
    });

    const list = $('historyList');
    if (!filtered.length) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-emoji">📊</div>
          <h3>Is filter me koi bill nahi hai</h3>
          <p>Counter se kisi customer ka Final Bill submit karoge to wo yahan dikh jayega.</p>
        </div>`;
      return;
    }

    list.innerHTML = filtered.map((b) => {
      let badge = '';
      if (b.paymentMode === 'Cash') badge = '<span class="badge badge-green">💵 Cash</span>';
      else if (b.paymentMode === 'UPI') badge = '<span class="badge badge-wp">📱 UPI</span>';
      else if (b.udharPaid) badge = `<span class="badge badge-green">✅ Udhar Clear (${esc(b.udharPaidMode || 'Cash')})</span>`;
      else badge = '<span class="badge badge-red">⏳ Udhar Baaki</span>';

      const itemsSummary = b.items
        .map((i) => `<span>${esc(i.qty)}× ${esc(i.name)} (${fmtMoney(i.qty * i.price)})</span>`)
        .join('');

      return `
        <div class="bill-history-card">
          <div class="bh-top">
            <div>
              <div class="bh-title">
                <strong>#${esc(b.billNo)} • ${esc(b.customerName)}</strong>
                ${badge}
              </div>
              <div class="bh-sub">${esc(fmtPhoneDisplay(b.customerPhone))} • ${esc(fmtDateTime(b.createdAt))}${b.note ? ` • Note: ${esc(b.note)}` : ''}</div>
            </div>
            <div class="bh-amount">${fmtMoney(b.total)}</div>
          </div>
          <div class="bh-items">${itemsSummary}${b.discount > 0 ? `<span style="color:var(--danger);">Discount: −${fmtMoney(b.discount)}</span>` : ''}</div>
          <div class="bh-actions">
            ${b.paymentMode === 'Udhar' && !b.udharPaid ? `
              <button type="button" class="btn btn-outline btn-sm" data-paid-bill="${esc(b.id)}" data-paid-mode="Cash">✅ Paid (Cash)</button>
              <button type="button" class="btn btn-outline btn-sm" data-paid-bill="${esc(b.id)}" data-paid-mode="UPI">✅ Paid (UPI)</button>
            ` : ''}
            <button type="button" class="btn btn-whatsapp btn-sm" data-resend-bill="${esc(b.id)}">📲 WP Bhejo</button>
            <button type="button" class="btn btn-ghost btn-sm" data-copy-bill="${esc(b.id)}">Copy</button>
            <button type="button" class="btn btn-ghost btn-sm" data-del-bill="${esc(b.id)}" title="Delete Bill">🗑️</button>
          </div>
        </div>
      `;
    }).join('');
  }

  /* -------------------- SETTINGS & BACKUP -------------------- */
  function openSettingsModal() {
    const s = state.settings;
    $('setShopName').value = s.shopName || '';
    $('setShopPhone').value = s.shopPhone || '';
    $('setShopAddress').value = s.shopAddress || '';
    $('setUpiId').value = s.upiId || '';
    $('setWpMode').value = s.wpMode || 'wame';
    $('setAutoWp').checked = !!s.autoWp;
    $('setSameTab').checked = s.sameTab !== false;
    $('setIncludeItemTime').checked = s.includeItemTime !== false;
    openModal('modalSettings');
  }

  function handleSaveSettings(e) {
    e.preventDefault();
    state.settings.shopName = $('setShopName').value.trim() || 'Apni Paan Shop';
    state.settings.shopPhone = $('setShopPhone').value.trim();
    state.settings.shopAddress = $('setShopAddress').value.trim();
    state.settings.upiId = $('setUpiId').value.trim();
    state.settings.wpMode = $('setWpMode').value;
    state.settings.autoWp = $('setAutoWp').checked;
    state.settings.sameTab = $('setSameTab').checked;
    state.settings.includeItemTime = $('setIncludeItemTime').checked;
    saveState();
    closeModal('modalSettings');
    render();
    showToast('Settings save ho gayi!', 'wp');
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `paan-shop-backup-${dateTag}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup JSON download ho gaya!');
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.items)) throw new Error('Invalid backup');
        const def = defaultState();
        state = {
          ...def,
          ...parsed,
          settings: { ...def.settings, ...(parsed.settings || {}) },
        };
        saveState();
        closeModal('modalSettings');
        render();
        showToast('Backup restore ho gaya!', 'wp');
      } catch {
        showToast('Ye valid backup file nahi hai.', 'error');
      }
    };
    reader.readAsText(file);
  }

  /* -------------------- EVENT WIRING -------------------- */
  function populateCategorySelects() {
    const catOptions = CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    $('itemCategory').innerHTML = catOptions;
    $('customItemCategory').innerHTML = catOptions;
    $('catalogCategoryFilter').innerHTML = `<option value="All">Sab Categories</option>${catOptions}`;

    $('emojiPicker').innerHTML = EMOJI_CHOICES
      .map((em) => `<button type="button" class="emoji-choice" data-pick-emoji="${em}">${em}</button>`)
      .join('');
  }

  function bindEvents() {
    // Navigation tabs (top + mobile bottom)
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Header actions
    $('shopNameBtn').addEventListener('click', openSettingsModal);
    $('openSettingsBtn').addEventListener('click', openSettingsModal);
    $('autoWpToggle').addEventListener('change', (e) => {
      state.settings.autoWp = e.target.checked;
      saveState();
      showToast(e.target.checked ? 'Auto WP ON: Item add pe WhatsApp open hoga!' : 'Auto WP OFF: Toast button se WP bhej sakte ho.');
    });

    // Seated strip + New Customer
    $('btnNewCustomerTop').addEventListener('click', () => openCustomerModal(null, true));
    $('seatedStrip').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-cust]');
      if (!btn) return;
      state.activeCustomerId = btn.dataset.selectCust;
      saveState();
      renderCounter();
    });

    // Search input & Enter-to-Add
    const searchEl = $('itemSearchInput');
    searchEl.addEventListener('input', () => {
      ui.searchQuery = searchEl.value;
      renderItemGrid();
    });
    searchEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const matches = getFilteredCatalogItems(ui.searchQuery, ui.selectedCategory);
        if (matches.length) {
          addItemToActiveTab(matches[0], 1);
          searchEl.select();
        } else if (ui.searchQuery.trim()) {
          toggleCustomItemPanel(true);
        }
      } else if (e.key === 'Escape') {
        searchEl.value = '';
        ui.searchQuery = '';
        renderItemGrid();
      }
    });
    $('clearSearchBtn').addEventListener('click', () => {
      searchEl.value = '';
      ui.searchQuery = '';
      renderItemGrid();
      searchEl.focus();
    });
    $('btnQuickAddFromSearch').addEventListener('click', () => toggleCustomItemPanel(true));

    // Custom Manual Item drawer
    $('btnToggleCustomItem').addEventListener('click', () => toggleCustomItemPanel());
    $('btnCancelCustomItem').addEventListener('click', () => toggleCustomItemPanel(false));
    $('btnEmptyCustomAdd').addEventListener('click', () => toggleCustomItemPanel(true));
    $('btnAddCustomItem').addEventListener('click', handleAddCustomItem);

    // Category chips
    $('categoryChips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-cat]');
      if (!chip) return;
      ui.selectedCategory = chip.dataset.cat;
      renderCategoryChips();
      renderItemGrid();
    });

    // Item grid click
    $('itemGrid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-item-id]');
      if (!card) return;
      const item = state.items.find((i) => i.id === card.dataset.itemId);
      if (item) addItemToActiveTab(item, 1);
    });

    // Active bill panel delegated clicks
    $('activeTabPanel').addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-qty-key]');
      if (qtyBtn) {
        changeLineQty(qtyBtn.dataset.qtyKey, parseInt(qtyBtn.dataset.qtyDelta, 10));
        return;
      }
      const wpBtn = e.target.closest('[data-wp-line]');
      if (wpBtn) {
        sendSingleLineWp(wpBtn.dataset.wpLine);
        return;
      }
      const editCustBtn = e.target.closest('[data-edit-active-cust]');
      if (editCustBtn) {
        openCustomerModal(editCustBtn.dataset.editActiveCust, false);
        return;
      }
      const closeTabBtn = e.target.closest('[data-close-active-tab]');
      if (closeTabBtn) {
        removeActiveTab(closeTabBtn.dataset.closeActiveTab);
      }
    });

    // Mobile drawer controls
    $('btnOpenMobileBill').addEventListener('click', openMobileBillDrawer);
    $('drawerBackdrop').addEventListener('click', closeMobileBillDrawer);

    // Items view
    $('btnOpenAddItem').addEventListener('click', () => openItemModal(null));
    $('catalogSearchInput').addEventListener('input', renderItemsView);
    $('catalogCategoryFilter').addEventListener('change', renderItemsView);
    $('catalogList').addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-item]');
      if (editBtn) return openItemModal(editBtn.dataset.editItem);
      const delBtn = e.target.closest('[data-del-item]');
      if (delBtn) {
        const item = state.items.find((i) => i.id === delBtn.dataset.delItem);
        if (!item) return;
        showConfirm('Item Delete Karein?', `"${item.name}" ko menu se hatana hai?`, () => {
          state.items = state.items.filter((i) => i.id !== item.id);
          saveState();
          render();
          showToast(`${item.name} delete ho gaya.`);
        });
      }
    });

    // Customers view
    $('btnOpenAddCustomer').addEventListener('click', () => openCustomerModal(null, false));
    $('customerSearchInput').addEventListener('input', renderCustomersView);
    $('customerFilter').addEventListener('change', renderCustomersView);
    $('customerList').addEventListener('click', (e) => {
      const seatBtn = e.target.closest('[data-seat-and-go]');
      if (seatBtn) {
        seatCustomer(seatBtn.dataset.seatAndGo);
        switchView('counter');
        return;
      }
      const editBtn = e.target.closest('[data-edit-cust]');
      if (editBtn) return openCustomerModal(editBtn.dataset.editCust, false);
      const delBtn = e.target.closest('[data-del-cust]');
      if (delBtn) {
        const cust = getCustomer(delBtn.dataset.delCust);
        if (!cust) return;
        showConfirm('Customer Delete Karein?', `${cust.name} ko list se hatayein? Purane bills Hisab me rahenge.`, () => {
          state.customers = state.customers.filter((c) => c.id !== cust.id);
          delete state.activeTabs[cust.id];
          if (state.activeCustomerId === cust.id) {
            const rem = Object.keys(state.activeTabs);
            state.activeCustomerId = rem.length ? rem[0] : null;
          }
          saveState();
          render();
          showToast(`${cust.name} hata diya gaya.`);
        });
      }
    });

    // History view
    $('historySearchInput').addEventListener('input', renderHistoryView);
    $('historyDateFilter').addEventListener('change', renderHistoryView);
    $('historyStatusFilter').addEventListener('change', renderHistoryView);
    $('btnShareDailySummary').addEventListener('click', () => {
      const todayBills = state.bills.filter((b) => isToday(b.createdAt));
      const total = todayBills.reduce((s, b) => s + b.total, 0);
      const cash = todayBills.filter((b) => b.paymentMode === 'Cash').reduce((s, b) => s + b.total, 0);
      const upi = todayBills.filter((b) => b.paymentMode === 'UPI').reduce((s, b) => s + b.total, 0);
      const udhar = todayBills.filter((b) => b.paymentMode === 'Udhar' && !b.udharPaid).reduce((s, b) => s + b.total, 0);
      const text = [
        `*${state.settings.shopName}* — Aaj ka Hisab`,
        `Date: ${new Date().toLocaleDateString('en-IN')}`,
        `Total Bills: ${todayBills.length}`,
        `Cash: ${fmtMoney(cash)}`,
        `UPI: ${fmtMoney(upi)}`,
        `Udhar Pending: ${fmtMoney(udhar)}`,
        `*Total Sale: ${fmtMoney(total)}*`,
      ].join('\n');
      copyText(text, 'Aaj ka Hisab copy ho gaya!');
    });
    $('historyList').addEventListener('click', (e) => {
      const paidBtn = e.target.closest('[data-paid-bill]');
      if (paidBtn) {
        markUdharPaid(paidBtn.dataset.paidBill, paidBtn.dataset.paidMode);
        return;
      }
      const resendBtn = e.target.closest('[data-resend-bill]');
      if (resendBtn) {
        const bill = state.bills.find((b) => b.id === resendBtn.dataset.resendBill);
        if (bill) openWhatsApp(bill.customerPhone, buildFinalBillMessage(bill));
        return;
      }
      const copyBtn = e.target.closest('[data-copy-bill]');
      if (copyBtn) {
        const bill = state.bills.find((b) => b.id === copyBtn.dataset.copyBill);
        if (bill) copyText(buildFinalBillMessage(bill), `Bill #${bill.billNo} copy ho gaya!`);
        return;
      }
      const delBtn = e.target.closest('[data-del-bill]');
      if (delBtn) {
        const bill = state.bills.find((b) => b.id === delBtn.dataset.delBill);
        if (!bill) return;
        showConfirm('Bill Delete Karein?', `Bill #${bill.billNo} (${bill.customerName} — ${fmtMoney(bill.total)}) delete karna hai?`, () => {
          state.bills = state.bills.filter((b) => b.id !== bill.id);
          saveState();
          render();
          showToast(`Bill #${bill.billNo} delete ho gaya.`);
        });
      }
    });

    // Customer modal form & quick seat
    $('formCustomer').addEventListener('submit', handleSaveCustomer);
    $('custSuggestions').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-seat]');
      if (!btn) return;
      closeModal('modalCustomer');
      seatCustomer(btn.dataset.quickSeat);
    });

    // Item modal form & emoji picker
    $('formItem').addEventListener('submit', handleSaveItem);
    $('emojiPicker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-emoji]');
      if (!btn) return;
      $('itemEmoji').value = btn.dataset.pickEmoji;
    });

    // Final bill modal controls
    $('payModeGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('.pay-mode-btn');
      if (!btn) return;
      ui.finalBillPayMode = btn.dataset.mode;
      document.querySelectorAll('.pay-mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
      updateFinalBillPreview();
    });
    $('finalBillDiscount').addEventListener('input', updateFinalBillPreview);
    $('finalBillNote').addEventListener('input', updateFinalBillPreview);
    $('btnCopyFinalPreview').addEventListener('click', () => {
      copyText($('finalBillPreview').textContent, 'Final bill message copy ho gaya!');
    });
    $('btnSaveBillOnly').addEventListener('click', () => submitFinalBill(false));
    $('btnConfirmFinalBill').addEventListener('click', () => submitFinalBill(true));

    // Settings modal
    $('formSettings').addEventListener('submit', handleSaveSettings);
    $('btnExportData').addEventListener('click', exportBackup);
    $('inputImportData').addEventListener('change', (e) => {
      importBackup(e.target.files[0]);
      e.target.value = '';
    });
    $('btnLoadSampleItems').addEventListener('click', () => {
      const existingNames = new Set(state.items.map((i) => i.name.toLowerCase()));
      let added = 0;
      STARTER_ITEMS.forEach((s) => {
        if (!existingNames.has(s.name.toLowerCase())) {
          state.items.push({ id: uid('itm'), ...s });
          added++;
        }
      });
      saveState();
      render();
      showToast(added ? `${added} starter items add ho gaye!` : 'Saare starter items pehle se maujood hain.');
    });
    $('btnResetApp').addEventListener('click', () => {
      showConfirm('Saara Data Reset Karein?', 'Saare customers, active tabs, bills aur custom items delete ho jayenge! Pehle backup download kar lo.', () => {
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        closeModal('modalSettings');
        render();
        showToast('App fresh reset ho gaya.');
      });
    });

    // Confirm modal
    $('btnConfirmCancel').addEventListener('click', () => {
      ui.confirmCallback = null;
      closeModal('modalConfirm');
    });
    $('btnConfirmOk').addEventListener('click', () => {
      const cb = ui.confirmCallback;
      ui.confirmCallback = null;
      closeModal('modalConfirm');
      if (cb) cb();
    });

    // Generic modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay:not(.hidden)').forEach((m) => closeModal(m.id));
      }
    });
  }

  /* -------------------- INIT -------------------- */
  function init() {
    populateCategorySelects();
    bindEvents();
    render();
    // Periodically refresh "baithe hain X min se" timers every 60s
    setInterval(() => {
      if (ui.view === 'counter' && Object.keys(state.activeTabs).length) {
        renderSeatedStrip();
        renderActiveBillPanel();
      }
    }, 60000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
