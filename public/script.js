const iconPaths = {
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
  shield: '<path d="M12 3 20 6v5c0 5.2-3.4 8.7-8 10-4.6-1.3-8-4.8-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/>',
  activity: '<path d="M3 12h4l2.2-6 4.1 12 2.2-6H21"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.8 1.8 0 1 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 1 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3H3.7a1.8 1.8 0 1 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 1 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowUpRight: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  back: '<path d="m15 18-6-6 6-6"/><path d="M9 12h11"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.4 1.6c-.8.8-2 1.2-2 2.9"/><path d="M12 17h.01"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M7 6.5h.01M10 6.5h.01"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>',
  note: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/>',
  contact: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="M3 10h18"/>',
  camera: '<path d="M14 5h-4l-2 3H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-3l-2-3Z"/><circle cx="12" cy="13" r="3"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clipboard: '<rect x="8" y="4" width="12" height="16" rx="2"/><path d="M16 4V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v1"/><path d="M16 4h1a2 2 0 0 1 2 2"/><path d="M4 8v12a2 2 0 0 0 2 2h10"/>',
  network: '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M12 19h.01"/><path d="M2 9a15 15 0 0 1 20 0"/>',
  device: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="m9 10 2 2 4-4"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  filter: '<path d="M4 7h16M7 12h10M10 17h4"/><circle cx="8" cy="7" r="1" fill="currentColor"/><circle cx="15" cy="12" r="1" fill="currentColor"/>',
  more: '<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
  warning: '<path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  server: '<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 1.8-4.2 1.7 1.7 0 0 1 1.2-2.8H19a2 2 0 0 0 2-2A9 9 0 0 0 12 3Z"/><path d="M7.5 10h.01M10 7h.01M15 7.5h.01M17 11h.01"/>',
};

const icon = (name, className = '') => `<svg class="icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.info}</svg>`;
document.querySelectorAll('[data-icon]').forEach((node) => { node.innerHTML = icon(node.dataset.icon); });

const STORE_KEY = 'haven.workspace-preview.v1';
const PRESETS = {
  strict: { contacts: true, camera: true, microphone: true, location: true, clipboard: true, network: true },
  balanced: { contacts: true, camera: true, microphone: true, location: true, clipboard: true, network: false },
};
const CONTROL_DEFS = [
  { id: 'contacts', title: 'Contacts & host files', detail: 'Keep personal folders and contact data outside the workspace.', icon: 'contact' },
  { id: 'camera', title: 'Camera', detail: 'Prevent camera access from the isolated app environment.', icon: 'camera' },
  { id: 'microphone', title: 'Microphone', detail: 'Prevent microphone access from the isolated app environment.', icon: 'mic' },
  { id: 'location', title: 'Location', detail: 'Do not share the host location with the workspace.', icon: 'pin' },
  { id: 'clipboard', title: 'Clipboard sharing', detail: 'Keep copied text and files from crossing the boundary.', icon: 'clipboard' },
  { id: 'network', title: 'Network access', detail: 'Block workspace network access when enabled.', icon: 'network' },
];
const APP_GLYPHS = [
  { match: /browser|web|research|internet/i, icon: 'browser' },
  { match: /chat|message|mail|social/i, icon: 'message' },
  { match: /note|write|document|text/i, icon: 'note' },
];
const PAGE_TITLES = {
  overview: ['Overview', 'OVERVIEW'],
  workspaces: ['Workspaces', 'WORKSPACES'],
  privacy: ['Privacy rules', 'PRIVACY'],
  activity: ['Local activity', 'ACTIVITY'],
  settings: ['Settings', 'SETTINGS'],
  detail: ['Workspace details', 'WORKSPACE'],
};

function freshState() {
  return {
    workspaces: [],
    globalRules: { ...PRESETS.strict },
    preset: 'strict',
    activity: [],
  };
}
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (!saved || !Array.isArray(saved.workspaces)) return freshState();
    return {
      ...freshState(),
      workspaces: saved.workspaces.filter((entry) => entry && typeof entry.id === 'string').map((entry) => ({
        ...entry,
        rules: { ...PRESETS.strict, ...(entry.rules || {}) },
      })),
      globalRules: { ...PRESETS.strict, ...(saved.globalRules || {}) },
      preset: saved.preset === 'balanced' || saved.preset === 'strict' ? saved.preset : 'custom',
      activity: Array.isArray(saved.activity) ? saved.activity.slice(0, 30) : [],
    };
  } catch {
    return freshState();
  }
}
let state = loadState();
const nativeHost = typeof window !== 'undefined' && window.havenHost ? window.havenHost : null;
let hostStatus = null;
let selectedAppPackage = null;
let currentPage = 'overview';
let activeWorkspaceId = null;
let toastTimer = null;
const content = document.getElementById('page-content');
const modalRoot = document.getElementById('modal-root');
const toastRegion = document.getElementById('toast-region');

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function safeColor(value) {
  return /^#[\da-f]{6}$/i.test(value || '') ? value : '#cce6d1';
}
function appIcon(appName) {
  const match = APP_GLYPHS.find((candidate) => candidate.match.test(appName || ''));
  return match?.icon || 'device';
}
function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      workspaces: state.workspaces,
      globalRules: state.globalRules,
      preset: state.preset,
      activity: state.activity.slice(0, 30),
    }));
    return true;
  } catch {
    showToast('Browser storage is unavailable. This change may not persist.', 'warning');
    return false;
  }
}
function timeLabel(timestamp) {
  try {
    return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date(timestamp));
  } catch {
    return 'Just now';
  }
}
function recordActivity(title, detail) {
  state.activity.unshift({ id: crypto.randomUUID?.() || String(Date.now()), title, detail, at: new Date().toISOString() });
  state.activity = state.activity.slice(0, 30);
  persist();
}
function showToast(message, kind = 'success') {
  toastRegion.innerHTML = `<div class="toast ${kind === 'warning' ? 'warning' : ''}">${icon(kind === 'warning' ? 'warning' : 'checkCircle')}<span>${escapeHtml(message)}</span></div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastRegion.innerHTML = ''; }, 3800);
}
function switchPage(page) {
  currentPage = PAGE_TITLES[page] ? page : 'overview';
  activeWorkspaceId = null;
  closeMobileNav();
  render();
  content.focus({ preventScroll: true });
}
function render() {
  const [title, label] = currentPage === 'detail' && activeWorkspaceId && !state.workspaces.some((workspace) => workspace.id === activeWorkspaceId)
    ? PAGE_TITLES.workspaces
    : (PAGE_TITLES[currentPage] || PAGE_TITLES.overview);
  document.getElementById('page-title').textContent = title;
  document.getElementById('section-label').textContent = label;
  const count = state.workspaces.length;
  document.getElementById('workspace-count').textContent = count > 99 ? '99+' : String(count);
  document.querySelectorAll('[data-nav]').forEach((item) => {
    const isActive = item.dataset.nav === (currentPage === 'detail' ? 'workspaces' : currentPage);
    item.classList.toggle('is-active', isActive);
    if (isActive) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  if (currentPage === 'overview') content.innerHTML = renderOverview();
  else if (currentPage === 'workspaces') content.innerHTML = renderWorkspaces();
  else if (currentPage === 'privacy') content.innerHTML = renderPrivacy();
  else if (currentPage === 'activity') content.innerHTML = renderActivity();
  else if (currentPage === 'settings') content.innerHTML = renderSettings();
  else if (currentPage === 'detail') {
    const workspace = state.workspaces.find((entry) => entry.id === activeWorkspaceId);
    if (!workspace) {
      currentPage = 'workspaces';
      content.innerHTML = renderWorkspaces();
      document.getElementById('page-title').textContent = PAGE_TITLES.workspaces[0];
      document.getElementById('section-label').textContent = PAGE_TITLES.workspaces[1];
    } else content.innerHTML = renderWorkspaceDetail(workspace);
  }
}

function renderOverview() {
  const baselineItems = nativeHost
    ? [['contacts', 'Host folders & contacts', true, 'Restricted'], ['camera', 'Camera & microphone', true, 'Off'], ['clipboard', 'Clipboard sharing', true, 'Off'], ['network', 'Network access', true, 'Off']]
    : [['contacts', 'Contacts & host files', state.globalRules.contacts, state.globalRules.contacts ? 'Block' : 'Allow'], ['camera', 'Camera and microphone', state.globalRules.camera && state.globalRules.microphone, state.globalRules.camera && state.globalRules.microphone ? 'Block' : 'Allow'], ['clipboard', 'Clipboard sharing', state.globalRules.clipboard, state.globalRules.clipboard ? 'Block' : 'Allow'], ['network', 'Network access', state.globalRules.network, state.globalRules.network ? 'Block' : 'Allow']];
  const workspaceCards = state.workspaces.length
    ? `<div class="workspace-grid">${state.workspaces.slice(0, 3).map(renderWorkspaceCard).join('')}</div>`
    : `<div class="empty-state overview-empty">
        <div class="empty-state-icon">${icon('layers')}</div>
        <h3>Your first workspace starts here</h3>
        <p>${nativeHost ? 'Choose a dedicated portable app folder. Haven copies it locally for read-only use in a fresh, disposable Windows Sandbox.' : 'Create a local profile for an app and choose a privacy baseline. This preview stores the setup only; the Windows isolation engine is not connected here.'}</p>
        <button type="button" class="button button-primary" data-action="create-workspace">${icon('plus')} Create a workspace</button>
      </div>`;
  return `
    <section class="hero-card" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot"></span> ${nativeHost ? 'WINDOWS SANDBOX · STRICT MODE' : 'WINDOWS · PRIVACY-FIRST PREVIEW'}</div>
        <h2 id="hero-title">Apps get their own space. Your PC stays yours.</h2>
        <p>${nativeHost ? 'Launch a portable app in a <strong>fresh, disposable Windows Sandbox</strong>. The copied app package is read-only; host folders and device identifiers stay untouched.' : 'Haven is being designed around <strong>isolation, not host-wide spoofing</strong>. Each app workspace should have its own data boundary and guest-visible identity, while your real Windows device details remain untouched.'}</p>
        <div class="hero-actions">
          <button type="button" class="button button-primary" data-action="create-workspace">${icon('plus')} Create workspace</button>
          <button type="button" class="button button-ghost-light" data-action="explain-isolation">${icon('shield')} How isolation works</button>
        </div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="orbit"></div>
        <div class="identity-card">
          <span class="identity-tag">GUEST SPACE</span>
          <div class="identity-card-top">
            <span class="identity-icon">${icon('device')}</span>
            <div><strong>Private workspace</strong><span>Separate Windows environment</span></div>
            <span class="identity-check">${icon('check')}</span>
          </div>
          <div class="identity-lines">
            <div class="identity-line"><span>Host identifiers</span><strong>Untouched</strong></div>
            <div class="identity-line"><span>Guest identity</span><strong>${nativeHost ? 'Sandbox-managed' : 'Virtualized in isolation'}</strong></div>
            <div class="identity-line"><span>App data</span><strong>${nativeHost ? 'Reset when guest closes' : 'Kept in its own space'}</strong></div>
          </div>
        </div>
        <span class="hero-caption">${nativeHost ? 'Windows Sandbox guest · complete fingerprint masking is not guaranteed' : 'Illustrative design · not active in this preview'}</span>
      </div>
    </section>

    <section class="stat-grid" aria-label="Workspace summary">
      <div class="stat-card"><span class="stat-icon">${icon('layers')}</span><div class="stat-copy"><span>Workspace profiles</span><strong>${state.workspaces.length}</strong></div><span class="stat-note">${nativeHost ? 'Stored on this PC' : 'Saved in this browser'}</span></div>
      <div class="stat-card"><span class="stat-icon amber">${icon('server')}</span><div class="stat-copy"><span>Windows Sandbox</span><strong id="sandbox-state">${nativeHost ? (hostStatus?.available ? 'Detected' : hostStatus ? 'Setup needed' : 'Checking') : 'Not connected'}</strong></div><span class="stat-note" id="sandbox-note">${nativeHost ? escapeHtml(hostStatus?.message || 'Checking Windows Sandbox') : 'Desktop engine not connected'}</span></div>
      <div class="stat-card"><span class="stat-icon lavender">${icon('shield')}</span><div class="stat-copy"><span>Host identity</span><strong>Unchanged</strong></div><span class="stat-note">No system edits made</span></div>
    </section>

    <div class="overview-lower">
      <section class="content-section workspace-section" aria-labelledby="workspace-section-title">
        <div class="section-heading">
          <div><h2 id="workspace-section-title">Your workspaces</h2><p>Separate profiles for apps you want to keep apart.</p></div>
          ${state.workspaces.length ? `<button type="button" class="text-button" data-nav="workspaces">View all ${icon('arrow')}</button>` : ''}
        </div>
        ${workspaceCards}
      </section>
      <aside class="overview-aside">
        <section class="panel baseline-panel">
          <div class="panel-heading"><div><h3>${nativeHost ? 'Strict Sandbox policy' : 'Privacy baseline'}</h3><p>${nativeHost ? 'Applied each time a workspace launches' : 'Starting rules for new profiles'}</p></div><span class="baseline-shield">${icon('shield')}</span></div>
          <div class="baseline-list">
            ${baselineItems.map(([, name, enabled, label]) => `<div class="baseline-row"><span class="mini-check ${enabled ? '' : 'is-off'}">${icon(enabled ? 'check' : 'arrow')}</span><span>${name}</span><strong>${label}</strong></div>`).join('')}
          </div>
          <button type="button" class="text-button baseline-link" data-nav="privacy">${nativeHost ? 'View applied controls' : 'Review privacy rules'} ${icon('arrow')}</button>
          <p class="panel-footnote">${nativeHost ? 'Windows Sandbox uses a disposable guest; unsupported identifiers are not claimed as hidden.' : 'Preferences only in this preview; Windows enforcement is not connected.'}</p>
        </section>
        <section class="identity-note-card">
          <div class="identity-note-icon">${icon('lock')}</div>
          <div><strong>Boundary over spoofing</strong><p>Haven's direction is to virtualize identity inside an isolated guest, never rewrite your real PC identifiers.</p></div>
        </section>
      </aside>
    </div>`;
}

function renderWorkspaceCard(workspace) {
  const color = safeColor(workspace.color);
  const ruleCount = Object.values(workspace.rules || {}).filter(Boolean).length;
  return `<article class="workspace-card">
    <div class="workspace-card-header">
      <span class="app-glyph" style="background:${color};color:#183a2f">${icon(appIcon(workspace.appName))}</span>
      <div class="workspace-title"><h3>${escapeHtml(workspace.name)}</h3><p>${escapeHtml(workspace.appName)}${workspace.sourceName ? ` · ${escapeHtml(workspace.sourceName)}` : ''}</p></div>
      <button class="workspace-menu" type="button" data-action="edit-workspace" data-id="${escapeHtml(workspace.id)}" aria-label="Edit ${escapeHtml(workspace.name)}">${icon('more')}</button>
    </div>
    <p class="workspace-card-desc">${nativeHost ? (workspace.appExeRelative ? 'Copied into a dedicated local package and mounted read-only at launch.' : 'Choose a portable app folder to make this workspace launchable.') : 'A saved local setup. Apps are not detected or launched by this browser preview.'}</p>
    <div class="workspace-badges">${nativeHost ? `<span class="badge">${icon('shield')} Disposable Sandbox</span><span class="badge soft-gray">Network off</span>` : `<span class="badge">${icon('shield')} ${ruleCount} privacy rules</span><span class="badge soft-gray">${escapeHtml(capitalize(workspace.preset || 'custom'))} baseline</span>`}</div>
    <div class="workspace-card-footer"><span class="workspace-status ${nativeHost && workspace.appExeRelative && hostStatus?.available ? 'ready' : ''}"><span class="status-dot"></span> ${nativeHost ? (workspace.appExeRelative ? (hostStatus?.available ? 'Sandbox detected' : 'Sandbox setup needed') : 'App package needed') : 'Not running'}</span><button class="card-link" type="button" data-action="open-workspace" data-id="${escapeHtml(workspace.id)}">Details ${icon('chevronRight')}</button></div>
  </article>`;
}

function renderWorkspaces() {
  return `<div class="page-intro"><div><h2>App workspaces</h2><p>${nativeHost ? 'Run supported portable apps in fresh Windows Sandbox sessions. App packages are copied locally and mounted read-only.' : 'Keep a separate profile for each app. The browser preview saves setup preferences only; it cannot run a Windows isolation boundary.'}</p></div><button type="button" class="button button-primary" data-action="create-workspace">${icon('plus')} New workspace</button></div>
    <div class="toolbar"><label class="search-field">${icon('search')}<input id="workspace-search" type="search" placeholder="Search workspace profiles" aria-label="Search workspace profiles"></label><span class="filter-pill">${icon('lock')} Stored locally</span><span class="filter-pill">${icon('layers')} ${state.workspaces.length} profiles</span></div>
    ${state.workspaces.length ? `<div class="workspace-list-grid" id="workspace-grid">${state.workspaces.map(renderWorkspaceCard).join('')}</div>` : `<div class="empty-state"><div class="empty-state-icon">${icon('layers')}</div><h3>No workspace profiles yet</h3><p>${nativeHost ? 'Choose a dedicated folder containing a portable app and its executable. Haven will make a private local copy for read-only use in Windows Sandbox.' : 'Add an app name and choose a privacy baseline. This preview saves the setup only and cannot run an executable.'}</p><button type="button" class="button button-primary" data-action="create-workspace">${icon('plus')} Create your first workspace</button></div>`}`;
}

function renderWorkspaceDetail(workspace) {
  const color = safeColor(workspace.color);
  const nativeBoundaries = [
    { title: 'Host folders & contacts', detail: 'No personal folders are configured; only the copied app package is mapped read-only.', icon: 'folder', status: 'Restricted' },
    { title: 'Network access', detail: 'Networking is set to disabled in the generated .wsb profile.', icon: 'network', status: 'Off in profile' },
    { title: 'Clipboard sharing', detail: 'Clipboard redirection is set to disabled in the generated .wsb profile.', icon: 'clipboard', status: 'Off in profile' },
    { title: 'Camera & microphone', detail: 'Video and audio input redirection are set to disabled in the profile.', icon: 'camera', status: 'Off in profile' },
    { title: 'Printer & virtual GPU', detail: 'Printer redirection and vGPU are set to disabled in the profile.', icon: 'device', status: 'Off in profile' },
  ];
  const rows = nativeHost
    ? nativeBoundaries.map((item) => `<div class="rule-row"><span class="rule-row-icon">${icon(item.icon)}</span><div class="rule-row-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.detail)}</span></div><span class="badge">${escapeHtml(item.status)}</span></div>`).join('')
    : CONTROL_DEFS.map((control) => {
      const blocked = Boolean(workspace.rules?.[control.id]);
      return `<div class="rule-row"><span class="rule-row-icon">${icon(control.icon)}</span><div class="rule-row-copy"><strong>${escapeHtml(control.title)}</strong><span>${escapeHtml(control.detail)}</span></div><span class="badge ${blocked ? '' : 'soft-gray'}">${blocked ? 'Block' : 'Allow'}</span></div>`;
    }).join('');
  const readyForLaunch = Boolean(nativeHost && hostStatus?.available && workspace.appExeRelative);
  const notice = nativeHost
    ? workspace.appExeRelative
      ? (hostStatus?.available
        ? `<div class="setup-callout success">${icon('checkCircle')}<div><strong>Windows Sandbox executable detected</strong><p>Launch will request a fresh guest, mapping Haven’s app copy read-only with strict .wsb settings. Guest changes are discarded when Sandbox closes; Windows may still reject a profile if a requirement is missing.</p></div></div>`
        : `<div class="setup-callout">${icon('warning')}<div><strong>Enable Windows Sandbox before launch</strong><p>Open Windows Features, enable “Windows Sandbox”, restart, then return here. No host identifiers are changed.</p></div></div>`)
      : `<div class="setup-callout">${icon('warning')}<div><strong>Add a portable app package</strong><p>This first build supports dedicated portable app folders only. Installed programs that depend on registry entries or services are not cloned automatically.</p></div></div>`
    : `<div class="setup-callout">${icon('warning')}<div><strong>Windows isolation is not connected</strong><p>This profile is stored in your browser. No app has been copied, launched, or blocked. Use the packaged Windows app for real Sandbox sessions.</p></div></div>`;
  const identityCopy = nativeHost
    ? 'Windows Sandbox supplies a guest-visible virtual environment. Haven does not rewrite the host machine ID, serials, or MAC address, and cannot guarantee every app fingerprint is hidden.'
    : 'The intended model is a guest-visible virtual identity inside isolation while keeping this PC’s actual Windows details untouched.';
  return `<button type="button" class="detail-back" data-action="back-workspaces">${icon('back')} Back to workspaces</button>
    <div class="detail-heading"><span class="app-glyph large" style="background:${color};color:#183a2f">${icon(appIcon(workspace.appName))}</span><div class="detail-heading-copy"><h2>${escapeHtml(workspace.name)}</h2><p>${escapeHtml(workspace.appName)}${workspace.sourceName ? ` · ${escapeHtml(workspace.sourceName)}` : ''}</p></div><div class="detail-actions"><button type="button" class="button button-secondary" data-action="edit-workspace" data-id="${escapeHtml(workspace.id)}">${icon('edit')} Edit profile</button><button type="button" class="button button-danger" data-action="delete-workspace" data-id="${escapeHtml(workspace.id)}">${icon('trash')} Delete</button><button type="button" class="button button-primary" data-action="launch-workspace" ${nativeHost && !readyForLaunch ? 'disabled' : ''}>${icon('arrow')} Launch isolated</button></div></div>
    <div class="detail-layout"><section class="panel panel-pad"><div class="panel-heading"><div><h3>${nativeHost ? 'Sandbox profile controls' : 'Workspace privacy preferences'}</h3><p>${nativeHost ? 'Settings written into the .wsb file; Windows must accept it for them to apply.' : 'Preview preferences only; not enforced on Windows.'}</p></div><span class="badge ${nativeHost ? '' : 'soft-gray'}">${nativeHost ? 'Strict · disposable' : `${escapeHtml(capitalize(workspace.preset || 'custom'))} baseline`}</span></div>${notice}<div class="rule-list">${rows}</div></section>
      <aside class="panel identity-panel"><div class="identity-panel-visual"><span class="identity-panel-badge">${icon('device')}</span></div><div class="identity-panel-body"><h3>${nativeHost ? 'Sandbox guest identity' : 'Guest identity boundary'}</h3><p>${escapeHtml(identityCopy)}</p><div class="identity-fact"><span>Host device identity</span><strong>Untouched</strong></div><div class="identity-fact"><span>Guest device identity</span><strong class="neutral">Sandbox-managed</strong></div><div class="identity-fact"><span>Workspace persistence</span><strong class="neutral">Reset on close</strong></div></div></aside>
    </div>`;
}

function renderWindowsPrivacy() {
  const policies = [
    { title: 'Host folders & contacts', detail: 'The generated profile maps only Haven’s dedicated app-package copy, read-only; it does not map personal folders.', icon: 'folder', status: 'Read-only' },
    { title: 'Network access', detail: 'Networking is written as disabled in the generated .wsb profile.', icon: 'network', status: 'Off in profile' },
    { title: 'Clipboard', detail: 'Clipboard redirection is written as disabled in the generated .wsb profile.', icon: 'clipboard', status: 'Off in profile' },
    { title: 'Camera & microphone', detail: 'Video and audio input redirection are written as disabled in the profile.', icon: 'camera', status: 'Off in profile' },
    { title: 'Printer & virtual GPU', detail: 'Printer redirection and vGPU are written as disabled in the profile.', icon: 'device', status: 'Off in profile' },
    { title: 'Location & full fingerprint masking', detail: 'Not individually controlled by this Sandbox profile; Haven does not promise these are hidden.', icon: 'pin', status: 'Not guaranteed' },
  ];
  const items = policies.map((policy) => `<div class="privacy-control"><span class="privacy-control-icon">${icon(policy.icon)}</span><div class="privacy-control-copy"><strong>${escapeHtml(policy.title)}</strong><span>${escapeHtml(policy.detail)}</span></div><span class="badge ${policy.status === 'Not guaranteed' ? 'sample' : ''}">${escapeHtml(policy.status)}</span></div>`).join('');
  return `<div class="page-intro"><div><h2>Privacy rules</h2><p>Haven writes a strict Windows Sandbox profile for each launch; Windows must accept it for those settings to take effect. There are no host-wide identifier changes or “spoof all” switches.</p></div><button type="button" class="button button-secondary" data-action="check-sandbox">${icon('activity')} Check Sandbox</button></div>
    <section class="privacy-hero"><span class="privacy-hero-icon">${icon('shield')}</span><div class="privacy-hero-copy"><h3>${hostStatus?.available ? 'Strict Sandbox profile generated' : 'Sandbox feature required'}</h3><p>Haven writes a .wsb profile that maps the app copy read-only and requests disabled network, clipboard, microphone, camera, printer, and vGPU redirection. Windows must accept the profile for those settings to apply; the guest is disposable.</p></div></section>
    <div class="privacy-layout"><section class="panel privacy-controls"><div class="panel-heading"><div><h3>Written into the launch profile</h3><p>Windows Sandbox must accept the generated .wsb settings for them to take effect.</p></div><span class="badge">${hostStatus?.available ? 'Detected' : 'Not active'}</span></div>${items}<div class="tiny-preview-note">Location and some app-readable hardware attributes cannot be reliably masked by this starter. A virtual guest identity is not an anonymity guarantee.</div></section>
      <aside class="panel identity-panel"><div class="identity-panel-visual"><span class="identity-panel-badge">${icon('device')}</span></div><div class="identity-panel-body"><h3>Host identity stays intact</h3><p>Windows Sandbox presents a guest environment. This app does not alter the real machine GUID, serial numbers, MAC address, or Windows registry on your laptops.</p><div class="identity-fact"><span>Host Windows details</span><strong>Unchanged</strong></div><div class="identity-fact"><span>Guest identity</span><strong class="neutral">Sandbox-managed</strong></div><div class="identity-fact"><span>Per-app persistence</span><strong class="neutral">Reset on close</strong></div></div></aside>
    </div>`;
}

function renderPrivacy() {
  if (nativeHost) return renderWindowsPrivacy();
  const controls = CONTROL_DEFS.map((control) => {
    const blocked = Boolean(state.globalRules[control.id]);
    return `<div class="privacy-control"><span class="privacy-control-icon">${icon(control.icon)}</span><div class="privacy-control-copy"><strong>${escapeHtml(control.title)}</strong><span>${escapeHtml(control.detail)} <b id="preference-status-${control.id}">Saved preference: ${blocked ? 'Block' : 'Allow'}.</b></span></div><label class="toggle-control" aria-label="Set ${escapeHtml(control.title)} to ${blocked ? 'blocked' : 'allowed'}"><input type="checkbox" data-rule="${control.id}" ${blocked ? 'checked' : ''}><span class="toggle-track"></span></label></div>`;
  }).join('');
  return `<div class="page-intro"><div><h2>Privacy rules</h2><p>Choose the boundaries each workspace should request. The future Windows host layer must enforce them; this preview only saves your preferences.</p></div></div>
    <section class="privacy-hero"><span class="privacy-hero-icon">${icon('shield')}</span><div class="privacy-hero-copy"><h3>Real privacy needs a real boundary</h3><p>Ordinary Windows apps can often reach data available to the signed-in user. Haven is being designed to use an <strong>isolated guest environment</strong> for stronger separation. These controls are not security controls until that Windows backend exists.</p></div></section>
    <div class="preset-row" style="margin-top:16px"><span class="preset-label">New workspace baseline</span><button type="button" class="preset-button ${state.preset === 'strict' ? 'is-selected' : ''}" data-action="apply-preset" data-preset="strict">${icon('shield')} Strict</button><button type="button" class="preset-button ${state.preset === 'balanced' ? 'is-selected' : ''}" data-action="apply-preset" data-preset="balanced">${icon('spark')} Balanced</button><button type="button" class="preset-button ${state.preset === 'custom' ? 'is-selected' : ''}" data-action="apply-preset" data-preset="custom">Custom</button></div>
    <div class="privacy-layout"><section class="panel privacy-controls"><div class="panel-heading"><div><h3>Default workspace boundaries</h3><p>Enabled means “request that this resource is blocked”.</p></div><span class="badge sample">Preference only</span></div>${controls}<div class="tiny-preview-note">Changing a switch updates only the local preview profile. It does not revoke Windows permissions or stop a running process.</div></section>
      <aside class="panel identity-panel"><div class="identity-panel-visual"><span class="identity-panel-badge">${icon('device')}</span></div><div class="identity-panel-body"><h3>Windows identity, safely scoped</h3><p>We will not rewrite the host registry, machine GUID, firmware serials, or physical network identity. The plan is to virtualize what an app can observe inside its workspace.</p><div class="identity-fact"><span>Physical PC identifiers</span><strong>Never edited here</strong></div><div class="identity-fact"><span>Workspace device identity</span><strong class="neutral">VM-dependent</strong></div><div class="identity-fact"><span>Masking guarantee</span><strong class="neutral">Not available yet</strong></div></div></aside>
    </div>`;
}

function renderActivity() {
  const items = state.activity;
  return `<div class="page-intro"><div><h2>Local activity</h2><p>${nativeHost ? 'A local history of workspace changes stored on this PC. It is not sent to a service.' : 'A small on-device history of changes made in this preview. It is stored in this browser and is not sent to a service.'}</p></div><span class="filter-pill">${icon('lock')} Local history</span></div>
    <section class="panel panel-pad"><div class="panel-heading"><div><h3>Recent changes</h3><p>Workspace setup and privacy preference updates.</p></div><span class="badge soft-gray">${items.length} events</span></div>
    ${items.length ? `<div class="activity-list">${items.map((item) => `<div class="activity-item"><span class="activity-icon">${icon(/privacy|rule|preset/i.test(item.title) ? 'shield' : 'layers')}</span><div class="activity-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.detail)}</span></div><time class="activity-time" datetime="${escapeHtml(item.at)}">${timeLabel(item.at)}</time></div>`).join('')}</div>` : `<div class="empty-state"><div class="empty-state-icon">${icon('activity')}</div><h3>No local changes yet</h3><p>When you create a workspace or change a privacy preference, the action will appear here. Haven does not record what apps do inside Windows Sandbox.</p></div>`}
    </section>`;
}

function renderWindowsSettings() {
  return `<div class="page-intro"><div><h2>Windows app & data</h2><p>Haven keeps its workspace copies on this PC and uses Windows Sandbox as the disposable boundary.</p></div></div>
    <div class="settings-grid"><section class="panel panel-pad"><div class="panel-heading"><div><h3>Local workspace data</h3><p>Profiles and copied portable app packages live in the Haven folder under your Windows Local App Data.</p></div><span class="badge">${icon('lock')} This PC only</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Original app folder</strong><span>Never modified. Haven makes a separate copy for the guest.</span></div><span class="settings-value">Unchanged</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Sandbox app package</strong><span>Mounted read-only. Delete a workspace to remove Haven’s copy.</span></div><span class="settings-value">Read-only</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Guest app data</strong><span>Windows Sandbox discards it when its window closes.</span></div><span class="settings-value">Disposable</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Clear all workspace data</strong><span>Remove profile settings and Haven’s copied app packages from this PC.</span></div><button type="button" class="button button-danger" data-action="clear-data">${icon('trash')} Clear</button></div>
    </section>
    <aside class="panel panel-pad"><div class="panel-heading"><div><h3>Windows Sandbox</h3><p>${escapeHtml(hostStatus?.message || 'Checking feature status.')}</p></div><span class="badge ${hostStatus?.available ? '' : 'sample'}">${hostStatus?.available ? 'Detected' : 'Not ready'}</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Isolation</strong><span>Fresh Windows guest for every launch, network disabled by default.</span></div><span class="settings-value">Strict</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>App support</strong><span>Portable app folders only. Installed applications with services or registry dependencies are not cloned.</span></div><span class="settings-value">Limited</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Enable or verify</strong><span>Windows Features → Windows Sandbox; a restart may be required.</span></div><button type="button" class="button button-secondary" data-action="open-windows-features">${icon('settings')} Open</button></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Device identity</strong><span>Host identifiers remain unchanged; guest hardware values are Sandbox-managed.</span></div><span class="settings-value">No host spoofing</span></div>
    </aside></div>`;
}

function renderSettings() {
  if (nativeHost) return renderWindowsSettings();
  return `<div class="page-intro"><div><h2>Settings & data</h2><p>Haven is local-first by design. Manage the preview data saved in this browser.</p></div></div>
    <div class="settings-grid"><section class="panel panel-pad"><div class="panel-heading"><div><h3>Local preview data</h3><p>Profile labels, colors, privacy preferences, and this small activity history.</p></div><span class="badge">${icon('lock')} Browser storage</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Sync and telemetry</strong><span>This prototype has no account, analytics, or cloud sync.</span></div><span class="settings-value">Off</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Stored profiles</strong><span>${state.workspaces.length} workspace profile${state.workspaces.length === 1 ? '' : 's'} saved locally.</span></div><span class="settings-value">Local</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Export configuration</strong><span>Download profile names, icon colors, and requested privacy rules as JSON.</span></div><button type="button" class="button button-secondary" data-action="export-data">${icon('download')} Export</button></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Clear preview data</strong><span>Remove all locally saved profiles and activity from this browser.</span></div><button type="button" class="button button-danger" data-action="clear-data">${icon('trash')} Clear</button></div>
    </section>
    <aside class="panel panel-pad"><div class="panel-heading"><div><h3>Windows integration</h3><p>What the eventual desktop build still needs.</p></div><span class="badge sample">Not connected</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Isolation engine</strong><span>Windows Sandbox or a managed virtual machine.</span></div><span class="settings-value" style="color:#a07836">Planned</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>App discovery</strong><span>Find supported installers without copying arbitrary program folders.</span></div><span class="settings-value" style="color:#a07836">Planned</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Guest device identity</strong><span>Virtualized per workspace; no host-wide identifier edits.</span></div><span class="settings-value" style="color:#a07836">Planned</span></div>
      <div class="settings-row"><div class="settings-row-copy"><strong>Enforced permissions</strong><span>Resource and network boundaries validated by the Windows host.</span></div><span class="settings-value" style="color:#a07836">Planned</span></div>
    </aside></div>`;
}

function capitalize(value) {
  const text = String(value || 'custom');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function openModal(markup) {
  modalRoot.innerHTML = markup;
  document.body.classList.add('has-modal');
  const focusTarget = modalRoot.querySelector('input:not([type="hidden"]), button, select');
  setTimeout(() => focusTarget?.focus(), 30);
}
function closeModal() {
  modalRoot.innerHTML = '';
  document.body.classList.remove('has-modal');
}
function showWorkspaceModal(existing = null, template = null) {
  selectedAppPackage = null;
  const workspace = existing || {};
  const defaultName = template?.name || '';
  const defaultApp = template?.appName || '';
  const selectedPreset = workspace.preset || template?.preset || state.preset || 'strict';
  const editing = Boolean(existing);
  openModal(`<div class="modal-backdrop" data-action="backdrop-close"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="workspace-modal-title"><form id="workspace-form" data-id="${escapeHtml(workspace.id || '')}">
    <div class="modal-header"><span class="app-glyph">${icon(editing ? 'edit' : 'layers')}</span><div class="modal-heading"><h2 id="workspace-modal-title">${editing ? 'Edit workspace profile' : 'Create a workspace profile'}</h2><p>${editing ? 'Update the local label, source note, or launcher color.' : 'Set up the profile and choose its requested privacy baseline.'}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="Close">${icon('close')}</button></div>
    <div class="modal-body"><div class="form-grid">
      <div class="form-field"><label for="workspace-name">Workspace name</label><input id="workspace-name" name="workspaceName" maxlength="50" required placeholder="e.g. Research room" value="${escapeHtml(workspace.name || defaultName)}"></div>
      <div class="form-field"><label for="app-name">App name</label><input id="app-name" name="appName" maxlength="60" required placeholder="e.g. Web browser" value="${escapeHtml(workspace.appName || defaultApp)}"></div>
      <div class="form-field full"><label for="source-name">${nativeHost ? 'Portable app package' : 'App source note'} ${nativeHost ? '' : '<span class="form-hint">(optional)</span>'}</label><div class="source-picker"><input id="source-name" name="sourceName" maxlength="100" placeholder="${nativeHost ? 'Choose a dedicated app folder and its .exe' : 'e.g. Portable app or installer name'}" value="${escapeHtml(workspace.sourceName || '')}"><input id="source-file" class="hidden" type="file" accept=".exe"><button type="button" class="button button-secondary" data-action="select-portable-app">${icon('folder')} ${nativeHost ? 'Choose app' : 'Browse .exe'}</button></div><span class="form-hint">${nativeHost ? 'Choose a dedicated folder containing only the portable app, then select its .exe. Haven copies it locally and mounts that copy read-only.' : 'Preview mode stores only a label. The file is not read, uploaded, copied, or launched.'}</span></div>
      ${nativeHost ? `<div class="form-field"><label>Isolation mode</label><div class="readonly-setting">${icon('shield')} <span>Strict · disposable Sandbox</span></div><span class="form-hint">Network, clipboard, camera/mic, printer and vGPU off. Guest changes reset on close.</span><input type="hidden" name="preset" value="strict"></div>` : `<div class="form-field"><label for="workspace-preset">Privacy baseline</label><select id="workspace-preset" name="preset"><option value="strict" ${selectedPreset === 'strict' ? 'selected' : ''}>Strict · block by default</option><option value="balanced" ${selectedPreset === 'balanced' ? 'selected' : ''}>Balanced · allow network</option></select></div>`}
      <div class="form-field"><label>Launcher icon color</label><div class="color-field"><input type="color" name="color" value="${safeColor(workspace.color || template?.color || '#cce6d1')}" aria-label="Launcher icon color"><span>Customize this profile's icon</span></div></div>
    </div><div class="modal-note">${icon('warning')}<span>${nativeHost ? 'Choose a dedicated folder containing only the portable app files. Haven copies that folder into its local data directory, mounts the copy read-only, and never modifies the original. Do not select Documents, Downloads, or a folder containing personal files.' : 'This browser preview cannot clone a Windows app or enforce isolation. It only saves a local workspace plan.'}</span></div></div>
    <div class="modal-footer"><button type="button" class="button button-secondary" data-action="close-modal">Cancel</button><button type="submit" class="button button-primary">${icon(editing ? 'check' : 'plus')} ${editing ? 'Save changes' : 'Save profile'}</button></div>
    </form></section></div>`);
}
function showInfoModal() {
  openModal(`<div class="modal-backdrop" data-action="backdrop-close"><section class="modal modal-small" role="dialog" aria-modal="true" aria-labelledby="info-title"><div class="modal-header"><span class="privacy-hero-icon">${icon('shield')}</span><div class="modal-heading"><h2 id="info-title">Isolation first. Host untouched.</h2><p>The security model Haven is being designed around.</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="Close">${icon('close')}</button></div>
    <div class="modal-body"><div class="info-steps">
      <div class="info-step"><span class="step-number">01</span><div><strong>Give each supported app its own workspace</strong><p>A Windows Sandbox or virtual machine is a stronger boundary than simply copying an app folder or changing its shortcut.</p></div></div>
      <div class="info-step"><span class="step-number">02</span><div><strong>Keep the guest identity separate</strong><p>Apps should see virtual guest hardware where the platform provides it. This preview does not alter the host's machine ID, serials, MAC address, or registry.</p></div></div>
      <div class="info-step"><span class="step-number">03</span><div><strong>Enforce access at the Windows boundary</strong><p>Files, sensors, clipboard, and network controls must be applied and verified by a native Windows component before they can be called protection.</p></div></div>
    </div><div class="modal-note">${icon('info')}<span>There is no universal “PC IMEI”. Virtual machines expose their own mix of identifiers, and some identifiers cannot be reliably masked. Haven should report exactly what is isolated rather than promise total anonymity.</span></div></div>
    <div class="modal-footer"><button type="button" class="button button-primary" data-action="close-modal">Got it</button></div></section></div>`);
}
function confirmAction(title, detail, action, id = '') {
  openModal(`<div class="modal-backdrop" data-action="backdrop-close"><section class="modal modal-small" role="dialog" aria-modal="true" aria-labelledby="confirm-title"><div class="modal-header"><span class="privacy-hero-icon" style="background:#fff1ef;color:#b34b42">${icon(action === 'delete-workspace-confirm' ? 'trash' : 'warning')}</span><div class="modal-heading"><h2 id="confirm-title">${escapeHtml(title)}</h2><p>${escapeHtml(detail)}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="Close">${icon('close')}</button></div><div class="modal-footer"><button type="button" class="button button-secondary" data-action="close-modal">Cancel</button><button type="button" class="button button-danger" data-action="${action}" data-id="${escapeHtml(id)}">Confirm</button></div></section></div>`);
}

function applyPreset(preset, announce = true) {
  if (preset === 'strict' || preset === 'balanced') {
    state.preset = preset;
    state.globalRules = { ...PRESETS[preset] };
  } else {
    state.preset = 'custom';
  }
  persist();
  recordActivity('Privacy baseline updated', `${capitalize(preset)} default preferences selected.`);
  render();
  if (announce) showToast(`${capitalize(preset)} preferences saved locally. They are not enforced by Windows in this preview.`, 'warning');
}

async function createOrUpdateWorkspace(form) {
  const data = new FormData(form);
  const name = String(data.get('workspaceName') || '').trim();
  const appName = String(data.get('appName') || '').trim();
  const requestedId = form.dataset.id;
  const existing = requestedId ? state.workspaces.find((entry) => entry.id === requestedId) : null;
  if (!name || !appName) return;
  const id = existing?.id || (crypto.randomUUID?.() || `profile-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
  const preset = String(data.get('preset') || 'strict') === 'balanced' ? 'balanced' : 'strict';
  let appExeRelative = existing?.appExeRelative || null;
  let sourceName = String(data.get('sourceName') || '').trim();

  if (nativeHost && selectedAppPackage?.token) {
    const copied = await nativeHost.createWorkspace({ id, token: selectedAppPackage.token });
    if (copied?.error) {
      showToast(copied.error, 'warning');
      return;
    }
    appExeRelative = copied.executableRelative;
    sourceName = `${copied.folderName} · ${copied.executableName}`;
  } else if (nativeHost && !appExeRelative) {
    showToast('Choose a dedicated portable app folder and its .exe before saving.', 'warning');
    return;
  }

  const next = {
    id,
    name,
    appName,
    sourceName,
    color: safeColor(String(data.get('color') || '#cce6d1')),
    preset,
    rules: existing?.rules && existing.preset === preset ? { ...existing.rules } : { ...PRESETS[preset] },
    ...(appExeRelative ? { appExeRelative } : {}),
    updatedAt: new Date().toISOString(),
  };
  if (existing) {
    state.workspaces = state.workspaces.map((entry) => entry.id === existing.id ? next : entry);
    recordActivity('Workspace profile updated', nativeHost ? `${name} was updated on this PC.` : `${name} was updated in local preview storage.`);
  } else {
    state.workspaces.unshift(next);
    recordActivity('Workspace profile created', nativeHost ? `${name} was copied into a local, read-only Sandbox package.` : `${name} was saved as a local preview setup. No app was copied or launched.`);
  }
  selectedAppPackage = null;
  activeWorkspaceId = next.id;
  currentPage = 'detail';
  closeModal();
  render();
  showToast(nativeHost ? 'Workspace package saved. Launch uses a fresh Sandbox; guest changes reset on close.' : 'Profile saved locally. No app was copied or launched.', nativeHost ? 'success' : 'warning');
}
function exportConfiguration() {
  const exportObject = {
    product: 'Haven privacy workspace preview',
    formatVersion: 1,
    exportedAt: new Date().toISOString(),
    note: 'Preferences only. This file does not contain apps and does not configure Windows isolation.',
    globalRules: state.globalRules,
    preset: state.preset,
    workspaces: state.workspaces.map(({ id, name, appName, sourceName, color, preset, rules }) => ({ id, name, appName, sourceName, color, preset, rules })),
  };
  const blob = new Blob([JSON.stringify(exportObject, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'haven-workspace-preferences.json';
  anchor.click();
  URL.revokeObjectURL(url);
  showToast('Local preference file exported. It contains no app binaries.');
}
async function resetPreviewData() {
  let cleanupFailed = false;
  if (nativeHost) {
    for (const workspace of state.workspaces) {
      const result = await nativeHost.deleteWorkspace({ id: workspace.id });
      if (result?.error) cleanupFailed = true;
    }
  }
  state = freshState();
  try { localStorage.removeItem(STORE_KEY); } catch { /* storage may be unavailable */ }
  activeWorkspaceId = null;
  currentPage = 'overview';
  closeModal();
  render();
  showToast(cleanupFailed ? 'Profiles were cleared, but one or more local app copies could not be removed.' : 'Workspace profiles and their local app copies were cleared.', cleanupFailed ? 'warning' : 'success');
}
function openMobileNav() {
  document.getElementById('sidebar').classList.add('is-open');
  document.getElementById('mobile-scrim').classList.add('is-visible');
  document.getElementById('mobile-scrim').setAttribute('aria-hidden', 'false');
}
function closeMobileNav() {
  document.getElementById('sidebar').classList.remove('is-open');
  document.getElementById('mobile-scrim').classList.remove('is-visible');
  document.getElementById('mobile-scrim').setAttribute('aria-hidden', 'true');
}
async function syncNativeStatus() {
  if (!nativeHost) return;
  document.body.classList.add('native-desktop');
  try {
    hostStatus = await nativeHost.getStatus();
  } catch {
    hostStatus = { available: false, message: 'Could not verify Windows Sandbox on this PC.' };
  }
  render();
  const banner = document.querySelector('.preview-banner');
  if (!banner) return;
  const ready = Boolean(hostStatus?.available);
  banner.classList.toggle('native-ready', ready);
  banner.innerHTML = `<span class="banner-icon">${icon(ready ? 'checkCircle' : 'warning')}</span><div><strong>${ready ? 'Windows Sandbox detected' : 'Windows Sandbox needs setup'}</strong><span>${escapeHtml(hostStatus?.message || '')} Host identifiers remain untouched.</span></div><button type="button" class="banner-link" data-action="${ready ? 'explain-isolation' : 'open-windows-features'}">${ready ? 'Isolation details' : 'Open Windows Features'} ${icon('arrowUpRight')}</button>`;
}

// Navigation is delegated so page content can be re-rendered without losing behavior.
document.addEventListener('click', async (event) => {
  const navItem = event.target.closest('[data-nav]');
  if (navItem) {
    const page = navItem.dataset.nav;
    if (PAGE_TITLES[page]) switchPage(page);
    return;
  }
  const actionTarget = event.target.closest('[data-action]');
  if (!actionTarget) return;
  const { action, id, preset, template } = actionTarget.dataset;
  if (action === 'create-workspace') showWorkspaceModal();
  else if (action === 'select-portable-app') {
    if (!nativeHost) {
      document.getElementById('source-file')?.click();
      return;
    }
    const selection = await nativeHost.selectPortableApp();
    if (selection?.canceled) return;
    if (selection?.error) {
      showToast(selection.error, 'warning');
      return;
    }
    selectedAppPackage = selection;
    const sourceInput = document.getElementById('source-name');
    const appInput = document.getElementById('app-name');
    const nameInput = document.getElementById('workspace-name');
    if (sourceInput) sourceInput.value = `${selection.folderName} · ${selection.executableName}`;
    if (appInput && !appInput.value.trim()) appInput.value = selection.appName;
    if (nameInput && !nameInput.value.trim()) nameInput.value = `${selection.appName} space`;
    showToast('Portable app selected. Haven will copy it into its private local package.');
  }
  else if (action === 'check-sandbox') {
    await syncNativeStatus();
    showToast(hostStatus?.available ? 'Windows Sandbox executable detected; launch still depends on Windows virtualization settings.' : (hostStatus?.message || 'Windows Sandbox is not ready.'), hostStatus?.available ? 'success' : 'warning');
  }
  else if (action === 'open-windows-features') {
    if (!nativeHost) showInfoModal();
    else {
      const result = await nativeHost.openWindowsFeatures();
      if (result?.error) showToast(result.error, 'warning');
      else showToast('In Windows Features, enable “Windows Sandbox”, apply the change, and restart your PC.', 'warning');
    }
  }
  else if (action === 'create-template') {
    const templates = {
      browsing: { name: 'Research room', appName: 'Web browser', preset: 'strict', color: '#c6e6d0' },
      messaging: { name: 'Personal chat', appName: 'Messaging app', preset: 'strict', color: '#eadcf7' },
      writing: { name: 'Writing desk', appName: 'Notes app', preset: 'balanced', color: '#f5e3b9' },
    };
    showWorkspaceModal(null, templates[template] || null);
  } else if (action === 'explain-isolation') showInfoModal();
  else if (action === 'close-modal' || action === 'backdrop-close') {
    if (action === 'close-modal' || event.target === actionTarget) closeModal();
  } else if (action === 'open-workspace') {
    activeWorkspaceId = id;
    currentPage = 'detail';
    render();
    content.focus({ preventScroll: true });
  } else if (action === 'back-workspaces') switchPage('workspaces');
  else if (action === 'edit-workspace') {
    const workspace = state.workspaces.find((entry) => entry.id === id);
    if (workspace) showWorkspaceModal(workspace);
  } else if (action === 'launch-workspace') {
    const workspace = state.workspaces.find((entry) => entry.id === activeWorkspaceId);
    if (!workspace?.appExeRelative) {
      showToast('Choose a portable app package before launching this workspace.', 'warning');
    } else if (nativeHost) {
      const result = await nativeHost.launchWorkspace({ id: workspace.id, executableRelative: workspace.appExeRelative });
      if (result?.error) showToast(result.error, 'warning');
      else showToast('Sandbox launch request sent. Check the Windows Sandbox window; guest changes reset when it closes.');
    } else showToast('No Windows isolation engine is connected in this browser preview.', 'warning');
  } else if (action === 'apply-preset') applyPreset(preset);
  else if (action === 'delete-workspace') {
    const workspace = state.workspaces.find((entry) => entry.id === id);
    if (workspace) confirmAction('Delete this profile?', `${workspace.name} and its local app package will be removed from this PC.${nativeHost ? ' Close its Sandbox session first if it is still running.' : ''}`, 'delete-workspace-confirm', workspace.id);
  } else if (action === 'delete-workspace-confirm') {
    const workspace = state.workspaces.find((entry) => entry.id === id);
    if (nativeHost) {
      const result = await nativeHost.deleteWorkspace({ id });
      if (result?.error) {
        showToast(result.error, 'warning');
        return;
      }
    }
    state.workspaces = state.workspaces.filter((entry) => entry.id !== id);
    recordActivity('Workspace profile deleted', `${workspace?.name || 'A profile'} was removed from local storage.`);
    closeModal();
    currentPage = 'workspaces';
    activeWorkspaceId = null;
    render();
    showToast('Workspace profile and copied app package deleted.');
  } else if (action === 'export-data') exportConfiguration();
  else if (action === 'clear-data') confirmAction('Clear all local data?', `Remove saved workspace profiles, privacy preferences, and Haven’s copied app packages from this PC.${nativeHost ? ' Close all running Sandbox sessions first.' : ''}`, 'clear-data-confirm');
  else if (action === 'clear-data-confirm') await resetPreviewData();
});

document.addEventListener('submit', async (event) => {
  if (event.target.id === 'workspace-form') {
    event.preventDefault();
    await createOrUpdateWorkspace(event.target);
  }
});

document.addEventListener('change', (event) => {
  const input = event.target;
  if (input.matches('input[data-rule]')) {
    const id = input.dataset.rule;
    state.globalRules[id] = input.checked;
    const matchesStrict = Object.keys(PRESETS.strict).every((key) => state.globalRules[key] === PRESETS.strict[key]);
    const matchesBalanced = Object.keys(PRESETS.balanced).every((key) => state.globalRules[key] === PRESETS.balanced[key]);
    state.preset = matchesStrict ? 'strict' : matchesBalanced ? 'balanced' : 'custom';
    persist();
    recordActivity('Privacy preference changed', `${CONTROL_DEFS.find((control) => control.id === id)?.title || id}: ${input.checked ? 'Block' : 'Allow'} requested.`);
    const status = document.getElementById(`preference-status-${id}`);
    if (status) status.textContent = `Saved preference: ${input.checked ? 'Block' : 'Allow'}.`;
    document.querySelectorAll('[data-action="apply-preset"]').forEach((button) => button.classList.toggle('is-selected', button.dataset.preset === state.preset));
    input.closest('.toggle-control')?.setAttribute('aria-label', `Set ${id} to ${input.checked ? 'blocked' : 'allowed'}`);
    showToast('Preference saved in this browser only. Windows is unchanged.', 'warning');
  }
  if (input.id === 'source-file' && input.files?.[0]) {
    const field = document.getElementById('source-name');
    if (field) field.value = input.files[0].name;
    showToast('Only the filename is used. The selected file was not read or uploaded.', 'warning');
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'workspace-search') {
    const query = event.target.value.trim().toLocaleLowerCase();
    document.querySelectorAll('#workspace-grid .workspace-card').forEach((card) => {
      card.classList.toggle('hidden', !card.textContent.toLocaleLowerCase().includes(query));
    });
  }
});

document.getElementById('mobile-menu').addEventListener('click', openMobileNav);
document.getElementById('mobile-scrim').addEventListener('click', closeMobileNav);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
    closeMobileNav();
  }
});

render();
if (nativeHost) void syncNativeStatus();
