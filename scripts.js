// YouTube Favs — side panel logic
// Storage = fonte da verdade. data/channels.json é seed na primeira execução.

const STATE_KEY = "state";
const LEGACY_ORDER_KEY = "order";
const THUMB_CACHE_KEY = "thumbCache";
const THUMB_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 dias
const DATA_URL = chrome.runtime.getURL("data/channels.json");

const $folders = document.getElementById("folders");
const $loading = document.getElementById("loading");
const $themeToggle = document.getElementById("theme-toggle");
const $editToggle = document.getElementById("edit-toggle");
const $editbar = document.getElementById("editbar");
const $addForm = document.getElementById("add-form");
const $addFolderSelect = document.getElementById("add-folder");
const $addFolderForm = document.getElementById("add-folder-form");
const $tabChannel = document.getElementById("tab-channel");
const $tabFolder = document.getElementById("tab-folder");
const $collapseBar = document.getElementById("collapse-bar");
const $expandAll = document.getElementById("expand-all");
const $collapseAll = document.getElementById("collapse-all");
const $ioToggle = document.getElementById("io-toggle");
const $ioMenu = document.getElementById("io-menu");
const $ioDownload = document.getElementById("io-download");
const $ioUpload = document.getElementById("io-upload");
const $ioFile = document.getElementById("io-file");
const folderTpl = document.getElementById("folder-tpl");
const cardTpl = document.getElementById("card-tpl");

const THEME_STORAGE_KEY = "ytfavs:theme";

let state = { folders: [] };
let editMode = false;

// ===== Storage =====

function getStorage(keys) {
  return new Promise((resolve) => chrome.storage.local.get(keys, resolve));
}

function setStorage(obj) {
  return new Promise((resolve) => chrome.storage.local.set(obj, resolve));
}

function removeStorage(keys) {
  return new Promise((resolve) => chrome.storage.local.remove(keys, resolve));
}

async function loadBaseSeed() {
  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error(`Falha ao carregar channels.json: ${res.status}`);
  return res.json();
}

function applyLegacyOrder(base, override) {
  if (!override) return base.folders;
  const folderById = new Map(base.folders.map((f) => [f.id, f]));
  const ordered = [];
  const seen = new Set();
  for (const fid of override.folderOrder || []) {
    const f = folderById.get(fid);
    if (f) {
      ordered.push(f);
      seen.add(fid);
    }
  }
  for (const f of base.folders) {
    if (!seen.has(f.id)) ordered.push(f);
  }
  return ordered.map((f) => {
    const savedIds = override.channelOrder?.[f.id] || [];
    const chById = new Map(f.channels.map((c) => [c.id, c]));
    const out = [];
    const s = new Set();
    for (const cid of savedIds) {
      const c = chById.get(cid);
      if (c) {
        out.push(c);
        s.add(cid);
      }
    }
    for (const c of f.channels) if (!s.has(c.id)) out.push(c);
    return { ...f, channels: out };
  });
}

async function initState() {
  const stored = await getStorage([STATE_KEY, LEGACY_ORDER_KEY]);
  if (stored[STATE_KEY]?.folders) {
    return stored[STATE_KEY];
  }
  const base = await loadBaseSeed();
  const folders = stored[LEGACY_ORDER_KEY]
    ? applyLegacyOrder(base, stored[LEGACY_ORDER_KEY])
    : base.folders;
  const newState = { version: 1, folders };
  await setStorage({ [STATE_KEY]: newState });
  if (stored[LEGACY_ORDER_KEY]) await removeStorage(LEGACY_ORDER_KEY);
  return newState;
}

async function saveState() {
  await setStorage({ [STATE_KEY]: { version: 1, folders: state.folders } });
}

// ===== Render =====

function render() {
  $folders.replaceChildren();
  if (state.folders.length === 0) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "Nenhuma pasta encontrada.";
    $folders.appendChild(p);
    $collapseBar.hidden = true;
    return;
  }
  for (const f of state.folders) {
    $folders.appendChild(renderFolder(f));
  }
  $collapseBar.hidden = false;
  refreshAddFolderOptions();
}

function renderFolder(folder) {
  const node = folderTpl.content.firstElementChild.cloneNode(true);
  node.dataset.folderId = folder.id;
  node.querySelector(".folder-name").textContent = folder.name;
  updateFolderCount(node, folder.channels.length);
  applyCollapsedToNode(node, !!folder.collapsed);

  const carousel = node.querySelector(".carousel");
  for (const ch of folder.channels) {
    carousel.appendChild(renderCard(folder.id, ch));
  }
  if (folder.channels.length === 0) carousel.appendChild(renderEmptyHint());

  wireCarouselNav(node);
  return node;
}

function wireCarouselNav(folderEl) {
  const carousel = folderEl.querySelector(".carousel");
  const prev = folderEl.querySelector(".carousel-nav.prev");
  const next = folderEl.querySelector(".carousel-nav.next");
  if (!carousel || !prev || !next) return;

  const update = () => {
    const max = carousel.scrollWidth - carousel.clientWidth;
    const hasOverflow = max > 1;
    prev.hidden = !hasOverflow || carousel.scrollLeft <= 1;
    next.hidden = !hasOverflow || carousel.scrollLeft >= max - 1;
  };

  const scrollBy = (dir) => {
    const step = Math.max(carousel.clientWidth * 0.85, 200);
    carousel.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  prev.addEventListener("click", () => scrollBy(-1));
  next.addEventListener("click", () => scrollBy(1));
  carousel.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(carousel);
  new MutationObserver(update).observe(carousel, { childList: true });
  // Estado inicial após o layout
  requestAnimationFrame(update);
}

function applyCollapsedToNode(folderEl, collapsed) {
  folderEl.classList.toggle("collapsed", collapsed);
  const toggleBtn = folderEl.querySelector(".folder-toggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-expanded", String(!collapsed));
    toggleBtn.setAttribute(
      "aria-label",
      collapsed ? "Expandir pasta" : "Recolher pasta"
    );
  }
}

function updateFolderCount(folderEl, count) {
  folderEl.querySelector(".folder-count").textContent = `${count}`;
}

function renderEmptyHint() {
  const p = document.createElement("p");
  p.className = "empty";
  p.textContent = "Nenhum canal nesta pasta.";
  return p;
}

function renderCard(folderId, ch) {
  const node = cardTpl.content.firstElementChild.cloneNode(true);
  node.dataset.channelId = ch.id;
  node.dataset.folderId = folderId;
  node.dataset.url = ch.channelUrl;
  node.title = ch.handle ? `${ch.name} (${ch.handle})` : ch.name;

  const thumbWrap = node.querySelector(".thumb-wrap");
  thumbWrap.replaceChildren(buildInitialAvatar(ch.name));
  loadAvatarInto(thumbWrap, ch);

  node.querySelector(".card-name").textContent = ch.name;
  node.querySelector(".card-handle").textContent = ch.handle || "";
  return node;
}

function refreshAddFolderOptions() {
  if (!$addFolderSelect) return;
  const current = $addFolderSelect.value;
  $addFolderSelect.replaceChildren();
  for (const f of state.folders) {
    const opt = document.createElement("option");
    opt.value = f.id;
    opt.textContent = f.name;
    $addFolderSelect.appendChild(opt);
  }
  if (current && state.folders.some((f) => f.id === current)) {
    $addFolderSelect.value = current;
  }
}

// ===== Avatar fetch + cache =====

async function loadAvatarInto(thumbWrap, ch) {
  let url = await getCachedThumb(ch.id);
  if (!url) {
    try {
      url = await fetchAvatarUrl(ch.channelUrl);
      if (url) await setCachedThumb(ch.id, url);
    } catch (err) {
      console.warn(`[yt-favs] avatar fetch failed for ${ch.id}:`, err);
      return;
    }
  }
  if (!url) return;
  const img = new Image();
  img.className = "thumb";
  img.alt = ch.name;
  img.referrerPolicy = "no-referrer";
  img.onload = () => thumbWrap.replaceChildren(img);
  img.onerror = () => {};
  img.src = url;
}

async function fetchAvatarUrl(channelUrl) {
  const res = await fetch(channelUrl, {
    credentials: "omit",
    headers: { "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  let m = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
  if (m) return m[1];
  m = html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
  if (m) return m[1];
  m = html.match(/<link[^>]+rel=["']image_src["'][^>]+href=["']([^"']+)["']/i);
  if (m) return m[1];
  return null;
}

async function getCachedThumb(channelId) {
  const data = await getStorage(THUMB_CACHE_KEY);
  const cache = data?.[THUMB_CACHE_KEY] || {};
  const entry = cache[channelId];
  if (entry && Date.now() - entry.ts < THUMB_TTL_MS) return entry.url;
  return null;
}

async function setCachedThumb(channelId, url) {
  const data = await getStorage(THUMB_CACHE_KEY);
  const cache = data?.[THUMB_CACHE_KEY] || {};
  cache[channelId] = { url, ts: Date.now() };
  await setStorage({ [THUMB_CACHE_KEY]: cache });
}

function buildInitialAvatar(name) {
  const div = document.createElement("div");
  div.className = "thumb thumb-fallback";
  div.textContent = (name || "?").trim().charAt(0).toUpperCase();
  return div;
}

// ===== Edit mode =====

function setEditMode(on) {
  editMode = on;
  document.body.classList.toggle("edit-mode", on);
  $editbar.hidden = !on;
  $editToggle.setAttribute("aria-pressed", String(on));
  if (!on) {
    $addForm.reset();
    $addFolderForm.reset();
  } else {
    setActiveTab("channel");
  }
}

function setActiveTab(which) {
  const channel = which === "channel";
  $tabChannel.setAttribute("aria-selected", String(channel));
  $tabFolder.setAttribute("aria-selected", String(!channel));
  $addForm.hidden = !channel;
  $addFolderForm.hidden = channel;
  if (channel) refreshAddFolderOptions();
  const target = channel ? $addForm : $addFolderForm;
  target.querySelector("input")?.focus();
}

$tabChannel.addEventListener("click", () => setActiveTab("channel"));
$tabFolder.addEventListener("click", () => setActiveTab("folder"));

$editToggle.addEventListener("click", () => setEditMode(!editMode));

// ===== Theme toggle =====

$themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch (e) {
    console.warn("[yt-favs] não consegui salvar tema:", e);
  }
});

// ===== Import / Export =====

function setIoMenuOpen(open) {
  $ioMenu.dataset.open = open ? "true" : "false";
  $ioToggle.setAttribute("aria-expanded", String(open));
}

$ioToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  setIoMenuOpen($ioMenu.dataset.open !== "true");
});

document.addEventListener("click", (e) => {
  if ($ioMenu.dataset.open !== "true") return;
  if ($ioMenu.contains(e.target) || $ioToggle.contains(e.target)) return;
  setIoMenuOpen(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $ioMenu.dataset.open === "true") setIoMenuOpen(false);
});

$ioDownload.addEventListener("click", () => {
  setIoMenuOpen(false);
  const payload = { version: 1, folders: state.folders };
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `yt-favs-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

$ioUpload.addEventListener("click", () => {
  setIoMenuOpen(false);
  $ioFile.value = ""; // permite re-selecionar o mesmo arquivo
  $ioFile.click();
});

$ioFile.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  let parsed;
  try {
    const text = await file.text();
    parsed = JSON.parse(text);
  } catch (err) {
    alert("Arquivo inválido: não é um JSON válido.\n\n" + err.message);
    return;
  }

  const validation = validateConfig(parsed);
  if (!validation.ok) {
    alert(`Arquivo inválido: ${validation.error}`);
    return;
  }

  const totalFolders = parsed.folders.length;
  const totalChannels = parsed.folders.reduce(
    (acc, f) => acc + f.channels.length,
    0
  );
  const ok = confirm(
    `Isso vai substituir TUDO pelas ${totalFolders} pasta(s) e ${totalChannels} canal(is) do arquivo "${file.name}".\n\nContinuar?`
  );
  if (!ok) return;

  state.folders = parsed.folders.map(normalizeFolder);
  await saveState();
  render();
});

function validateConfig(obj) {
  if (!obj || typeof obj !== "object") {
    return { ok: false, error: "raiz não é objeto." };
  }
  if (!Array.isArray(obj.folders)) {
    return { ok: false, error: "campo 'folders' ausente ou não é array." };
  }
  const seenFolderIds = new Set();
  for (const [i, f] of obj.folders.entries()) {
    const where = `pasta #${i + 1}`;
    if (!f || typeof f !== "object")
      return { ok: false, error: `${where}: não é objeto.` };
    if (typeof f.id !== "string" || !f.id.trim())
      return { ok: false, error: `${where}: 'id' ausente.` };
    if (seenFolderIds.has(f.id))
      return { ok: false, error: `pasta '${f.id}': id duplicado.` };
    seenFolderIds.add(f.id);
    if (typeof f.name !== "string" || !f.name.trim())
      return { ok: false, error: `pasta '${f.id}': 'name' ausente.` };
    if (!Array.isArray(f.channels))
      return {
        ok: false,
        error: `pasta '${f.id}': 'channels' ausente ou não é array.`,
      };
    const seenChannelIds = new Set();
    for (const [j, c] of f.channels.entries()) {
      const cwhere = `pasta '${f.id}', canal #${j + 1}`;
      if (!c || typeof c !== "object")
        return { ok: false, error: `${cwhere}: não é objeto.` };
      if (typeof c.id !== "string" || !c.id.trim())
        return { ok: false, error: `${cwhere}: 'id' ausente.` };
      if (seenChannelIds.has(c.id))
        return {
          ok: false,
          error: `pasta '${f.id}', canal '${c.id}': id duplicado dentro da pasta.`,
        };
      seenChannelIds.add(c.id);
      if (typeof c.name !== "string" || !c.name.trim())
        return { ok: false, error: `canal '${c.id}': 'name' ausente.` };
      if (typeof c.channelUrl !== "string" || !c.channelUrl.trim())
        return { ok: false, error: `canal '${c.id}': 'channelUrl' ausente.` };
    }
  }
  return { ok: true };
}

function normalizeFolder(f) {
  return {
    id: f.id,
    name: f.name,
    collapsed: !!f.collapsed,
    channels: f.channels.map(normalizeChannel),
  };
}

function normalizeChannel(c) {
  return {
    id: c.id,
    name: c.name,
    handle: typeof c.handle === "string" ? c.handle : "",
    channelUrl: c.channelUrl,
  };
}

// ===== Add form =====

// Auto-preenche name a partir do handle no URL (só se name estiver vazio)
$addForm.querySelector('input[name="url"]').addEventListener("input", (e) => {
  const nameInput = $addForm.querySelector('input[name="name"]');
  if (nameInput.value.trim()) return;
  const match = e.target.value.match(/youtube\.com\/@([^/?#]+)/i);
  if (match) {
    nameInput.value = match[1].charAt(0).toUpperCase() + match[1].slice(1);
  }
});

$addForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData($addForm);
  const url = String(fd.get("url") || "").trim();
  const name = String(fd.get("name") || "").trim();
  const folderId = String(fd.get("folderId") || "").trim();
  if (!url || !name || !folderId) return;

  // Deriva handle do URL se possível
  const handleMatch = url.match(/youtube\.com\/@([^/?#]+)/i);
  const handle = handleMatch ? `@${handleMatch[1]}` : "";

  // Gera ID único
  const baseId = (handleMatch ? handleMatch[1] : name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || `ch-${Date.now()}`;
  const existingIds = new Set(
    state.folders.flatMap((f) => f.channels.map((c) => c.id))
  );
  let id = baseId;
  let n = 2;
  while (existingIds.has(id)) id = `${baseId}-${n++}`;

  const folder = state.folders.find((f) => f.id === folderId);
  if (!folder) return;
  const channel = { id, name, handle, channelUrl: url };
  folder.channels.push(channel);
  await saveState();

  // Renderiza só o novo card no carrossel
  const folderEl = $folders.querySelector(
    `.folder[data-folder-id="${CSS.escape(folderId)}"]`
  );
  if (folderEl) {
    const carousel = folderEl.querySelector(".carousel");
    // Remove "Nenhum canal nesta pasta" se for o primeiro
    carousel.querySelector(".empty")?.remove();
    carousel.appendChild(renderCard(folderId, channel));
    updateFolderCount(folderEl, folder.channels.length);
  }
  $addForm.reset();
});

// ===== Add folder form =====

$addFolderForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData($addFolderForm);
  const name = String(fd.get("name") || "").trim();
  if (!name) return;

  const baseId = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || `folder-${Date.now()}`;
  const existingIds = new Set(state.folders.map((f) => f.id));
  let id = baseId;
  let n = 2;
  while (existingIds.has(id)) id = `${baseId}-${n++}`;

  const folder = { id, name, channels: [] };
  state.folders.push(folder);
  await saveState();

  // Remove o empty-state se for a primeira pasta
  $folders.querySelector(":scope > .empty")?.remove();
  $folders.appendChild(renderFolder(folder));
  refreshAddFolderOptions();
  $addFolderForm.reset();
});

// ===== Click handler (open / delete) =====

$folders.addEventListener("click", (e) => {
  const folderDeleteBtn = e.target.closest(".folder-delete");
  if (folderDeleteBtn) {
    const folderEl = folderDeleteBtn.closest(".folder");
    if (folderEl) deleteFolder(folderEl);
    return;
  }
  const folderHeader = e.target.closest(".folder-header");
  if (folderHeader) {
    const folderEl = folderHeader.closest(".folder");
    if (folderEl) toggleFolderCollapsed(folderEl);
    return;
  }
  const deleteBtn = e.target.closest(".card-delete");
  if (deleteBtn) {
    const card = deleteBtn.closest(".card");
    if (card) deleteChannel(card);
    return;
  }
  const cardBody = e.target.closest(".card-body");
  if (!cardBody) return;
  const card = cardBody.closest(".card");
  if (!card) return;
  if (card.dataset.suppressClick === "1") {
    delete card.dataset.suppressClick;
    return;
  }
  if (editMode) return; // em edit mode, clicar no card não navega
  const url = card.dataset.url;
  if (url) chrome.tabs.create({ url });
});

async function deleteFolder(folderEl) {
  const fid = folderEl.dataset.folderId;
  const folder = state.folders.find((f) => f.id === fid);
  if (!folder) return;
  const count = folder.channels.length;
  const msg =
    count > 0
      ? `Remover a pasta "${folder.name}" e seus ${count} canal(is)?`
      : `Remover a pasta "${folder.name}"?`;
  if (!confirm(msg)) return;
  state.folders = state.folders.filter((f) => f.id !== fid);
  await saveState();
  folderEl.remove();
  if (state.folders.length === 0) {
    $collapseBar.hidden = true;
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "Nenhuma pasta encontrada.";
    $folders.appendChild(p);
  }
  refreshAddFolderOptions();
}

async function deleteChannel(cardEl) {
  const folderId = cardEl.dataset.folderId;
  const channelId = cardEl.dataset.channelId;
  const folder = state.folders.find((f) => f.id === folderId);
  if (!folder) return;
  folder.channels = folder.channels.filter((c) => c.id !== channelId);
  await saveState();
  const folderEl = cardEl.closest(".folder");
  cardEl.remove();
  if (folderEl) {
    updateFolderCount(folderEl, folder.channels.length);
    if (folder.channels.length === 0) {
      folderEl.querySelector(".carousel").appendChild(renderEmptyHint());
    }
  }
}

// ===== Collapse / expand =====

async function toggleFolderCollapsed(folderEl) {
  const fid = folderEl.dataset.folderId;
  const folder = state.folders.find((f) => f.id === fid);
  if (!folder) return;
  folder.collapsed = !folder.collapsed;
  applyCollapsedToNode(folderEl, folder.collapsed);
  await saveState();
}

async function setAllCollapsed(collapsed) {
  for (const folder of state.folders) folder.collapsed = collapsed;
  for (const folderEl of $folders.querySelectorAll(".folder")) {
    applyCollapsedToNode(folderEl, collapsed);
  }
  await saveState();
}

$expandAll.addEventListener("click", () => setAllCollapsed(false));
$collapseAll.addEventListener("click", () => setAllCollapsed(true));

// ===== Drag & drop =====

let dragCtx = null;

$folders.addEventListener("dragstart", (e) => {
  const card = e.target.closest(".card");
  const folderHeader = e.target.closest(".folder-header");

  if (card && e.target.closest(".card") === card) {
    dragCtx = { type: "card", el: card, folderId: card.dataset.folderId };
    card.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", card.dataset.channelId);
    return;
  }

  if (folderHeader) {
    const folder = folderHeader.closest(".folder");
    dragCtx = { type: "folder", el: folder, folderId: folder.dataset.folderId };
    folder.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", folder.dataset.folderId);
    e.dataTransfer.setDragImage(folderHeader, 12, 12);
  }
});

$folders.addEventListener("dragend", () => {
  if (!dragCtx) return;
  dragCtx.el.classList.remove("dragging");
  clearDropHints();
  if (dragCtx.type === "card") {
    dragCtx.el.dataset.suppressClick = "1";
    const target = dragCtx.el;
    setTimeout(() => delete target.dataset.suppressClick, 50);
  }
  dragCtx = null;
});

function clearDropHints() {
  for (const el of $folders.querySelectorAll(
    ".drop-before, .drop-after, .drop-above, .drop-below"
  )) {
    el.classList.remove("drop-before", "drop-after", "drop-above", "drop-below");
  }
}

$folders.addEventListener("dragover", (e) => {
  if (!dragCtx) return;

  if (dragCtx.type === "card") {
    const carousel = e.target.closest(".carousel");
    if (!carousel) return;
    const targetFolder = carousel.closest(".folder");
    if (targetFolder.dataset.folderId !== dragCtx.folderId) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const overCard = e.target.closest(".card");
    clearDropHints();
    if (overCard && overCard !== dragCtx.el) {
      const rect = overCard.getBoundingClientRect();
      const before = e.clientX < rect.left + rect.width / 2;
      overCard.classList.add(before ? "drop-before" : "drop-after");
    }
    return;
  }

  if (dragCtx.type === "folder") {
    const overFolder = e.target.closest(".folder");
    if (!overFolder || overFolder === dragCtx.el) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const rect = overFolder.getBoundingClientRect();
    const above = e.clientY < rect.top + rect.height / 2;
    clearDropHints();
    overFolder.classList.add(above ? "drop-above" : "drop-below");
  }
});

$folders.addEventListener("drop", async (e) => {
  if (!dragCtx) return;

  if (dragCtx.type === "card") {
    const carousel = e.target.closest(".carousel");
    if (!carousel) return;
    const targetFolder = carousel.closest(".folder");
    if (targetFolder.dataset.folderId !== dragCtx.folderId) return;
    e.preventDefault();
    const overCard = e.target.closest(".card");
    if (overCard && overCard !== dragCtx.el) {
      const rect = overCard.getBoundingClientRect();
      const before = e.clientX < rect.left + rect.width / 2;
      if (before) carousel.insertBefore(dragCtx.el, overCard);
      else carousel.insertBefore(dragCtx.el, overCard.nextSibling);
    } else if (!overCard) {
      carousel.appendChild(dragCtx.el);
    }
    clearDropHints();
    syncStateFromDom();
    await saveState();
    return;
  }

  if (dragCtx.type === "folder") {
    const overFolder = e.target.closest(".folder");
    if (!overFolder || overFolder === dragCtx.el) return;
    e.preventDefault();
    const rect = overFolder.getBoundingClientRect();
    const above = e.clientY < rect.top + rect.height / 2;
    if (above) $folders.insertBefore(dragCtx.el, overFolder);
    else $folders.insertBefore(dragCtx.el, overFolder.nextSibling);
    clearDropHints();
    syncStateFromDom();
    await saveState();
  }
});

// Reordena state.folders pra refletir a ordem atual do DOM
function syncStateFromDom() {
  const folderById = new Map(state.folders.map((f) => [f.id, f]));
  const newFolders = [];
  for (const folderEl of $folders.querySelectorAll(".folder")) {
    const fid = folderEl.dataset.folderId;
    const folder = folderById.get(fid);
    if (!folder) continue;
    const channelById = new Map(folder.channels.map((c) => [c.id, c]));
    const newChannels = [];
    for (const cardEl of folderEl.querySelectorAll(".card")) {
      const cid = cardEl.dataset.channelId;
      const ch = channelById.get(cid);
      if (ch) newChannels.push(ch);
    }
    newFolders.push({ ...folder, channels: newChannels });
  }
  state.folders = newFolders;
}

// ===== Init =====

(async function init() {
  try {
    state = await initState();
    $loading?.remove();
    render();
  } catch (err) {
    console.error("[yt-favs] init failed:", err);
    if ($loading) $loading.textContent = "Erro ao carregar canais. Veja o console.";
  }
})();
