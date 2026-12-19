/**
 * Dungeon Abyss — Dark-Gold Obsidian & Fine Brass GUI Skin System (v2.0)
 * - Zero-DOM-mutation procedural Obsidian & Fine Brass panels/buttons (CSS + SVG)
 * - Interactive Skin Verification Showcase (accessible via ?guiSkinPreview=1)
 */
(function initGuiSkinSystem() {
  const MANIFEST_URL = '/assets/ui/gui-skin/manifest.json';

  function buildShowcaseHTML() {
    return `
      <div class="gui-showcase-container">
        <header class="gui-showcase-header">
          <div style="display:flex;align-items:center;gap:16px;">
            <img src="/assets/ui/gui-skin/emblems/guild-astrolabe-crest.webp" alt="Guild Astrolabe Crest" style="width:64px;height:64px;object-fit:contain;" />
            <div>
              <h1>暗金遺跡精工 GUI 系統 v2.0 · 零拉伸視覺驗收台</h1>
              <p>深曜石無縫石板底紋 ＋ 細黃銅雙線框 ＋ 向量角飾（彈性 UI 零變形）× 全新生成固定比例六角 WebP 資產</p>
            </div>
          </div>
          <button type="button" class="gui-skin-btn gui-skin-btn--gold" id="guiSkinCloseBtn">返回遊戲畫面</button>
        </header>

        <section class="gui-skin-panel gui-showcase-section">
          <h2 class="gui-showcase-section-title">
            <span>1. 彈性尺寸面板零拉伸驗證（任何長寬比皆銳利）</span>
            <small style="color:#d4b475;">無縫 256px 曜石石板底紋 ＋ 固定 18px 向量黃銅角飾</small>
          </h2>
          <div class="gui-nineslice-demo-grid">
            <div class="gui-skin-panel gui-nineslice-box">
              <h3 style="margin:0 0 8px;">窄版提示窗</h3>
              <p style="margin:0;font-size:13px;line-height:1.55;color:#c8bda7;">四角向量飾件與 1px 黃銅邊框固定像素渲染，絕不隨尺寸變形或模糊。</p>
              <div style="margin-top:14px;display:flex;justify-content:flex-end;">
                <button type="button" class="gui-skin-btn gui-skin-btn--gold btn-small">確認</button>
              </div>
            </div>
            <div class="gui-skin-panel gui-nineslice-box">
              <h3 style="margin:0 0 8px;">標準任務石板</h3>
              <p style="margin:0;font-size:13px;line-height:1.55;color:#c8bda7;">與戰鬥 HUD 同源的深曜石與仿舊黃銅語彙，全站大廳、探索、背包與彈窗風格一致。</p>
              <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">
                <button type="button" class="gui-skin-btn btn-small">檢視詳情</button>
                <button type="button" class="gui-skin-btn gui-skin-btn--slate btn-small">返回</button>
              </div>
            </div>
          </div>
        </section>

        <section class="gui-skin-panel gui-showcase-section">
          <h2 class="gui-showcase-section-title">
            <span>2. 四語意 × 四狀態按鈕矩陣（零拉伸純程式化精工）</span>
            <small style="color:#d4b475;">Normal / Hover / Pressed / Disabled</small>
          </h2>
          <div class="gui-btn-matrix">
            <button type="button" class="gui-skin-btn gui-skin-btn--gold">主行動 · Normal</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--gold force-hover">主行動 · Hover</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--gold force-pressed">主行動 · Pressed</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--gold" disabled>主行動 · Disabled</button>

            <button type="button" class="gui-skin-btn">次行動 · Normal</button>
            <button type="button" class="gui-skin-btn force-hover">次行動 · Hover</button>
            <button type="button" class="gui-skin-btn force-pressed">次行動 · Pressed</button>
            <button type="button" class="gui-skin-btn" disabled>次行動 · Disabled</button>

            <button type="button" class="gui-skin-btn gui-skin-btn--slate">輔助 · Normal</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--slate force-hover">輔助 · Hover</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--slate force-pressed">輔助 · Pressed</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--slate" disabled>輔助 · Disabled</button>

            <button type="button" class="gui-skin-btn gui-skin-btn--danger">危險操作 · Normal</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--danger force-hover">危險操作 · Hover</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--danger force-pressed">危險操作 · Pressed</button>
            <button type="button" class="gui-skin-btn gui-skin-btn--danger" disabled>危險操作 · Disabled</button>
          </div>
        </section>

        <section class="gui-skin-panel gui-showcase-section">
          <h2 class="gui-showcase-section-title">
            <span>3. 全新暗金遺跡精工 WebP 固定比例素材</span>
            <small style="color:#d4b475;">總體積僅 204 KB · 零白邊透明 WebP</small>
          </h2>
          <div class="gui-hex-showcase-row">
            <div class="gui-asset-card"><img src="/assets/ui/gui-skin/exploration/hex-tile-stone.webp" alt="Hex Stone" style="height:110px;" /><span>探索地塊 · 已揭示石板</span></div>
            <div class="gui-asset-card"><img src="/assets/ui/gui-skin/exploration/hex-tile-selectable.webp" alt="Hex Selectable" style="height:110px;" /><span>探索地塊 · 星象可前往</span></div>
            <div class="gui-asset-card"><img src="/assets/ui/gui-skin/exploration/hex-tile-current.webp" alt="Hex Current" style="height:110px;" /><span>探索地塊 · 當前／選取</span></div>
            <div class="gui-asset-card"><img src="/assets/ui/gui-skin/exploration/hex-tile-boss.webp" alt="Hex Boss" style="height:110px;" /><span>探索地塊 · Boss 祭壇</span></div>
            <div class="gui-asset-card"><img src="/assets/ui/gui-skin/slots/hex-slot-normal.webp" alt="Slot Normal" style="height:110px;" /><span>裝備槽 · 標準曜石</span></div>
            <div class="gui-asset-card"><img src="/assets/ui/gui-skin/slots/hex-slot-equipped.webp" alt="Slot Equipped" style="height:110px;" /><span>裝備槽 · 已裝備鍛金</span></div>
            <div class="gui-asset-card"><img src="/assets/ui/gui-skin/slots/hex-slot-selected.webp" alt="Slot Selected" style="height:110px;" /><span>裝備槽 · 選取高亮</span></div>
            <div class="gui-asset-card"><img src="/assets/ui/gui-skin/emblems/guild-astrolabe-crest.webp" alt="Guild Crest" style="height:110px;" /><span>公會星象深淵徽章</span></div>
          </div>
        </section>
      </div>
    `;
  }

  function setupShowcaseOverlay() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('guiSkinPreview') !== '1') return;
    if (document.getElementById('guiSkinShowcaseOverlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'guiSkinShowcaseOverlay';
    overlay.className = 'gui-skin-showcase-overlay';
    overlay.innerHTML = buildShowcaseHTML();
    document.body.appendChild(overlay);

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'guiSkinToggleFab';
    fab.className = 'gui-skin-btn gui-skin-btn--slate gui-skin-preview-fab';
    fab.textContent = '關閉皮膚驗收台';
    document.body.appendChild(fab);

    const setOpen = (open) => {
      overlay.hidden = !open;
      fab.textContent = open ? '關閉皮膚驗收台' : '開啟皮膚驗收台';
    };

    fab.addEventListener('click', () => setOpen(overlay.hidden));
    overlay.querySelector('#guiSkinCloseBtn')?.addEventListener('click', () => setOpen(false));
  }

  function init() {
    setupShowcaseOverlay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  window.GuiSkinSystem = {
    version: '2.0.0',
    manifestUrl: MANIFEST_URL,
    refreshPanels: () => {}
  };
})();
