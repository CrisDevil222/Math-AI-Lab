/* =========================================================================
 * MATH AI LAB / ASTRAL X — App Shell (UI Zoom + Settings + In-App Updater)
 * ========================================================================= */
(() => {
  const SETTINGS_KEY = 'mathailab_app_settings';
  const GITHUB_REPO = 'CrisDevil222/Math-AI-Lab';
  const FALLBACK_VERSION = '1.0.9';

  const DEFAULT_SETTINGS = {
    resolution: 'high',   // 'low' | 'medium' | 'high' | 'ultra'
    uiScale: 'compact',   // 'compact' | 'standard' | 'large' (cho 2D/3D)
    exportQuality: 'fhd', // 'hd' | 'fhd' | '4k'
    cameraMode: 'free',   // 'free' | 'focus'
    homeZoom: 100         // 75 - 130 (%) phóng to/thu nhỏ trang chủ
  };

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

  // Apply zoom immediately before paint finishes
  applyHomeZoom(getSettings().homeZoom);

  function injectStyles() {
    const css = `
      .ml-gear-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;border:1px solid var(--line-strong);background:color-mix(in srgb,var(--panel) 78%,transparent);color:var(--fg);cursor:pointer;flex:0 0 auto;touch-action:manipulation;transition:transform .15s,border-color .15s}
      .ml-gear-btn:hover{border-color:var(--fg)}
      .ml-gear-btn:active{transform:scale(.94)}
      .ml-gear-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
      .ml-update-dot{position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:50%;background:#ef4444;border:1.5px solid var(--bg);display:none}
      .ml-gear-btn.has-update .ml-update-dot{display:block}
      .ml-modal-backdrop{position:fixed;inset:0;z-index:10020;background:rgba(0,0,0,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:12px}
      .ml-modal-backdrop[hidden]{display:none}
      .ml-modal{width:min(460px,100%);max-height:calc(100dvh - 24px);overflow-y:auto;background:var(--bg);color:var(--fg);border:1px solid var(--line-strong);border-radius:18px;padding:16px 18px;box-shadow:0 24px 60px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:14px;font-family:inherit}
      .ml-mhead{display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid var(--line);padding-bottom:10px}
      .ml-mhead h3{margin:0;font-size:1.02rem;font-weight:600}
      .ml-mhead .ml-ver{font-size:.75rem;color:var(--muted);font-family:monospace}
      .ml-close{width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:transparent;color:var(--fg);font-size:1.25rem;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
      .ml-sec{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--line);border-radius:12px;background:color-mix(in srgb,var(--panel) 55%,transparent)}
      .ml-sec-title{display:flex;align-items:center;justify-content:space-between;font-size:.86rem;font-weight:600}
      .ml-sec-sub{font-size:.76rem;color:var(--muted)}
      .ml-range{width:100%;accent-color:var(--fg);height:28px;touch-action:manipulation}
      .ml-pills{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
      .ml-pill{min-height:36px;padding:4px 6px;border-radius:9px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font-size:.76rem;font-weight:500;cursor:pointer;touch-action:manipulation}
      .ml-pill.active{background:var(--fg);color:var(--bg);border-color:var(--fg)}
      .ml-pills-3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
      .ml-update-box{display:flex;flex-direction:column;gap:8px}
      .ml-update-notes{max-height:150px;overflow-y:auto;padding:8px 10px;border-radius:9px;border:1px solid var(--line);font-size:.76rem;line-height:1.45;color:var(--muted);background:color-mix(in srgb,var(--bg) 70%,transparent)}
      .ml-note-h2{font-weight:700;color:var(--fg);margin:4px 0}
      .ml-note-h3{font-weight:600;color:var(--fg);margin:6px 0 2px}
      .ml-note-li{margin:2px 0}
      .ml-progress-wrap{width:100%;height:10px;border-radius:999px;background:var(--line);overflow:hidden}
      .ml-progress-bar{height:100%;width:0%;background:linear-gradient(90deg,#06b6d4,#3b82f6);transition:width .18s ease}
      .ml-update-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
      .ml-ubtn{flex:1 1 auto;min-height:42px;padding:0 14px;border-radius:11px;border:1px solid var(--line-strong);background:var(--fg);color:var(--bg);font-size:.84rem;font-weight:600;cursor:pointer;touch-action:manipulation;text-align:center}
      .ml-ubtn.ghost{background:transparent;color:var(--fg)}
      .ml-ubtn:disabled{opacity:.55;cursor:default}
      .ml-link{font-size:.74rem;color:var(--muted);text-decoration:underline;cursor:pointer;margin-left:auto}
      @media (max-height:560px) and (orientation:landscape){
        .ml-modal{padding:12px 14px;gap:10px}
        .ml-sec{padding:9px 10px;gap:6px}
        .ml-update-notes{max-height:95px}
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
      tools.insertBefore(gearBtn, profileBtn);
    } else {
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
            <h3 id="mlModalTitle">Cài đặt & Cập nhật</h3>
            <div class="ml-ver" id="mlCurrentVer">Phiên bản: v${FALLBACK_VERSION}</div>
          </div>
          <button type="button" class="ml-close" id="mlCloseBtn" aria-label="Đóng">&times;</button>
        </div>

        <div class="ml-sec">
          <div class="ml-sec-title">
            <span>Phóng to / Thu nhỏ màn hình</span>
            <span id="mlZoomLabel">100%</span>
          </div>
          <input type="range" id="mlZoomRange" class="ml-range" min="75" max="130" step="5" value="100">
          <div class="ml-pills" id="mlZoomPresets">
            <button type="button" class="ml-pill" data-zoom="85">Nhỏ 85%</button>
            <button type="button" class="ml-pill" data-zoom="100">Vừa 100%</button>
            <button type="button" class="ml-pill" data-zoom="112">Lớn 112%</button>
            <button type="button" class="ml-pill" data-zoom="125">Rất lớn</button>
          </div>
        </div>

        <div class="ml-sec">
          <div class="ml-sec-title">
            <span>Tỷ lệ giao diện 2D / 3D</span>
          </div>
          <div class="ml-pills-3" id="mlCanvasScale">
            <button type="button" class="ml-pill" data-uiscale="compact">Nhỏ gọn</button>
            <button type="button" class="ml-pill" data-uiscale="standard">Vừa vặn</button>
            <button type="button" class="ml-pill" data-uiscale="large">To rõ</button>
          </div>
          <div class="ml-sec-sub">Áp dụng khi mở Đồ thị 2D & Hình học 3D.</div>
        </div>

        <div class="ml-sec">
          <div class="ml-sec-title">
            <span>Độ phân giải đồ họa 2D / 3D</span>
          </div>
          <div class="ml-pills" id="mlResPills">
            <button type="button" class="ml-pill" data-res="low">Thấp</button>
            <button type="button" class="ml-pill" data-res="medium">Chuẩn</button>
            <button type="button" class="ml-pill" data-res="high">Cao</button>
            <button type="button" class="ml-pill" data-res="ultra">Cực nét</button>
          </div>
        </div>

        <div class="ml-sec ml-update-box">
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
    }

    function openModal() {
      syncUI();
      backdrop.hidden = false;
    }

    function closeModal() {
      backdrop.hidden = true;
    }

    gearBtn.addEventListener('click', openModal);
    backdrop.querySelector('#mlCloseBtn').addEventListener('click', closeModal);
    backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });

    zoomRange.addEventListener('input', () => {
      const s = getSettings();
      s.homeZoom = parseInt(zoomRange.value, 10) || 100;
      saveSettings(s);
      syncUI();
    });

    backdrop.querySelectorAll('[data-zoom]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = getSettings();
        s.homeZoom = parseInt(btn.dataset.zoom, 10) || 100;
        saveSettings(s);
        syncUI();
      });
    });

    backdrop.querySelectorAll('[data-uiscale]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = getSettings();
        s.uiScale = btn.dataset.uiscale;
        saveSettings(s);
        syncUI();
      });
    });

    backdrop.querySelectorAll('[data-res]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = getSettings();
        s.resolution = btn.dataset.res;
        saveSettings(s);
        syncUI();
      });
    });

    async function checkUpdate(silent) {
      const currentVer = await getCurrentVersion();
      currentVerEl.textContent = 'Phiên bản: v' + currentVer.replace(/^v/i, '');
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
        // Fallback cho trình duyệt web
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
            progressText.textContent = `Đang tải bản ${latestRelease.tag}: ${pct}% (${formatBytes(info.downloaded)} / ${formatBytes(info.total)})`;
          } else {
            progressText.textContent = `Đang tải bản ${latestRelease.tag}: ${formatBytes(info.downloaded)}`;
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

    // Hiển thị phiên bản thật ngay khi mở app & tự kiểm tra ngầm
    getCurrentVersion().then(v => {
      currentVerEl.textContent = 'Phiên bản: v' + v.replace(/^v/i, '');
    });
    setTimeout(() => checkUpdate(true), 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
