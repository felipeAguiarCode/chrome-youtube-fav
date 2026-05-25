# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Chrome Manifest V3 extension that opens a side panel listing YouTube channels grouped into folders, rendered as Netflix-style horizontal carousels. Vanilla JS / HTML / CSS — no build step, no package manager, no tests.

## Running / loading the extension

Load unpacked in Chrome: `chrome://extensions` → "Load unpacked" → select this directory. After code changes, hit the reload icon on the extension card; the side panel must be closed and re-opened to pick up `index.html`/`scripts.js` changes. The action icon opens the side panel (`background.js` sets `openPanelOnActionClick: true`).

## Architecture

**State model.** `chrome.storage.local` is the source of truth, under key `state` (`{ version: 1, folders: [...] }`). `data/channels.json` is a **seed only** — read once via `chrome.runtime.getURL` on first launch (`initState` in `scripts.js:76`), then never again. Editing `channels.json` will not affect users who already have stored state; to re-seed during development, clear extension storage from devtools (Application → Storage).

**Legacy migration.** Earlier versions stored a separate `order` key with `folderOrder` + `channelOrder[folderId]` arrays and re-derived the full list from the seed on each load. `applyLegacyOrder` (`scripts.js:44`) migrates that into the new single-`state` shape and deletes the old key. Preserve this path if you touch `initState`.

**Render → mutate → save → patch DOM.** The flow is: full `render()` on init only; subsequent mutations (add/delete channel, drag-drop reorder) update `state` in memory, call `saveState()`, then surgically patch the affected DOM nodes rather than re-rendering. `syncStateFromDom` (`scripts.js:478`) is the reverse direction — used after drag-drop to rebuild `state.folders` from current DOM order. Keep DOM and state in sync; don't introduce mutations that update one without the other.

**Avatar pipeline.** Channels store only `channelUrl`; thumbnails are scraped at runtime from the YouTube channel page's `og:image` meta (`fetchAvatarUrl`, `scripts.js:191`) and cached in `chrome.storage.local` under `thumbCache` with a 7-day TTL. An initial-letter placeholder renders immediately so the UI never blocks on network. The fetch requires `host_permissions: https://www.youtube.com/*` in `manifest.json`.

**Edit mode** (`setEditMode`, `scripts.js:238`) toggles `body.edit-mode`, reveals the add-channel form and delete buttons, and suppresses card-click navigation. Drag-and-drop is HTML5 native and only meaningful within edit mode visually, but the handlers are always registered. Cards reorder within a single folder only; folders reorder among themselves. Cross-folder card moves are intentionally not supported.

**ID generation** when adding a channel: slugified from the `@handle` if the URL matches `youtube.com/@...`, otherwise from the name, with `-2`, `-3`… suffixes to dedupe across all folders.

## Conventions

- UI strings and code comments are in Brazilian Portuguese — match that when adding user-facing text.
- Console logs are prefixed `[yt-favs]`.
- No framework, no bundler: keep `scripts.js` as a single ES module loaded via `<script type="module">`. DOM templates live in `<template>` elements in `index.html` and are cloned, not built in JS.
