# Favorites for Typora

Keep your favorite folders and Markdown files one click away in
[Typora](https://typora.io). Favorites adds a sidebar panel where you save
shortcuts, organize them into groups, and see Typora's own Recent list
alongside them. Its Browse tab shows a folder tree that starts at folders you
choose, and stays put when Typora opens a file somewhere else.

![The Favorites panel in Typora, showing grouped folders and Markdown files](docs/images/favorites-panel.png)

> **Early release.** Favorites is new. Windows is the development
> platform. macOS is supported, and its first layout fixes have not yet been
> re-tested there. Please
> [report problems](https://github.com/prisant-labs/typora-plugin-favorite-folders-files/issues).

## Features

**Favorites and groups**

- Save the current document or folder with **+**, or click the star on any row.
- Save any other Markdown file or folder from the same **+** page: pick it with
  Typora's own dialog, or type its path.
- Group Favorites however you like. Folders and files can share a group, and
  anything without a group stays in **Ungrouped**. Make a new group right on
  the **+** page while you save.
- In the Outline view, drag a Favorite onto another group to move it there.
  The move is saved when you let go.
- Create, rename, delete and reorder groups, and arrange the Favorites inside
  each group, on editing pages with explicit **Save** and **Cancel**.
- Removing a Favorite removes only the shortcut, and offers **Undo**. Favorites
  never moves, renames or deletes anything on disk.

![Manage groups: organizing groups and adding a new one](docs/images/manage-groups.png)

**Recent** (Windows and macOS)

- Shows Typora's own Recent list (**File → Open Recent**) in **Files** and
  **Folders** tabs, with no import step. It stays current as you open files and
  folders, and it's the same in every Typora window.
- **Folders** lists only the folders Typora recorded. On Windows, opening a file
  doesn't add the file's folder.
- Favorites only reads the list while the panel is visible, or when you run
  **Favorites: Copy Recent diagnostics**. It never saves, sends or changes it.
- On macOS, Recent is new in 0.1.3. Its **Files** and **Folders** tabs have
  been checked against Typora's own list on a Mac. If it misbehaves, run
  **Favorites: Copy Recent diagnostics** and attach the report to an issue.

![The Recent tab listing recent Markdown files](docs/images/recent.png)

**Browse** (new; used in Typora on Windows, not yet tested on macOS)

- A folder tree of **root folders** you choose, with your **Home** folder and
  your **Drives** (**Volumes** on macOS) in whatever places you give them.
  Typora's own file tree follows whichever file you open; Browse stays where
  you left it.
- Click a folder to expand it, one level at a time. Browse shows folders and
  Markdown files only, and hides hidden and system folders.
- Click a Markdown file to open it. A folder's **⋯** menu can make it the
  folder Typora has open (**Open in Typora**), or add it to your roots.
- The **gear** at the right end of the **Views** row manages the roots: add
  one with Typora's folder dialog, from the folder that is open, or by its
  path; put the roots, Home and Drives in order by dragging or with arrows; and
  hide Home or Drives. The settings page has the same choices under **Browse**.
- Roots can sit on any drive. **Drives** lists every drive letter, including
  USB and mapped network drives; a network share without a letter can be a root.

![The Browse tab showing a folder tree under a root folder](docs/images/browse.png)

**Views, sorting and search**

- **Tabs** shows Favorites, Recent and Browse one at a time; **Stacked** shows
  all three in one list. The **Tab order** setting puts them in the order you
  choose.
- **Outline** lists every group; **Filter** shows one group at a time.
- Sort groups and items by **Custom** order, **A–Z**, or **Recently opened**,
  which follows Typora's Recent list.
- Search matches names and paths across Favorites and Recent.

![Stacked view with the Favorites and Recent sections in one list](docs/images/stacked.png)

**Opening**

- Click a file to open it, or click a folder to switch this window's file
  tree to it. The folder already open is marked **Current**.
- **Ctrl+click** opens a new window (Windows).
- The reveal button shows a file in Explorer or Finder, or opens a folder
  there.
- If a Favorite's file or folder has moved, its row is marked **Unavailable**
  and the shortcut is kept until you remove it.

**Updates**

- When the Plugin Marketplace has a newer Favorites, an **Update** pill with
  the new version appears in the panel header and on the settings page.
- Click it to see what the update does, then confirm. Community Plugin Core
  downloads and reloads Favorites; your saved Favorites are kept.
- The daily check can be turned off in the settings under **Updates**.

**Settings**

The settings page has the same layout and sorting options as the panel, a
**Tab order** list that moves each tab with arrows, and a live preview. The
preview uses sample data, never your real Favorites, Recent list or folders.

![Favorites settings with the live preview](docs/images/settings.png)

## Install

You need Typora 1.4.0 or newer, and
[Typora Community Plugin](https://github.com/typora-community-plugin/typora-community-plugin)
2.10.21 or newer, on Windows or macOS.

- **From the Plugin Marketplace:** in Typora's settings, open **Plugin
  Marketplace**, search for **Favorites**, install it, then enable it under
  **Installed Plugins**.
- **Manually:** download `plugin.zip` from the
  [latest release](https://github.com/prisant-labs/typora-plugin-favorite-folders-files/releases/latest)
  and extract it into a folder named `prisant-labs.favorite-folders-files`
  inside your Community Plugin `plugins` folder. Restart Typora and enable
  **Favorites** under **Installed Plugins**.

Then click the **star** in Typora's left ribbon, or run **Favorites: Toggle
panel** from the command palette.

The [user guide](docs/USER-GUIDE.md) covers everyday use, how folders relate
to Community Plugin "vaults", and an FAQ.

## Privacy

- Your Favorites are stored only on this computer, in Typora's local storage
  (an IndexedDB database named `prisant-labs.favorite-folders-files`), and are
  shared by every Typora window.
- Favorites collects no telemetry and sends nothing about you or your files.
  It causes network requests in two cases, both carried out by Community
  Plugin Core. The update check: at most once a day, when the panel or its
  settings page opens, Favorites asks Core to check the Plugin Marketplace for
  a newer version, and Core downloads the Marketplace's public lists from
  GitHub. Turn this off in Favorites' settings under **Updates**. And an update
  you confirm: Core downloads the new version, after reloading those lists if
  its copy is out of date.
- Recent is read from Typora while the panel is visible, or when you run the
  diagnostics command. It is kept in memory and never written anywhere. The
  diagnostics report holds no paths or names.
- Browse saves your root folders, where Home and Drives sit and whether they
  are shown, which folders
  are expanded, and the tab order, in the same local database. It reads a folder's
  contents only while the panel is visible, keeps them in memory, and never
  changes anything on disk. On macOS, each folder it reads runs one `ls`
  command through Typora, with the folder's path quoted; that is the only shell
  command Favorites runs.

## Status and known limits

- **Windows:** the maintainer has installed and exercised Favorites there,
  including installing it from the Plugin Marketplace. The full
  [native test checklist](test/native/README.md) is still in progress;
  [the open native checks](test/native/OPEN-CHECKS.md) list what remains.
- **macOS:** a supported target. The first run on macOS (0.1.1) found the
  panel squeezed to one side of the sidebar, with Typora's own "Outline"
  header row showing above it. 0.1.2 fixes both, but it has not yet been
  re-tested on macOS. The underlying sidebar behavior affects every plugin
  panel and is reported to Typora Community Plugin as
  [typora-community-plugin#102](https://github.com/typora-community-plugin/typora-community-plugin/issues/102).
  Recent on macOS is new in 0.1.3. It reads two macOS channels found in
  Typora's page code. On a Mac, its Files and Folders tabs matched Typora's own
  Recent list; the rest of the macOS Recent checks are still in progress.
- **Browse** was used in Typora on Windows before 0.2.0 was published, and
  **Choose folder…** was tried there too. Browse has not yet been tested in
  Typora on macOS, and the rest of its
  [native checks](test/native/README.md#browse) are still in progress. On
  macOS, reading folders such as Documents or Desktop may make macOS ask
  whether Typora may access them.
- **Choose file…**, **Choose folder…** and typed paths on **Add Favorite** have
  not yet been tested in Typora, on Windows or macOS. They have automated tests
  and were tried in the preview page.
- **New group…** on **Add Favorite**, and dragging a Favorite to another group,
  have not yet been tested in Typora either. They too have automated tests and
  were tried in the preview page.
- **Recently opened** sorting needs a date on every entry in Typora's Recent
  list. When some entries have none, it stays unavailable and each Recent tab
  keeps Typora's own order.
- **Upgrading from a pre-release test build:** builds before 0.1.0 used the
  plugin ID `prisant-labs.quick-access`, and their saved Favorites are not
  carried over. Remove that old plugin folder before installing.

## Development

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to set up, make a change and
cut a release. [ARCHITECTURE.md](ARCHITECTURE.md) explains how the plugin is put
together and where its data lives. Coding agents start from
[AGENTS.md](AGENTS.md). To report a security problem, follow
[SECURITY.md](SECURITY.md) rather than opening a public issue.

Install dependencies with `pnpm install`. Then:

| Command | Purpose |
|---|---|
| `pnpm test:run` | Automated tests |
| `pnpm typecheck` | TypeScript checks |
| `pnpm build:dev` | Development build |
| `pnpm install:dev` | Development build installed into the synthetic `test/vault` fixture (does not launch Typora) |
| `pnpm prototype:build` / `pnpm prototype:check` | Regenerate / verify the visual anchor |
| `pnpm docs:screenshots` | Regenerate the README screenshots from the visual anchor (needs Chrome, or a Chromium executable named by `SCREENSHOT_BROWSER`) |
| `pnpm privacy:check` / `pnpm privacy:tracked` | Scan staged files before a commit / every tracked file, as CI does |
| `pnpm run pack` / `pnpm release:check` | Build and validate `plugin.zip` |

[`docs/prototype/quick-access.html`](docs/prototype/quick-access.html) is a
self-contained preview that renders the production panel, model, settings and
styles with fictional data. Open it directly in a browser. CI fails if the
committed HTML differs from the current source, so every visible change must
include its regenerated preview.

The README screenshots are rendered from that preview. After a visible change,
run `pnpm prototype:build` and then `pnpm docs:screenshots`, and look at every
image before committing it. The privacy check accepts PNGs only under
`docs/images/`, and only without metadata; it can't inspect pixels, so the
visual review matters. Record user-visible changes in the
[changelog](CHANGELOG.md).

The release archive contains only `LICENSE.md`, `THIRD-PARTY-NOTICES.md`,
`main.js`, `manifest.json` and `style.css`. See
[installation and native checks](test/native/README.md).

## License

[MIT](LICENSE.md) - Copyright (c) 2026 Prisant Labs.
