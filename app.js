(() => {
  'use strict';

  const CONFIG = window.MAP_CONFIG;
  const CATEGORIES = window.MAP_CATEGORIES;
  const STORAGE_KEY = 'nunmase_custom_pins_v1';
  const FAVORITES_KEY = 'nunmase_favorites_v1';

  // Korean Chosung extraction for 초성 검색 (e.g., ㅊㅎ -> 최후의 대장간)
  const CHOSUNG = [
    'ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ',
    'ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'
  ];

  function toChosung(str) {
    let out = '';
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code >= 0xAC00 && code <= 0xD7A3) {
        out += CHOSUNG[Math.floor((code - 0xAC00) / 588)];
      } else {
        out += str[i];
      }
    }
    return out;
  }

  function isChosungQuery(str) {
    return /^[ㄱ-ㅎ\s]+$/.test(str);
  }

  function normalizeText(str) {
    return (str || '').toLowerCase().replace(/\s+/g, '');
  }

  // ================= State =================
  const state = {
    locations: [...window.MAP_LOCATIONS],
    customPins: [],
    favorites: new Set(),
    selectedId: null,
    activeCategory: 'all',
    searchQuery: '',
    highlightedIndex: -1,
    pinDisplayMode: 'featured', // 'featured' | 'all' | 'selected'
    hdLabels: true,             // Crisp native screen-space vector labels
    toolMode: 'browse',         // 'browse' | 'add-pin'
    pendingPinCoords: null,

    // Transform state: screen = stage * scale + offset
    scale: 1,
    minScale: 0.45,
    maxScale: 8,
    tx: 0,
    ty: 0,
    animId: null
  };

  // Load saved custom pins & favorites
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) {
      state.customPins = saved;
      state.locations = [...window.MAP_LOCATIONS, ...saved];
    }
  } catch (e) {
    console.warn('Could not load custom pins:', e);
  }
  const ID_MIGRATION = {
    'reg-punhen': 'reg-punten', 'arara': 'matora', 'luck': 'reokeu', 'guryun': 'gurun',
    'ui-graju': 'mui-graju', 'balra-graju': 'balta-graju', 'heho-graju': 'heto-graju',
    'jenarin': 'kenarin', 'hareulsen': 'hageulsen', 'ruma': 'tuma', 'budu': 'bunu',
    'masidak': 'kasida', 'hanrak': 'kanrak', 'solbin': 'olen', 'kanali': 'kanalti',
    'aihon': 'aiton', 'dipam': 'dipap', 'jamiachi': 'jaiachi', 'dahodra': 'dahodni',
    'dandang': 'dantam', 'helsri': 'relsri', 'bamalnuri': 'baralnuri', 'prawa': 'pramoe',
    'jambasi': 'jambai', 'manona': 'mamona', 'ryuang': 'dyuang', 'gwiding': 'jwidim',
    'kalidon': 'kalido', 'aroi': 'naroi', 'kaboro': 'jaboro', 'esihen': 'pechiren',
    'seopbeo': 'seombeo', 'jiraljeo': 'kitaljeo', 'jima-graju': 'jika-graju',
    'somi-graju': 'sori-graju', 'jeulpi-graju': 'jupi-graju', 'parel': 'gwatel'
  };
  try {
    const savedFavs = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    if (Array.isArray(savedFavs)) {
      let migrated = false;
      const normalized = savedFavs.map((id) => {
        if (ID_MIGRATION[id]) {
          migrated = true;
          return ID_MIGRATION[id];
        }
        return id;
      });
      state.favorites = new Set(normalized);
      if (migrated) {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
      }
    }
  } catch (e) {
    console.warn('Could not load favorites:', e);
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
    } catch (e) {
      console.warn('Could not save favorites:', e);
    }
  }

  function isFavorite(id) {
    return state.favorites.has(id);
  }

  function updateInfoFavButton(id) {
    const fav = isFavorite(id);
    btnInfoFav.classList.toggle('is-fav', fav);
    btnInfoFav.textContent = fav ? '★ 즐겨찾기됨' : '☆ 즐겨찾기';
  }

  function toggleFavorite(id) {
    if (!id) return;
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
    } else {
      state.favorites.add(id);
    }
    saveFavorites();
    if (state.selectedId === id) {
      updateInfoFavButton(id);
    }
    renderCategories();
    renderResults();
    renderPins();
  }

  // ================= DOM Elements =================
  const viewport = document.getElementById('map-viewport');
  const stage = document.getElementById('map-stage');
  const overlaySvg = document.getElementById('screen-svg');
  const pinsLayer = document.getElementById('screen-pins-layer');
  const pulseLayer = document.getElementById('screen-pulse-layer');

  const sidebar = document.getElementById('sidebar');
  const btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
  const btnOpenSidebar = document.getElementById('btn-open-sidebar');
  const locationCountEl = document.getElementById('location-count');
  const searchInput = document.getElementById('search-input');
  const btnClearSearch = document.getElementById('btn-clear-search');
  const categoryChipsEl = document.getElementById('category-chips');
  const searchResultsEl = document.getElementById('search-results');

  const btnHdLabels = document.getElementById('btn-hd-labels');
  const btnPinMode = document.getElementById('btn-pin-mode');
  const pinModeLabel = document.getElementById('pin-mode-label');
  const btnAddPin = document.getElementById('btn-add-pin');

  const modeBanner = document.getElementById('mode-banner');
  const modeBannerText = document.getElementById('mode-banner-text');
  const btnModeExit = document.getElementById('btn-mode-exit');

  const infoCard = document.getElementById('info-card');
  const infoBadge = document.getElementById('info-badge');
  const infoName = document.getElementById('info-name');
  const infoMeta = document.getElementById('info-meta');
  const infoDesc = document.getElementById('info-desc');
  const btnCloseInfo = document.getElementById('btn-close-info');
  const btnInfoZoom = document.getElementById('btn-info-zoom');
  const btnInfoFav = document.getElementById('btn-info-fav');
  const btnInfoDelete = document.getElementById('btn-info-delete');

  const coordReadout = document.getElementById('coord-readout');
  const minimapWrap = document.getElementById('minimap-wrap');
  const minimapViewport = document.getElementById('minimap-viewport');
  const minimapPin = document.getElementById('minimap-pin');

  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnZoomReset = document.getElementById('btn-zoom-reset');

  const pinModal = document.getElementById('pin-modal');
  const pinModalCoords = document.getElementById('pin-modal-coords');
  const pinForm = document.getElementById('pin-form');
  const pinInputName = document.getElementById('pin-input-name');
  const pinInputCategory = document.getElementById('pin-input-category');
  const pinInputDesc = document.getElementById('pin-input-desc');
  const btnPinCancel = document.getElementById('btn-pin-cancel');

  // ================= Transform & Camera =================
  function mapToScreen(x, y) {
    return {
      sx: x * state.scale + state.tx,
      sy: y * state.scale + state.ty
    };
  }

  let lastZoomTier = null;
  function getZoomTier(scale) {
    return scale >= 1.55 ? 'high' : 'low';
  }

  function applyTransform() {
    const nativeRatio = (CONFIG.nativeWidth || 4096) / CONFIG.width;
    stage.style.transform = `translate3d(${state.tx}px, ${state.ty}px, 0) scale(${state.scale / nativeRatio})`;
    updateMinimap();
    updateCoordReadout();

    // Re-render pins if zoom crossed the HD city-label threshold
    const tier = getZoomTier(state.scale);
    if (tier !== lastZoomTier) {
      lastZoomTier = tier;
      renderPins();
    } else {
      updateScreenOverlayPositions();
    }
  }

  function updateScreenOverlayPositions() {
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const pad = 80;
    const pins = pinsLayer.children;
    for (let i = 0; i < pins.length; i++) {
      const el = pins[i];
      const mx = parseFloat(el.dataset.x);
      const my = parseFloat(el.dataset.y);
      const sx = mx * state.scale + state.tx;
      const sy = my * state.scale + state.ty;
      if (sx < -pad || sx > vw + pad || sy < -pad || sy > vh + pad) {
        el.style.display = 'none';
      } else {
        el.style.display = '';
        el.style.left = `${sx}px`;
        el.style.top = `${sy}px`;
      }
    }
    const pulse = pulseLayer.firstElementChild;
    if (pulse) {
      const mx = parseFloat(pulse.dataset.x);
      const my = parseFloat(pulse.dataset.y);
      pulse.style.left = `${mx * state.scale + state.tx}px`;
      pulse.style.top = `${my * state.scale + state.ty}px`;
    }
  }

  function clampScale(s) {
    return Math.max(state.minScale, Math.min(state.maxScale, s));
  }

  function fitToScreen(animate = false) {
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const padX = vw > 820 ? 360 : 24;
    const availW = Math.max(300, vw - (vw > 820 ? 340 : 0));
    const scaleX = (availW - 36) / CONFIG.width;
    const scaleY = (vh - 48) / CONFIG.height;
    const targetScale = clampScale(Math.min(scaleX, scaleY));
    const leftOffset = vw > 820 && !sidebar.classList.contains('collapsed') ? 336 : 0;
    const targetTx = leftOffset + (vw - leftOffset - CONFIG.width * targetScale) / 2;
    const targetTy = (vh - CONFIG.height * targetScale) / 2;

    if (animate) {
      animateCamera(targetScale, targetTx, targetTy);
    } else {
      state.scale = targetScale;
      state.tx = targetTx;
      state.ty = targetTy;
      applyTransform();
    }
  }

  function animateCamera(targetScale, targetTx, targetTy, duration = 420) {
    if (state.animId) cancelAnimationFrame(state.animId);
    const startScale = state.scale;
    const startTx = state.tx;
    const startTy = state.ty;
    const startTime = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const e = easeOutCubic(t);
      state.scale = startScale + (targetScale - startScale) * e;
      state.tx = startTx + (targetTx - startTx) * e;
      state.ty = startTy + (targetTy - startTy) * e;
      applyTransform();
      if (t < 1) {
        state.animId = requestAnimationFrame(step);
      } else {
        state.animId = null;
      }
    }
    state.animId = requestAnimationFrame(step);
  }

  function flyTo(x, y, targetScale = null) {
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const leftOffset = vw > 820 && !sidebar.classList.contains('collapsed') ? 336 : 0;
    const desiredScale = clampScale(targetScale !== null ? targetScale : Math.max(state.scale, 2.6));
    const centerX = leftOffset + (vw - leftOffset) / 2;
    const centerY = vh * 0.46;
    const targetTx = centerX - x * desiredScale;
    const targetTy = centerY - y * desiredScale;
    animateCamera(desiredScale, targetTx, targetTy, 460);
  }

  function zoomAt(clientX, clientY, factor) {
    if (state.animId) cancelAnimationFrame(state.animId);
    const rect = viewport.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const newScale = clampScale(state.scale * factor);
    const ratio = newScale / state.scale;
    state.tx = px - (px - state.tx) * ratio;
    state.ty = py - (py - state.ty) * ratio;
    state.scale = newScale;
    applyTransform();
  }

  function screenToMap(clientX, clientY) {
    const rect = viewport.getBoundingClientRect();
    const x = (clientX - rect.left - state.tx) / state.scale;
    const y = (clientY - rect.top - state.ty) / state.scale;
    return { x, y };
  }

  // ================= Minimap =================
  function updateMinimap() {
    const mw = minimapWrap.clientWidth;
    const mh = minimapWrap.clientHeight;
    if (!mw || !mh) return;
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;

    const mapLeft = -state.tx / state.scale;
    const mapTop = -state.ty / state.scale;
    const mapVisW = vw / state.scale;
    const mapVisH = vh / state.scale;

    const sx = mw / CONFIG.width;
    const sy = mh / CONFIG.height;

    const x = Math.max(0, mapLeft * sx);
    const y = Math.max(0, mapTop * sy);
    const w = Math.min(mw - x, mapVisW * sx - Math.max(0, -mapLeft * sx));
    const h = Math.min(mh - y, mapVisH * sy - Math.max(0, -mapTop * sy));

    minimapViewport.style.left = `${x}px`;
    minimapViewport.style.top = `${y}px`;
    minimapViewport.style.width = `${Math.max(8, w)}px`;
    minimapViewport.style.height = `${Math.max(8, h)}px`;
  }

  let lastHoverCoords = { x: 512, y: 371 };
  function updateCoordReadout() {
    const pct = Math.round(state.scale * 100);
    const x = Math.max(0, Math.min(CONFIG.width, Math.round(lastHoverCoords.x)));
    const y = Math.max(0, Math.min(CONFIG.height, Math.round(lastHoverCoords.y)));
    coordReadout.textContent = `X: ${x} · Y: ${y} · ${pct}%`;
  }

  // ================= Filtering & Search =================
  function getFilteredLocations() {
    const q = state.searchQuery.trim();
    const qNorm = normalizeText(q);
    const isCho = qNorm.length > 0 && isChosungQuery(qNorm);

    return state.locations.filter((loc) => {
      if (state.activeCategory === 'favorites') {
        if (!state.favorites.has(loc.id)) return false;
      } else if (state.activeCategory !== 'all' && loc.category !== state.activeCategory) {
        return false;
      }
      if (!qNorm) return true;

      const nameNorm = normalizeText(loc.name);
      if (nameNorm.includes(qNorm)) return true;

      if (isCho && toChosung(nameNorm).includes(qNorm)) return true;

      if (loc.aliases && loc.aliases.some((a) => {
        const an = normalizeText(a);
        return an.includes(qNorm) || (isCho && toChosung(an).includes(qNorm));
      })) {
        return true;
      }

      if (loc.region && normalizeText(loc.region).includes(qNorm)) return true;
      return false;
    }).sort((a, b) => {
      // Exact or prefix match first, then featured, then Korean alphabetical
      if (qNorm) {
        const aName = normalizeText(a.name);
        const bName = normalizeText(b.name);
        const aExact = aName === qNorm ? 2 : aName.startsWith(qNorm) ? 1 : 0;
        const bExact = bName === qNorm ? 2 : bName.startsWith(qNorm) ? 1 : 0;
        if (aExact !== bExact) return bExact - aExact;
      }
      if (Boolean(a.featured) !== Boolean(b.featured)) {
        return a.featured ? -1 : 1;
      }
      return a.name.localeCompare(b.name, 'ko');
    });
  }

  function highlightMatch(name, query) {
    const q = query.trim();
    if (!q) return escapeHtml(name);
    const idx = name.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return escapeHtml(name);
    return (
      escapeHtml(name.slice(0, idx)) +
      '<mark>' + escapeHtml(name.slice(idx, idx + q.length)) + '</mark>' +
      escapeHtml(name.slice(idx + q.length))
    );
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ================= Rendering =================
  function renderCategories() {
    categoryChipsEl.innerHTML = '';
    const entries = Object.entries(CATEGORIES);
    // Insert personal favorites chip right after 'all'
    const favCount = state.favorites.size;
    const allChips = [
      entries[0],
      ['favorites', { label: favCount > 0 ? `★ 즐겨찾기 ${favCount}` : '★ 즐겨찾기' }],
      ...entries.slice(1)
    ];

    allChips.forEach(([key, meta]) => {
      const btn = document.createElement('button');
      btn.className = 'chip' +
        (key === 'favorites' ? ' chip-fav' : '') +
        (state.activeCategory === key ? ' active' : '');
      btn.textContent = meta.label;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', state.activeCategory === key ? 'true' : 'false');
      btn.addEventListener('click', () => {
        state.activeCategory = key;
        state.highlightedIndex = -1;
        renderCategories();
        renderResults();
        renderPins();
      });
      categoryChipsEl.appendChild(btn);
    });
  }

  function renderResults() {
    const list = getFilteredLocations();
    locationCountEl.textContent = state.locations.length;
    searchResultsEl.innerHTML = '';

    if (list.length === 0) {
      if (state.activeCategory === 'favorites' && !state.searchQuery.trim()) {
        searchResultsEl.innerHTML = `
          <div class="empty-state">
            저장된 즐겨찾기가 없습니다.<br/>
            지명 옆의 <strong>☆</strong> 버튼이나 정보 카드의<br/>
            <strong>☆ 즐겨찾기</strong>를 눌러 추가해 보세요.
          </div>`;
      } else {
        searchResultsEl.innerHTML = `
          <div class="empty-state">
            일치하는 지명이 없습니다.<br/>
            초성(예: <strong>ㅎㅇㅅ</strong>, <strong>ㄱㄹㅈ</strong>)이나<br/>
            다른 키워드로 검색해 보세요.
          </div>`;
      }
      return;
    }

    list.forEach((loc, idx) => {
      const cat = CATEGORIES[loc.category] || CATEGORIES.city;
      const fav = isFavorite(loc.id);
      const item = document.createElement('div');
      item.className = 'result-item' +
        (loc.id === state.selectedId ? ' selected-item' : '') +
        (idx === state.highlightedIndex ? ' active-item' : '');
      item.setAttribute('role', 'option');
      item.innerHTML = `
        <div class="result-left">
          <span class="result-dot" style="background:${cat.color}"></span>
          <span class="result-name">${highlightMatch(loc.name, state.searchQuery)}</span>
        </div>
        <div class="result-right">
          <span class="result-region">${escapeHtml(loc.region || cat.label)}</span>
          <button class="fav-star-btn${fav ? ' is-fav' : ''}" title="${fav ? '즐겨찾기 해제' : '즐겨찾기 추가'}" aria-label="즐겨찾기 토글">${fav ? '★' : '☆'}</button>
        </div>
      `;
      item.querySelector('.fav-star-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(loc.id);
      });
      item.addEventListener('click', () => selectLocation(loc.id, true));
      searchResultsEl.appendChild(item);
    });
  }

  function renderPins() {
    pinsLayer.innerHTML = '';
    const filtered = getFilteredLocations();
    const hasSearch = state.searchQuery.trim().length > 0 || state.activeCategory !== 'all';
    const isHighZoom = state.scale >= 1.55;

    let visiblePins = [];
    if (hasSearch) {
      visiblePins = filtered;
    } else if (state.pinDisplayMode === 'all' || (state.hdLabels && isHighZoom && state.pinDisplayMode !== 'selected')) {
      visiblePins = state.locations;
    } else if (state.pinDisplayMode === 'featured') {
      visiblePins = state.locations.filter((l) => l.featured || l.custom || state.favorites.has(l.id) || l.id === state.selectedId);
    } else {
      visiblePins = state.locations.filter((l) => l.id === state.selectedId || l.custom || state.favorites.has(l.id));
    }

    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const pad = 80;

    visiblePins.forEach((loc) => {
      const cat = CATEGORIES[loc.category] || CATEGORIES.city;
      const pin = document.createElement('div');
      const isSelected = loc.id === state.selectedId;
      const fav = isFavorite(loc.id);
      const showLabel = isSelected || fav ||
        (state.hdLabels && (loc.featured || isHighZoom || hasSearch || loc.custom));

      pin.className = `map-pin cat-${loc.category}` +
        (loc.featured ? ' featured' : '') +
        (fav ? ' favorited' : '') +
        (isSelected ? ' selected' : '') +
        (showLabel ? ' show-label' : '');
      pin.dataset.x = loc.x;
      pin.dataset.y = loc.y;

      const { sx, sy } = mapToScreen(loc.x, loc.y);
      if (sx < -pad || sx > vw + pad || sy < -pad || sy > vh + pad) {
        pin.style.display = 'none';
      } else {
        pin.style.left = `${sx}px`;
        pin.style.top = `${sy}px`;
      }

      pin.style.setProperty('--pin-color', cat.color);
      pin.title = `${loc.name} (${loc.region || cat.label})`;
      pin.innerHTML = `
        <span class="map-pin-label">${fav ? '★ ' : ''}${escapeHtml(loc.name)}</span>
        <span class="map-pin-dot"></span>
      `;
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        selectLocation(loc.id, false);
      });
      pinsLayer.appendChild(pin);
    });

    renderPulse();
  }

  function renderPulse() {
    pulseLayer.innerHTML = '';
    const loc = state.locations.find((l) => l.id === state.selectedId);
    if (!loc) {
      minimapPin.classList.add('hidden');
      return;
    }

    const { sx, sy } = mapToScreen(loc.x, loc.y);
    const marker = document.createElement('div');
    marker.className = 'pulse-marker';
    marker.dataset.x = loc.x;
    marker.dataset.y = loc.y;
    marker.style.left = `${sx}px`;
    marker.style.top = `${sy}px`;
    marker.innerHTML = '<div class="pulse-ring"></div>';
    pulseLayer.appendChild(marker);

    // Minimap dot
    minimapPin.style.left = `${(loc.x / CONFIG.width) * 100}%`;
    minimapPin.style.top = `${(loc.y / CONFIG.height) * 100}%`;
    minimapPin.classList.remove('hidden');
  }

  function selectLocation(id, shouldFly = true) {
    const loc = state.locations.find((l) => l.id === id);
    if (!loc) return;
    state.selectedId = id;

    const cat = CATEGORIES[loc.category] || CATEGORIES.city;
    infoBadge.textContent = cat.label + (loc.custom ? ' · 사용자 핀' : '');
    infoBadge.style.background = cat.color;
    infoName.textContent = loc.name;
    infoMeta.textContent = `${loc.region || '대륙'} · 좌표 (${Math.round(loc.x)}, ${Math.round(loc.y)})`;
    infoDesc.textContent = loc.desc || '지도에 표기된 지명입니다. 확대해서 주변 지형과 인접 도시를 살펴보세요.';
    btnInfoDelete.classList.toggle('hidden', !loc.custom);
    updateInfoFavButton(loc.id);
    infoCard.classList.remove('hidden');

    renderResults();
    renderPins();
    if (shouldFly) {
      flyTo(loc.x, loc.y, Math.max(state.scale, 2.7));
    }
  }

  function clearSelection() {
    state.selectedId = null;
    infoCard.classList.add('hidden');
    renderResults();
    renderPins();
  }

  // ================= Tool Mode =================
  function setToolMode(mode) {
    state.toolMode = mode;
    btnAddPin.classList.toggle('active', mode === 'add-pin');
    viewport.classList.toggle('crosshair', mode !== 'browse');

    if (mode === 'add-pin') {
      modeBanner.classList.remove('hidden');
      modeBannerText.textContent = '지도에서 새 핀을 추가할 위치를 클릭하세요.';
    } else {
      modeBanner.classList.add('hidden');
    }
  }

  // ================= Custom Pin Modal =================
  function openPinModal(x, y) {
    state.pendingPinCoords = { x: Math.round(x), y: Math.round(y) };
    pinModalCoords.textContent = `좌표: X ${state.pendingPinCoords.x}, Y ${state.pendingPinCoords.y}`;
    pinInputName.value = '';
    pinInputDesc.value = '';
    pinModal.classList.remove('hidden');
    setTimeout(() => pinInputName.focus(), 30);
  }

  function closePinModal() {
    pinModal.classList.add('hidden');
    state.pendingPinCoords = null;
  }

  function saveCustomPins() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.customPins));
    } catch (e) {
      console.warn('Could not save custom pins:', e);
    }
  }

  pinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = pinInputName.value.trim();
    if (!name || !state.pendingPinCoords) return;
    const newPin = {
      id: 'custom-' + Date.now(),
      name,
      aliases: [],
      category: pinInputCategory.value,
      region: '사용자 지정',
      x: state.pendingPinCoords.x,
      y: state.pendingPinCoords.y,
      desc: pinInputDesc.value.trim(),
      featured: true,
      custom: true
    };
    state.customPins.push(newPin);
    state.locations = [...window.MAP_LOCATIONS, ...state.customPins];
    saveCustomPins();
    closePinModal();
    setToolMode('browse');
    selectLocation(newPin.id, false);
  });

  btnPinCancel.addEventListener('click', closePinModal);
  pinModal.addEventListener('click', (e) => {
    if (e.target === pinModal) closePinModal();
  });

  // ================= Pointer / Pan / Zoom Events =================
  let isDragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOrigTx = 0;
  let dragOrigTy = 0;

  // Touch pinch state
  const activePointers = new Map();
  let lastPinchDist = null;

  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.target.closest('.map-pin')) return;

    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    viewport.setPointerCapture(e.pointerId);

    if (activePointers.size === 1) {
      if (state.animId) cancelAnimationFrame(state.animId);
      isDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragOrigTx = state.tx;
      dragOrigTy = state.ty;
      viewport.classList.add('dragging');
    } else if (activePointers.size === 2) {
      isDragging = false;
      const pts = [...activePointers.values()];
      lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    }
  });

  viewport.addEventListener('pointermove', (e) => {
    lastHoverCoords = screenToMap(e.clientX, e.clientY);
    updateCoordReadout();

    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointers.size === 2) {
      const pts = [...activePointers.values()];
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (lastPinchDist && dist > 0) {
        const cx = (pts[0].x + pts[1].x) / 2;
        const cy = (pts[0].y + pts[1].y) / 2;
        zoomAt(cx, cy, dist / lastPinchDist);
      }
      lastPinchDist = dist;
      return;
    }

    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.hypot(dx, dy) > 4) dragMoved = true;
    state.tx = dragOrigTx + dx;
    state.ty = dragOrigTy + dy;
    applyTransform();
  });

  function findNearestLocationAtScreen(clientX, clientY, maxScreenDist = 22) {
    const rect = viewport.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    let best = null;
    let bestDist = maxScreenDist;
    for (const loc of state.locations) {
      const { sx, sy } = mapToScreen(loc.x, loc.y);
      const d = Math.hypot(sx - px, sy - py);
      if (d < bestDist) {
        bestDist = d;
        best = loc;
      }
    }
    return best;
  }

  function endPointer(e) {
    activePointers.delete(e.pointerId);
    if (viewport.hasPointerCapture && viewport.hasPointerCapture(e.pointerId)) {
      try { viewport.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    if (activePointers.size < 2) lastPinchDist = null;
    if (isDragging) {
      isDragging = false;
      viewport.classList.remove('dragging');
      if (!dragMoved) {
        const pt = screenToMap(e.clientX, e.clientY);
        if (pt.x >= 0 && pt.x <= CONFIG.width && pt.y >= 0 && pt.y <= CONFIG.height) {
          if (state.toolMode === 'add-pin') {
            openPinModal(pt.x, pt.y);
          } else if (state.toolMode === 'browse') {
            const nearest = findNearestLocationAtScreen(e.clientX, e.clientY, 22);
            if (nearest) {
              selectLocation(nearest.id, false);
            } else if (state.selectedId) {
              clearSelection();
            }
          }
        }
      }
    }
  }

  viewport.addEventListener('pointerup', endPointer);
  viewport.addEventListener('pointercancel', endPointer);

  viewport.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.16 : 1 / 1.16;
    zoomAt(e.clientX, e.clientY, factor);
  }, { passive: false });

  viewport.addEventListener('dblclick', (e) => {
    if (state.toolMode !== 'browse') return;
    zoomAt(e.clientX, e.clientY, 1.65);
  });

  // Minimap click/drag navigation
  let minimapDragging = false;
  function jumpFromMinimap(e) {
    const rect = minimapWrap.getBoundingClientRect();
    const rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const mapX = rx * CONFIG.width;
    const mapY = ry * CONFIG.height;
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const leftOffset = vw > 820 && !sidebar.classList.contains('collapsed') ? 336 : 0;
    state.tx = leftOffset + (vw - leftOffset) / 2 - mapX * state.scale;
    state.ty = vh / 2 - mapY * state.scale;
    applyTransform();
  }

  minimapWrap.addEventListener('pointerdown', (e) => {
    minimapDragging = true;
    minimapWrap.setPointerCapture(e.pointerId);
    jumpFromMinimap(e);
  });
  minimapWrap.addEventListener('pointermove', (e) => {
    if (minimapDragging) jumpFromMinimap(e);
  });
  minimapWrap.addEventListener('pointerup', () => { minimapDragging = false; });

  // ================= UI Controls =================
  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    state.highlightedIndex = state.searchQuery.trim() ? 0 : -1;
    btnClearSearch.classList.toggle('hidden', !state.searchQuery);
    renderResults();
    renderPins();
  });

  searchInput.addEventListener('keydown', (e) => {
    const list = getFilteredLocations();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (list.length === 0) return;
      state.highlightedIndex = (state.highlightedIndex + 1) % list.length;
      renderResults();
      scrollHighlightedIntoView();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (list.length === 0) return;
      state.highlightedIndex = (state.highlightedIndex - 1 + list.length) % list.length;
      renderResults();
      scrollHighlightedIntoView();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = list[state.highlightedIndex >= 0 ? state.highlightedIndex : 0];
      if (target) selectLocation(target.id, true);
    } else if (e.key === 'Escape') {
      searchInput.blur();
    }
  });

  function scrollHighlightedIntoView() {
    const active = searchResultsEl.querySelector('.active-item');
    if (active) active.scrollIntoView({ block: 'nearest' });
  }

  btnClearSearch.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    state.highlightedIndex = -1;
    btnClearSearch.classList.add('hidden');
    renderResults();
    renderPins();
    searchInput.focus();
  });

  btnToggleSidebar.addEventListener('click', () => {
    sidebar.classList.add('collapsed');
    btnOpenSidebar.classList.remove('hidden');
  });

  btnOpenSidebar.addEventListener('click', () => {
    sidebar.classList.remove('collapsed');
    btnOpenSidebar.classList.add('hidden');
    setTimeout(() => searchInput.focus(), 150);
  });

  // Toggle HD Vector Labels
  btnHdLabels.addEventListener('click', () => {
    state.hdLabels = !state.hdLabels;
    btnHdLabels.classList.toggle('active', state.hdLabels);
    renderPins();
  });

  // Cycle pin display modes: featured -> all -> selected
  const PIN_MODES = [
    { key: 'featured', label: '주요 핀' },
    { key: 'all',      label: '모든 핀' },
    { key: 'selected', label: '핀 숨김' }
  ];

  btnPinMode.addEventListener('click', () => {
    const idx = PIN_MODES.findIndex((m) => m.key === state.pinDisplayMode);
    const next = PIN_MODES[(idx + 1) % PIN_MODES.length];
    state.pinDisplayMode = next.key;
    pinModeLabel.textContent = next.label;
    renderPins();
  });

  btnAddPin.addEventListener('click', () => {
    setToolMode(state.toolMode === 'add-pin' ? 'browse' : 'add-pin');
  });

  btnModeExit.addEventListener('click', () => setToolMode('browse'));

  btnCloseInfo.addEventListener('click', clearSelection);

  btnInfoZoom.addEventListener('click', () => {
    const loc = state.locations.find((l) => l.id === state.selectedId);
    if (loc) flyTo(loc.x, loc.y, 4.0);
  });

  btnInfoFav.addEventListener('click', () => {
    if (state.selectedId) toggleFavorite(state.selectedId);
  });

  btnInfoDelete.addEventListener('click', () => {
    const loc = state.locations.find((l) => l.id === state.selectedId);
    if (!loc || !loc.custom) return;
    state.customPins = state.customPins.filter((p) => p.id !== loc.id);
    state.locations = [...window.MAP_LOCATIONS, ...state.customPins];
    if (state.favorites.delete(loc.id)) {
      saveFavorites();
      renderCategories();
    }
    saveCustomPins();
    clearSelection();
  });

  btnZoomIn.addEventListener('click', () => {
    const rect = viewport.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 1.35);
  });

  btnZoomOut.addEventListener('click', () => {
    const rect = viewport.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 1 / 1.35);
  });

  btnZoomReset.addEventListener('click', () => fitToScreen(true));

  // Global keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
    if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && !isTyping) {
      e.preventDefault();
      if (sidebar.classList.contains('collapsed')) {
        sidebar.classList.remove('collapsed');
        btnOpenSidebar.classList.add('hidden');
      }
      searchInput.focus();
      searchInput.select();
    } else if (e.key === 'Escape' && !isTyping) {
      if (!pinModal.classList.contains('hidden')) {
        closePinModal();
      } else if (state.toolMode !== 'browse') {
        setToolMode('browse');
      } else {
        clearSelection();
      }
    } else if (!isTyping && (e.key === '+' || e.key === '=')) {
      btnZoomIn.click();
    } else if (!isTyping && e.key === '-') {
      btnZoomOut.click();
    } else if (!isTyping && e.key === '0') {
      fitToScreen(true);
    }
  });

  window.addEventListener('resize', () => updateMinimap());

  // ================= Init =================
  renderCategories();
  renderResults();
  renderPins();
  fitToScreen(false);
})();
