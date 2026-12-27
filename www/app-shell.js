/* =========================================================================
 * MATH AI LAB / ASTRAL X — App Shell (Unified Settings + In-App Updater)
 * Đồng bộ 100% key localStorage 'mathailab_app_settings' với www/settings.js
 * ========================================================================= */
(() => {
  const SETTINGS_KEY = 'mathailab_app_settings';
  const GITHUB_REPO = 'CrisDevil222/Math-AI-Lab';
  const FALLBACK_VERSION = '1.0.9.5';

  const DEFAULT_SETTINGS = {
    resolution: 'high',   // 'low' | 'medium' | 'high' | 'ultra'
    uiScale: 'compact',   // 'compact' | 'standard' | 'large' (cho 2D/3D)
    exportQuality: 'fhd', // 'hd' | 'fhd' | '4k'
    cameraMode: 'free',   // 'free' | 'focus'
    homeZoom: 100,        // 75 - 130 (%) phóng to/thu nhỏ trang chủ
    orientation: 'auto'   // 'auto' | 'landscape' | 'portrait'
  };

  function applyOrientation(mode) {
    const m = (mode === 'landscape' || mode === 'portrait') ? mode : 'auto';
    const plugin = getUpdaterPlugin();
    if (plugin && plugin.setOrientation) {
      try { plugin.setOrientation({ mode: m }); } catch (e) {}
    }
  }

  function getSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      return { ...DEFAULT_SETTINGS, ...saved };
    } catch (e) {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function saveSettings(next) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  function applyHomeZoom(pct) {
    const val = Math.max(75, Math.min(130, parseInt(pct, 10) || 100));
    document.documentElement.style.fontSize = (val / 100 * 16) + 'px';
    document.documentElement.style.setProperty('--app-zoom', String(val / 100));
    return val;
  }

  function compareSemVer(v1, v2) {
    const p1 = String(v1 || '').replace(/^v/i, '').split('.').map(x => parseInt(x, 10) || 0);
    const p2 = String(v2 || '').replace(/^v/i, '').split('.').map(x => parseInt(x, 10) || 0);
    const len = Math.max(p1.length, p2.length);
    for (let i = 0; i < len; i++) {
      const a = p1[i] || 0;
      const b = p2[i] || 0;
      if (a > b) return 1;
      if (a < b) return -1;
    }
    return 0;
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 MB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function formatNotes(md) {
    if (!md) return '';
    return String(md)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/^###\s+(.*)$/gm, '<div class="ml-note-h3">$1</div>')
      .replace(/^##\s+(.*)$/gm, '<div class="ml-note-h2">$1</div>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/^\s*-\s+(.*)$/gm, '<div class="ml-note-li">• $1</div>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function getUpdaterPlugin() {
    if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      return window.Capacitor.Plugins && window.Capacitor.Plugins.AppUpdater || null;
    }
    return null;
  }

  async function getCurrentVersion() {
    const plugin = getUpdaterPlugin();
    if (plugin && plugin.getAppVersion) {
      try {
        const res = await plugin.getAppVersion();
        if (res && res.versionName) return String(res.versionName);
      } catch (e) {}
    }
    return FALLBACK_VERSION;
  }

  // Apply zoom & orientation immediately
  const _initSettings = getSettings();
  applyHomeZoom(_initSettings.homeZoom);
  applyOrientation(_initSettings.orientation);

  function injectStyles() {
    const css = `
      .ml-gear-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;border:1px solid var(--line-strong);background:color-mix(in srgb,var(--panel) 78%,transparent);color:var(--fg);cursor:pointer;flex:0 0 auto;touch-action:manipulation;transition:transform .15s,border-color .15s}
      .ml-gear-btn:hover{border-color:var(--fg)}
      .ml-gear-btn:active{transform:scale(.94)}
      .ml-gear-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
      .ml-update-dot{position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:50%;background:#ef4444;border:1.5px solid var(--bg);display:none}
      .ml-gear-btn.has-update .ml-update-dot{display:block}
      .ml-bell-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;border:1px solid var(--line-strong);background:color-mix(in srgb,var(--panel) 78%,transparent);color:var(--fg);cursor:pointer;flex:0 0 auto;touch-action:manipulation;transition:transform .15s,border-color .15s,background .15s}
      .ml-bell-btn:hover{border-color:var(--fg)}
      .ml-bell-btn:active{transform:scale(.94)}
      .ml-bell-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
      .ml-bell-btn.has-update{border-color:#06b6d4;color:#22d3ee;background:rgba(6,182,212,.14);animation:mlBellPulse 2s ease-in-out infinite}
      .ml-bell-badge{position:absolute;top:-3px;right:-3px;min-width:16px;height:16px;padding:0 4px;border-radius:999px;background:#ef4444;color:#fff;font-size:10px;font-weight:700;line-height:16px;text-align:center;border:1.5px solid var(--bg);display:none}
      .ml-bell-btn.has-update .ml-bell-badge{display:inline-block}
      @keyframes mlBellPulse{0%,100%{box-shadow:0 0 0 0 rgba(6,182,212,.45)}50%{box-shadow:0 0 0 6px rgba(6,182,212,0)}}
      .ml-modal-backdrop{position:fixed;inset:0;z-index:10020;background:rgba(0,0,0,.68);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);display:flex;align-items:center;justify-content:center;padding:max(10px,env(safe-area-inset-top,0px)) max(18px,env(safe-area-inset-right,0px)) max(10px,env(safe-area-inset-bottom,0px)) max(18px,env(safe-area-inset-left,0px))}
      .ml-modal-backdrop[hidden]{display:none}
      .ml-modal{width:min(540px,100%);max-height:calc(100dvh - max(20px,env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px)));overflow-y:auto;background:var(--bg);color:var(--fg);border:1px solid var(--line-strong);border-radius:16px;padding:14px 16px;box-shadow:0 24px 60px rgba(0,0,0,.5);display:flex;flex-direction:column;gap:10px;font-family:inherit}
      .ml-mhead{display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid var(--line);padding-bottom:8px}
      .ml-mhead h3{margin:0;font-size:.98rem;font-weight:600}
      .ml-mhead .ml-ver{font-size:.72rem;color:var(--muted);font-family:monospace}
      .ml-close{width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:transparent;color:var(--fg);font-size:1.25rem;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}
      .ml-grid{display:flex;flex-direction:column;gap:9px}
      .ml-sec{display:flex;flex-direction:column;gap:6px;padding:10px 11px;border:1px solid var(--line);border-radius:11px;background:color-mix(in srgb,var(--panel) 55%,transparent)}
      .ml-sec-title{display:flex;align-items:center;justify-content:space-between;font-size:.82rem;font-weight:600;gap:8px}
      .ml-sec-sub{font-size:.72rem;color:var(--muted);line-height:1.35}
      .ml-range{width:100%;accent-color:var(--fg);height:24px;touch-action:manipulation}
      .ml-pills{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
      .ml-pills-3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
      .ml-pills-2{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
      .ml-pill{min-height:34px;padding:4px 6px;border-radius:8px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font-size:.74rem;font-weight:500;cursor:pointer;touch-action:manipulation;line-height:1.2}
      .ml-pill.active{background:var(--fg);color:var(--bg);border-color:var(--fg);font-weight:600}
      .ml-update-notes{max-height:120px;overflow-y:auto;padding:7px 9px;border-radius:8px;border:1px solid var(--line);font-size:.73rem;line-height:1.4;color:var(--muted);background:color-mix(in srgb,var(--bg) 70%,transparent)}
      .ml-note-h2{font-weight:700;color:var(--fg);margin:3px 0}
      .ml-note-h3{font-weight:600;color:var(--fg);margin:5px 0 2px}
      .ml-note-li{margin:2px 0}
      .ml-progress-wrap{width:100%;height:8px;border-radius:999px;background:var(--line);overflow:hidden}
      .ml-progress-bar{height:100%;width:0%;background:linear-gradient(90deg,#06b6d4,#3b82f6);transition:width .18s ease}
      .ml-update-actions{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .ml-ubtn{flex:1 1 auto;min-height:36px;padding:0 12px;border-radius:9px;border:1px solid var(--line-strong);background:var(--fg);color:var(--bg);font-size:.78rem;font-weight:600;cursor:pointer;touch-action:manipulation;text-align:center}
      .ml-ubtn.ghost{background:transparent;color:var(--fg)}
      .ml-ubtn:disabled{opacity:.55;cursor:default}
      .ml-mfoot{display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid var(--line);padding-top:8px}
      .ml-reset{background:transparent;border:0;color:var(--muted);font-size:.76rem;cursor:pointer;padding:4px 6px;text-decoration:underline}
      .ml-reset:hover{color:var(--fg)}
      .ml-link{font-size:.72rem;color:var(--muted);text-decoration:underline;cursor:pointer}
      /* Landscape phone (tai thỏ): bố cục 2 cột gọn gàng để thấy trọn modal */
      @media (max-height:560px) and (orientation:landscape){
        .ml-modal{width:min(820px,100%);padding:10px 14px;gap:8px;border-radius:14px}
        .ml-mhead{padding-bottom:6px}
        .ml-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
        .ml-sec{padding:8px 10px;gap:5px}
        .ml-sec-title{font-size:.78rem}
        .ml-pill{min-height:30px;font-size:.7rem;padding:3px 4px}
        .ml-range{height:20px}
        .ml-update-notes{max-height:70px}
        .ml-ubtn{min-height:32px;font-size:.74rem}
        .ml-mfoot{padding-top:6px}
      }
    `;
    const style = document.createElement('style');
    style.id = 'mlAppShellStyles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function initUI() {
    injectStyles();

    const tools = document.querySelector('.topbar .tools');
    const profileBtn = document.getElementById('profileBtn');
    if (!tools) return;

    const bellBtn = document.createElement('button');
    bellBtn.type = 'button';
    bellBtn.id = 'mlUpdateBell';
    bellBtn.className = 'ml-bell-btn';
    bellBtn.setAttribute('aria-label', 'Thông báo cập nhật');
    bellBtn.title = 'Thông báo cập nhật';
    bellBtn.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
      <span class="ml-bell-badge" aria-hidden="true">1</span>
    `;

    const gearBtn = document.createElement('button');
    gearBtn.type = 'button';
    gearBtn.id = 'mlSettingsBtn';
    gearBtn.className = 'ml-gear-btn';
    gearBtn.setAttribute('aria-label', 'Cài đặt và Cập nhật');
    gearBtn.title = 'Cài đặt & Cập nhật';
    gearBtn.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
      <span class="ml-update-dot" aria-hidden="true"></span>
    `;
    if (profileBtn && profileBtn.parentElement === tools) {
      tools.insertBefore(bellBtn, profileBtn);
      tools.insertBefore(gearBtn, profileBtn);
    } else {
      tools.appendChild(bellBtn);
      tools.appendChild(gearBtn);
    }

    const backdrop = document.createElement('div');
    backdrop.id = 'mlSettingsModal';
    backdrop.className = 'ml-modal-backdrop';
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <div class="ml-modal" role="dialog" aria-modal="true" aria-labelledby="mlModalTitle">
        <div class="ml-mhead">
          <div>
            <h3 id="mlModalTitle">Cài Đặt Hệ Thống & Cập Nhật</h3>
            <div class="ml-ver" id="mlCurrentVer">Phiên bản: v${FALLBACK_VERSION} • Đồng bộ toàn app</div>
          </div>
          <button type="button" class="ml-close" id="mlCloseBtn" aria-label="Đóng">&times;</button>
        </div>

        <div class="ml-grid">
          <div class="ml-sec">
            <div class="ml-sec-title">
              <span>Phóng to / Thu nhỏ trang chủ</span>
              <span id="mlZoomLabel">100%</span>
            </div>
            <input type="range" id="mlZoomRange" class="ml-range" min="75" max="130" step="5" value="100">
            <div class="ml-pills">
              <button type="button" class="ml-pill" data-zoom="85">Nhỏ 85%</button>
              <button type="button" class="ml-pill" data-zoom="100">Vừa 100%</button>
              <button type="button" class="ml-pill" data-zoom="112">Lớn 112%</button>
              <button type="button" class="ml-pill" data-zoom="125">Rất lớn</button>
            </div>
          </div>

          <div class="ml-sec">
            <div class="ml-sec-title">
              <span>Độ phân giải đồ họa 2D / 3D</span>
            </div>
            <div class="ml-pills">
              <button type="button" class="ml-pill" data-res="low">Thấp</button>
              <button type="button" class="ml-pill" data-res="medium">Chuẩn</button>
              <button type="button" class="ml-pill" data-res="high">Cao</button>
              <button type="button" class="ml-pill" data-res="ultra">Cực nét</button>
            </div>
            <div class="ml-sec-sub">Áp dụng đồng bộ khi mở Đồ thị 2D & Hình học 3D.</div>
          </div>

          <div class="ml-sec">
            <div class="ml-sec-title">
              <span>Kích cỡ giao diện 2D / 3D</span>
            </div>
            <div class="ml-pills-3">
              <button type="button" class="ml-pill" data-uiscale="compact">Nhỏ gọn</button>
              <button type="button" class="ml-pill" data-uiscale="standard">Vừa vặn</button>
              <button type="button" class="ml-pill" data-uiscale="large">To rõ</button>
            </div>
          </div>

          <div class="ml-sec">
            <div class="ml-sec-title">
              <span>Chất lượng xuất ảnh (PNG)</span>
            </div>
            <div class="ml-pills-3">
              <button type="button" class="ml-pill" data-exp="hd">HD 720p</button>
              <button type="button" class="ml-pill" data-exp="fhd">Full HD</button>
              <button type="button" class="ml-pill" data-exp="4k">2K / 4K</button>
            </div>
          </div>

          <div class="ml-sec">
            <div class="ml-sec-title">
              <span>Chế độ Camera 3D</span>
            </div>
            <div class="ml-pills-2">
              <button type="button" class="ml-pill" data-cam="free">Camera Tự Do</button>
              <button type="button" class="ml-pill" data-cam="focus">Tự Căn Giữa</button>
            </div>
          </div>

          <div class="ml-sec">
            <div class="ml-sec-title">
              <span>Hướng xoay màn hình</span>
            </div>
            <div class="ml-pills-3">
              <button type="button" class="ml-pill" data-ori="auto">Tự động</button>
              <button type="button" class="ml-pill" data-ori="landscape">Ngang</button>
              <button type="button" class="ml-pill" data-ori="portrait">Dọc</button>
            </div>
            <div class="ml-sec-sub">💡 <b>Thông báo:</b> Nên chọn <b>Ngang</b> khi dùng Đồ thị 2D & Hình học 3D cho rộng; chọn <b>Dọc</b> khi đọc Tài liệu hoặc Lab Vật Lý.</div>
          </div>

          <div class="ml-sec">
            <div class="ml-sec-title">
              <span>Cập nhật trong ứng dụng</span>
              <span class="ml-ver" id="mlUpdateStatus">Chưa kiểm tra</span>
            </div>
            <div class="ml-update-notes" id="mlUpdateNotes" hidden></div>
            <div class="ml-progress-wrap" id="mlProgressWrap" hidden>
              <div class="ml-progress-bar" id="mlProgressBar"></div>
            </div>
            <div class="ml-sec-sub" id="mlProgressText" hidden></div>
            <div class="ml-update-actions">
              <button type="button" class="ml-ubtn ghost" id="mlCheckUpdateBtn">Kiểm tra bản mới</button>
              <button type="button" class="ml-ubtn" id="mlInstallUpdateBtn" hidden>Cập nhật ngay</button>
              <a class="ml-link" id="mlReleaseFallback" href="https://github.com/${GITHUB_REPO}/releases/latest" target="_blank" rel="noopener" hidden>Mở GitHub</a>
            </div>
          </div>
        </div>

        <div class="ml-mfoot">
          <button type="button" class="ml-reset" id="mlResetBtn">Khôi phục mặc định</button>
          <button type="button" class="ml-ubtn" id="mlDoneBtn" style="flex:0 0 auto;min-width:92px">Xong</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const zoomRange = backdrop.querySelector('#mlZoomRange');
    const zoomLabel = backdrop.querySelector('#mlZoomLabel');
    const currentVerEl = backdrop.querySelector('#mlCurrentVer');
    const updateStatusEl = backdrop.querySelector('#mlUpdateStatus');
    const updateNotesEl = backdrop.querySelector('#mlUpdateNotes');
    const progressWrap = backdrop.querySelector('#mlProgressWrap');
    const progressBar = backdrop.querySelector('#mlProgressBar');
    const progressText = backdrop.querySelector('#mlProgressText');
    const checkBtn = backdrop.querySelector('#mlCheckUpdateBtn');
    const installBtn = backdrop.querySelector('#mlInstallUpdateBtn');
    const fallbackLink = backdrop.querySelector('#mlReleaseFallback');

    let latestRelease = null;
    let progressListenerBound = false;

    function syncUI() {
      const s = getSettings();
      const z = applyHomeZoom(s.homeZoom);
      zoomRange.value = String(z);
      zoomLabel.textContent = z + '%';
      backdrop.querySelectorAll('[data-zoom]').forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.zoom, 10) === z);
      });
      backdrop.querySelectorAll('[data-uiscale]').forEach(b => {
        b.classList.toggle('active', b.dataset.uiscale === s.uiScale);
      });
      backdrop.querySelectorAll('[data-res]').forEach(b => {
        b.classList.toggle('active', b.dataset.res === s.resolution);
      });
      backdrop.querySelectorAll('[data-exp]').forEach(b => {
        b.classList.toggle('active', b.dataset.exp === s.exportQuality);
      });
      backdrop.querySelectorAll('[data-cam]').forEach(b => {
        b.classList.toggle('active', b.dataset.cam === (s.cameraMode || 'free'));
      });
      backdrop.querySelectorAll('[data-ori]').forEach(b => {
        b.classList.toggle('active', b.dataset.ori === (s.orientation || 'auto'));
      });
    }

    function openModal() { syncUI(); backdrop.hidden = false; }
    function closeModal() { backdrop.hidden = true; }

    bellBtn.addEventListener('click', () => {
      openModal();
      const box = backdrop.querySelector('#mlUpdateStatus');
      if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (!latestRelease) checkUpdate(false);
    });
    gearBtn.addEventListener('click', openModal);
    backdrop.querySelector('#mlCloseBtn').addEventListener('click', closeModal);
    backdrop.querySelector('#mlDoneBtn').addEventListener('click', closeModal);
    backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });

    backdrop.querySelector('#mlResetBtn').addEventListener('click', () => {
      saveSettings({ ...DEFAULT_SETTINGS });
      applyOrientation('auto');
      syncUI();
    });

    zoomRange.addEventListener('input', () => {
      const s = getSettings();
      s.homeZoom = parseInt(zoomRange.value, 10) || 100;
      saveSettings(s);
      syncUI();
    });

    const bindGroup = (attr, key, parseFn) => {
      backdrop.querySelectorAll(`[data-${attr}]`).forEach(btn => {
        btn.addEventListener('click', () => {
          const s = getSettings();
          s[key] = parseFn ? parseFn(btn.dataset[attr.replace(/-([a-z])/g, (_, c) => c.toUpperCase())]) : btn.getAttribute('data-' + attr);
          saveSettings(s);
          syncUI();
        });
      });
    };
    bindGroup('zoom', 'homeZoom', v => parseInt(v, 10) || 100);
    bindGroup('uiscale', 'uiScale');
    bindGroup('res', 'resolution');
    bindGroup('exp', 'exportQuality');
    bindGroup('cam', 'cameraMode');
    bindGroup('ori', 'orientation', v => { applyOrientation(v); return v; });

    async function checkUpdate(silent) {
      const currentVer = await getCurrentVersion();
      currentVerEl.textContent = 'Phiên bản: v' + currentVer.replace(/^v/i, '') + ' • Đồng bộ toàn app';
      if (!silent) {
        checkBtn.disabled = true;
        updateStatusEl.textContent = 'Đang kiểm tra...';
      }
      try {
        const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
          headers: { 'Accept': 'application/vnd.github.v3+json' }
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const tag = data.tag_name || '';
        const apkAsset = (data.assets || []).find(a => a && a.name && a.name.toLowerCase().endsWith('.apk'));
        const isNewer = tag && compareSemVer(tag, currentVer) > 0;

        if (isNewer) {
          latestRelease = {
            tag,
            apkUrl: apkAsset ? apkAsset.browser_download_url : '',
            apkName: apkAsset ? apkAsset.name : `MathAILab-${tag}.apk`,
            apkSize: apkAsset ? apkAsset.size : 0,
            htmlUrl: data.html_url || `https://github.com/${GITHUB_REPO}/releases/latest`,
            body: data.body || 'Có bản cập nhật mới.'
          };
          gearBtn.classList.add('has-update');
          bellBtn.classList.add('has-update');
          bellBtn.title = `Có bản cập nhật mới: ${tag}`;
          updateStatusEl.textContent = `Có bản mới: ${tag}`;
          updateNotesEl.innerHTML = formatNotes(latestRelease.body);
          updateNotesEl.hidden = false;
          installBtn.hidden = !latestRelease.apkUrl;
          installBtn.textContent = latestRelease.apkSize
            ? `Cập nhật ngay (${formatBytes(latestRelease.apkSize)})`
            : 'Cập nhật ngay';
          fallbackLink.href = latestRelease.htmlUrl;
          fallbackLink.hidden = false;
        } else {
          latestRelease = null;
          gearBtn.classList.remove('has-update');
          bellBtn.classList.remove('has-update');
          bellBtn.title = 'Thông báo cập nhật (Đã mới nhất)';
          updateStatusEl.textContent = 'Đã là bản mới nhất';
          updateNotesEl.hidden = true;
          installBtn.hidden = true;
          fallbackLink.hidden = true;
        }
      } catch (e) {
        if (!silent) {
          updateStatusEl.textContent = 'Lỗi kiểm tra';
          updateNotesEl.textContent = 'Không thể kết nối GitHub: ' + (e.message || e);
          updateNotesEl.hidden = false;
        }
      } finally {
        if (!silent) checkBtn.disabled = false;
      }
    }

    async function startInAppInstall() {
      if (!latestRelease || !latestRelease.apkUrl) return;
      const plugin = getUpdaterPlugin();

      if (!plugin || !plugin.downloadAndInstall) {
        window.open(latestRelease.apkUrl, '_blank');
        return;
      }

      if (!progressListenerBound && plugin.addListener) {
        progressListenerBound = true;
        plugin.addListener('downloadProgress', info => {
          const pct = typeof info.percent === 'number' && info.percent >= 0 ? info.percent : 0;
          progressWrap.hidden = false;
          progressText.hidden = false;
          progressBar.style.width = pct + '%';
          if (info.total > 0) {
            progressText.textContent = `Đang tải ${latestRelease.tag}: ${pct}% (${formatBytes(info.downloaded)} / ${formatBytes(info.total)})`;
          } else {
            progressText.textContent = `Đang tải ${latestRelease.tag}: ${formatBytes(info.downloaded)}`;
          }
        });
      }

      installBtn.disabled = true;
      checkBtn.disabled = true;
      progressWrap.hidden = false;
      progressText.hidden = false;
      progressBar.style.width = '0%';
      progressText.textContent = 'Đang chuẩn bị tải bản cập nhật...';

      try {
        const res = await plugin.downloadAndInstall({
          url: latestRelease.apkUrl,
          fileName: latestRelease.apkName
        });
        if (res && res.status === 'permission_required') {
          progressWrap.hidden = true;
          progressText.textContent = 'Hãy bật "Cho phép cài đặt từ nguồn không xác định", rồi quay lại bấm Cập nhật ngay.';
          updateStatusEl.textContent = 'Cần cấp quyền cài đặt';
        } else {
          progressBar.style.width = '100%';
          progressText.textContent = 'Đã tải xong! Đang mở trình cài đặt Android...';
          updateStatusEl.textContent = 'Sẵn sàng cài đặt';
        }
      } catch (err) {
        progressText.textContent = 'Tải lỗi: ' + ((err && err.message) || err);
        updateStatusEl.textContent = 'Cập nhật thất bại';
        fallbackLink.hidden = false;
      } finally {
        installBtn.disabled = false;
        checkBtn.disabled = false;
      }
    }

    checkBtn.addEventListener('click', () => checkUpdate(false));
    installBtn.addEventListener('click', startInAppInstall);

    window.addEventListener('storage', e => {
      if (e.key === SETTINGS_KEY) syncUI();
    });

    getCurrentVersion().then(v => {
      currentVerEl.textContent = 'Phiên bản: v' + v.replace(/^v/i, '') + ' • Đồng bộ toàn app';
    });
    setTimeout(() => checkUpdate(true), 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
