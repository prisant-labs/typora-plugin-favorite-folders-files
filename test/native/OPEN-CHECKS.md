# Open native checks

This page lists every check that still needs a person in front of Typora. Start here. The full reference checklist is [README.md](README.md); this page is the ordered to-do list drawn from it.

The parts run in order of value, so stopping early still covers what matters most. Part 1 and Part 2 are the two checks a maintainer is waiting on right now. Parts A to G run on Windows in one sitting. Part H runs on a Mac.

## How to record results

- Write **P** (pass), **F** (fail) or **S** (skipped) in the Result column. Add one sentence for anything surprising.
- Keep real paths, folder names and user names out of the notes. This file is public.
- Commit the marked file through a pull request. A Mac can then pull the same file.
- When a part passes, remove its "not yet tested in Typora" lines from the README, the user guide and the changelog in the same or a later pull request.
- Report a failure with its step number. A failure in Part B or Part C may justify a patch release.

| Field | Windows | macOS |
|---|---|---|
| Date | | |
| OS version | | |
| Typora version | | |
| Community Plugin Core version | | |
| Core tabs on or off | | |
| Favorites install | | |

## Part 1: Core 2.10.96 settings navigation and Hotkey groups (Windows)

These steps check two changes the Favorites maintainer contributed to Community Plugin Core. They are not Favorites code. They shipped in Core 2.10.96 as [PR 118 (keyboard and screen-reader support for the settings navigation)](https://github.com/typora-community-plugin/typora-community-plugin/pull/118) and [PR 119 (Hotkey page grouped into core and plugin commands)](https://github.com/typora-community-plugin/typora-community-plugin/pull/119). Report a failure on the matching pull request or as a new Core issue.

Update Core to 2.10.96 or newer first, from Core's own update prompt or its **About** page. Then open the settings with **Ctrl+.**.

| # | Do this | Expect | Result |
|---|---|---|---|
| 1.1 | Press **Tab** until the focus reaches a sidebar item. Then click an item with the mouse. | A focus ring in the accent color surrounds the focused item. A mouse click draws no ring. | [ ] |
| 1.2 | Press **Down** and **Up**, then **Home** and **End**. | The focus moves item by item across the group boundaries. **Home** and **End** jump to the first and last items. | [ ] |
| 1.3 | Press **Enter** on one item, then **Space** on another. | Each key opens that page. | [ ] |
| 1.4 | Type `plugin` into the filter box, then press **Down**. | The focus lands on the first item that remains. The arrow keys skip the hidden items. | [ ] |
| 1.5 | Look at the sidebar as a whole. This step matters most. | No item looks like a button, and no new borders appear. Without a focus ring, the active item looks as it did before the update. Note any outline a theme adds. | [ ] |
| 1.6 | Optional: turn on Windows Narrator with **Ctrl+Win+Enter**, and move through the sidebar. | Narrator reads each item as a button, and the open page as "current page". A checkbox or text box is read with its row's name. | [ ] |
| 1.7 | Open **Hotkey**. | The list starts with **Core commands**, followed by **Plugin commands**. Favorites' commands are under **Plugin commands**. | [ ] |
| 1.8 | Search for `favorites`, then clear the search. | While searching, the **Core commands** title disappears. After clearing, both groups come back. | [ ] |
| 1.9 | Hover the **+** next to a command that has no hotkey. | The tooltip reads **Add hotkey**. | [ ] |
| 1.10 | Type a search on **Hotkey**. Leave the page, switch a community plugin off or on in **Installed Plugins**, and return. | That plugin's commands are gone or back. The search text is still there. | [ ] |

## Part 2: macOS prompt count (Mac)

Typora 1.14.16 and later on macOS ask "Allow Typora to run this shell command?" before every shell command. Core 2.10.92 removed most of Core's own commands. Core 2.10.96 adds an optional helper, [typora-helper](https://github.com/typora-community-plugin/typora-community-plugin/blob/main/docs/en-us/user-guide/1d-macos-helper.md), that takes over Core's remaining file operations.

Favorites' **Browse** runs its own quoted `/bin/ls` for each folder it lists, and the helper does not cover it. This count decides whether Browse should move to a listing that needs no shell. Click **Run Command** for every prompt in this part; each command only reads.

Install Favorites 0.5.0 on the Mac as in Part A. Update Core to 2.10.97 or newer: on a Mac without the helper, Core 2.10.96 loads no plugins from the global plugins folder ([Core issue 121](https://github.com/typora-community-plugin/typora-community-plugin/issues/121)). Do not install the helper yet. If it is already installed, run `brew services stop typora-helper` and `brew uninstall typora-helper` before step 2.1; stopping the service alone is not enough, because Core still finds the helper and starts it on demand.

| # | Do this | Expect | Result |
|---|---|---|---|
| 2.1 | Quit Typora completely, then start it and open a folder. Count the prompts until the window settles. | Record the count, and the command each prompt shows. | [ ] |
| 2.2 | Open the Favorites panel on **Favorites**, then on **Recent**. Open a Favorite. | Record any prompt. None is expected. | [ ] |
| 2.3 | Switch to **Browse** and expand one folder, then a second one. | Record the prompts per folder. One `/bin/ls` prompt per folder is expected. | [ ] |
| 2.4 | Expand a third folder, but wait more than ten seconds before clicking **Run Command**. | Record whether the folder lists or shows as unreadable. Browse gives up on a listing after ten seconds. | [ ] |
| 2.5 | Optional: install the helper as its guide describes, restart Typora, and repeat 2.1 and 2.3. | Record both counts with the helper. Core's own prompts should drop to one or none; the Browse prompts are expected to stay. | [ ] |
| 2.6 | Run the [Browse listing probe](README.md#browse-listing-probe-macos), and copy its report here or into the pull request that records this part. | The report ends with `RESULT: PASS` or `RESULT: FAIL`. Either answer is useful: it decides whether Browse can list folders without a shell. | [ ] |

Record the Typora version and whether the helper was installed. A copy of the 2.1 and 2.5 counts is also useful on [Core issue 116 (macOS shell prompts)](https://github.com/typora-community-plugin/typora-community-plugin/issues/116).

## Part A: Install 0.5.0 in the test vault (Windows)

The test vault is `test/vault` in this repository. Its `.typora` folder is ignored by Git, so a fresh clone has no plugin installed there.

| # | Do this | Expect | Result |
|---|---|---|---|
| A1 | Download `plugin.zip` from the [0.5.0 release](https://github.com/prisant-labs/typora-plugin-favorite-folders-files/releases/tag/0.5.0). Extract it into `test/vault/.typora/plugins/prisant-labs.favorite-folders-files/`. Remove `test/vault/.typora/plugins/dist/` if it exists. | The folder holds `main.js`, `manifest.json`, `style.css` and the two license files. | [ ] |
| A2 | Make sure `test/vault/.typora/plugins.json` contains `{"prisant-labs.favorite-folders-files": true}`. | | [ ] |
| A3 | Open `test/vault/doc.md` in Typora. Open Community Plugin's **Vault Settings**. | Favorites is enabled and reads **Installed 0.5.0**. Another version means a global install is loading instead. | [ ] |

[CONTRIBUTING.md, "Try a build in Typora"](../../CONTRIBUTING.md#try-a-build-in-typora) explains why only one copy may sit in the vault.

## Part B: New group on Add Favorite (0.5.0)

Use synthetic group names such as "Test group 1".

| # | Do this | Expect | Result |
|---|---|---|---|
| B1 | Click **+** in the Favorites header. Click **New group…** below **Save in group**. | A name field opens with **Create group** and **Cancel new group**. The cursor is in the field. | [ ] |
| B2 | Type `Test group 1` and press Enter. | The field closes. **Save in group** now shows **Test group 1**. | [ ] |
| B3 | Click **Save**. | The Favorite appears inside a new **Test group 1** in the list. | [ ] |
| B4 | Click **+** again, open **New group…**, and type the name of an existing group. Click **Create group**. | A message below the field names that group, and no group is created. | [ ] |
| B5 | Clear the field and click **Create group**. | The message asks for a name. | [ ] |
| B6 | Make a group named `Test group 2`, then press **Cancel**, and choose to discard. | The page closes, and no **Test group 2** appears anywhere. | [ ] |
| B7 | Make `Test group 3`, then pick a different group in **Save in group**, and **Save**. | The Favorite is saved in the group you picked, and no **Test group 3** exists. | [ ] |
| B8 | Open **New group…**, type something, then click **Cancel new group**. | The field closes. The page stays open with everything else unchanged. | [ ] |
| B9 | Narrow the sidebar as far as it goes, and open **New group…** again. | The name field and both buttons stay usable, and nothing overlaps. | [ ] |

## Part C: Dragging a Favorite between groups (0.5.0)

You need at least three groups with Favorites, one of them collapsed, plus **Ungrouped**. Leave **Views** on **Outline** and **Items** on **A-Z** to start.

| # | Do this | Expect | Result |
|---|---|---|---|
| C1 | Drag a Favorite's row onto another group's rows, and let go. | While dragging, the target group is tinted and outlined. On release the Favorite moves there, and the status line says "Moved … to …". The file or folder does **not** open. | [ ] |
| C2 | Drag a Favorite onto a **collapsed** group's heading. | The Favorite moves into that group. | [ ] |
| C3 | Drag a Favorite onto **Ungrouped**. | The Favorite moves to **Ungrouped**. | [ ] |
| C4 | Click a Favorite normally. Then Ctrl+click one. | The click opens it. Ctrl+click behaves as it did before 0.5.0. Neither one moves anything. | [ ] |
| C5 | Start a drag, press Escape before letting go, then release over another group. | Nothing moves, and nothing opens. | [ ] |
| C6 | Drag a Favorite a little and drop it back on its own row. | Nothing moves, and nothing opens. | [ ] |
| C7 | Drag a Favorite outside the list, for example onto the editor, and let go. | Nothing moves. | [ ] |
| C8 | During any drag, watch the cursor and the page. | The cursor shows a grab hand. No text in the panel or the editor gets selected. | [ ] |
| C9 | In a long list, drag toward the top or bottom edge of the panel. | The list scrolls while the pointer stays near the edge. The drop target follows the pointer. | [ ] |
| C10 | Switch **Items** to **Custom**. Drag a Favorite between two rows of another group. | A line shows where it will go. On release it lands at that line. | [ ] |
| C11 | Still under **Custom**, drag a Favorite to a new place within its own group. | It moves to the new place. | [ ] |
| C12 | Restart Typora. | The moves and the Custom order from C10 and C11 are kept. | [ ] |
| C13 | Switch **Views** to **Filter**, and try to drag a row. Then type in the search box and try again. | Neither one drags. A click still opens the Favorite. | [ ] |
| C14 | Try to drag a row on the **Recent** tab. | It does not drag. | [ ] |
| C15 | After a drop, use the row's **⋯** menu, then **Move Favorite to group**, to put it back. | The Favorite returns to its group. | [ ] |

## Part D: Add Favorite pickers and the Recent fix (0.4.0)

| # | Do this | Expect | Result |
|---|---|---|---|
| D1 | On **Add Favorite**, click **Choose file…**. | Typora's own file dialog opens at the open folder, and it offers only Markdown files. | [ ] |
| D2 | Pick `test/vault/second.md`. | It is listed as **Chosen** and selected. Nothing is saved until **Save**. Typora's open file does not change. | [ ] |
| D3 | Open **Choose file…** again and cancel the dialog. | Nothing changes, and no message appears. | [ ] |
| D4 | Click **Choose folder…**, and pick `test/outside-vault`. | It is listed as **Chosen**. Typora's open folder does not change. | [ ] |
| D5 | After D2 and D4, look at Windows' own Recent list, for example in File Explorer's Quick access. | Neither pick appears there. | [ ] |
| D6 | Type a Markdown path, then a folder path, and click **Use path** for each. | The Markdown path is listed as a document, and the folder path as a folder. | [ ] |
| D7 | In File Explorer, use **Copy as path** on a file, paste it, and click **Use path**. | The quotes are removed, and the file is listed. | [ ] |
| D8 | Type a path that does not exist, **Save** it, and click it. | It opens as unavailable, and the Favorite is not removed. | [ ] |
| D9 | With **Recent** on screen, open two files within a second, using **File → Open Recent**. Don't touch the window or the panel. | Both reach the top of **Files** within about two seconds. | [ ] |

## Part E: Browse roots and the settings page (0.3.0)

These are steps 23 to 27 of [README.md, "Browse"](README.md#browse), plus the idle check.

| # | Do this | Expect | Result |
|---|---|---|---|
| E1 | Open **Browse**, then the gear at the end of the **Views** row. Type `Notes` in the path field and click **Add folder**. | "Enter a full folder path" appears right below the path field. Typing clears it. | [ ] |
| E2 | Choose a folder that is already a root. | "That folder is already a root." appears in the same place. | [ ] |
| E3 | In Typora's settings, under **Favorites → Browse**: move a root, remove one, add one with **Choose folder…** and one by its path, and hide **Home** with its eye button. | Each change shows in the panel at once. | [ ] |
| E4 | Restart Typora. | The changes from E3 are kept. | [ ] |
| E5 | In the settings, type `Notes` and click **Add folder**. | The message appears in the **Add a root** row, below the path field. The typed text stays. | [ ] |
| E6 | On **Manage Browse roots**, drag **Home** above your first root. Move **Drives** up one place with its arrow, then hide it with its eye button. | Drives stays in the list, dimmed and marked **Hidden**. | [ ] |
| E7 | **Save**. | The tree shows Home first, and no Drives. | [ ] |
| E8 | Show Drives again, and **Save**. | Drives comes back in the same place. | [ ] |
| E9 | Restart Typora. | The order is kept. | [ ] |
| E10 | Open the Favorites panel, select some text in the search box, and wait ten seconds without touching anything. | The selection stays. Nothing in the panel flickers or jumps. | [ ] |
| E11 | Optional, with the 0.2.0 `plugin.zip`: with Home placed first, expand a folder in a window that runs 0.2.0. | In the newer window, Home and Drives go back to after the roots, and every root is still there. | [ ] |

## Part F: Selected states, Recent scroll and the ribbon (0.1.3 and 0.1.4)

| # | Do this | Expect | Result |
|---|---|---|---|
| F1 | Switch Typora to its default **Github** theme. Look at the selected **Favorites**/**Recent** tab, the selected **Files**/**Folders** option, and the selected **Views** options. | Each one reads as selected, not faded. A saved star is filled. | [ ] |
| F2 | Repeat F1 with the **Night** theme. | The same. | [ ] |
| F3 | On **Recent**, with more files than fit, click **Files**. Scroll to the bottom and wait five seconds. | The list stays where you left it. Before 0.1.4 it jumped to the top within about two seconds. | [ ] |
| F4 | Click a row in that list, scroll to the bottom again, and wait five seconds. | The list stays where you left it. | [ ] |
| F5 | Right-click the ribbon. | The Favorites entry shows a small star beside its name, like Files and Outline. | [ ] |
| F6 | Compare **Recent → Files** with Typora's **File → Open Recent**. | The Markdown files match, in the same order. | [ ] |

## Part G: The update pill (0.1.4)

This part uses a **global** install and a folder without its own `.typora` settings, so the vault copy from Part A does not interfere. It needs an install older than the latest release, such as 0.4.0. Core's update deletes the plugin folder before it downloads, and a failed download leaves Favorites uninstalled, so keep the latest `plugin.zip` at hand.

| # | Do this | Expect | Result |
|---|---|---|---|
| G1 | With a global 0.4.0 install, open a folder outside `test/vault`, and open the Favorites panel. | Within a few seconds, a pill naming the latest version appears in the header. The settings page shows that version beside **Installed**. | [ ] |
| G2 | Narrow the sidebar. | The pill shows only an arrow and the version. | [ ] |
| G3 | Click the pill. Read the text, and follow the release link. Click **Cancel**. | The link opens the release page. **Cancel** changes nothing. | [ ] |
| G4 | Tab to the pill, press Enter, then press Escape. | The dialog closes, focus returns to the pill, and nothing changes. | [ ] |
| G5 | With a second Typora window open, click the pill, then **Update**. | Core reports success. This panel reloads without a pill, and the saved Favorites are intact. | [ ] |
| G6 | In the second window, add or move a Favorite before restarting it. | It keeps working on the old version until it restarts. | [ ] |
| G7 | Optional: repeat from a 0.4.0 install, but start the update from the **settings page** pill. | Record what Core's settings window shows after Core unloads the Favorites tab. | [ ] |
| G8 | Optional: turn off **Check for updates automatically**, reinstall 0.4.0, and open the panel. | No pill appears until you open Core's **Installed Plugins** or **Plugin Marketplace** tab and return. | [ ] |

## Part H: macOS

Run Part 2 first; it installs Favorites and counts the prompts. Click **Run Command** for any `/bin/ls` prompt from Browse. **Cancel** on a Browse listing shows that folder as unreadable. Saving, opening a Favorite, **Choose folder…** and **Choose file…** should show no prompt; record it as a finding if one does.

| # | Do this | Expect | Result |
|---|---|---|---|
| H1 | Repeat B1 to B3. | **Create group** works. Record the macOS and Safari versions. | [ ] |
| H2 | Repeat C1, C4, C5 and C8. | Dragging behaves as on Windows. On macOS, Cmd+click takes the place of Ctrl+click. | [ ] |
| H3 | Check the panel at narrow and wide sidebar widths. | It fills the sidebar, with nothing squeezed to one side. | [ ] |
| H4 | With Favorites open, look above the panel. Switch to Files or Outline from the ribbon, and back. Also switch with Typora's **View** menu or its shortcuts. | Typora's own "Outline"/"Files" header row is hidden while Favorites is open. It returns for Files and Outline. | [ ] |
| H5 | Run **Favorites: Copy Recent diagnostics** from the command palette. Copy the report, then close it. | It ends with `RESULT: PASS`. The dialog opens, copies and closes. | [ ] |
| H6 | Open Quick Open (Cmd+Shift+O) with an empty query, with Favorites enabled, and again after disabling Favorites. | Recent files are listed both times. | [ ] |
| H7 | With **Recent** visible, open a file from outside Recent. | It appears in Recent within a few seconds. | [ ] |
| H8 | Clear Typora's list from **File → Open Recent**. | Record what happens to **Files** and to **Folders** on the next read. | [ ] |
| H9 | Disable and re-enable Favorites, then restart Typora. | No Favorite is lost. | [ ] |
| H10 | Click a Recent folder. Then Cmd+click one. | Both switch this window to that folder. | [ ] |
| H11 | Add a Browse root named with an apostrophe, such as `It's here`, and expand it. | Its contents appear. | [ ] |
| H12 | Expand Home → **Documents** or **Desktop**. | If macOS asks for access, record the prompt. After **Don't Allow**, record whether the folder shows **No access** or no entries. | [ ] |
| H13 | Expand **Volumes**. | The startup volume and any mounted disks appear. | [ ] |
| H14 | On **Add Favorite**, use **Choose file…** and **Choose folder…**. | Record whether each dialog opens, and whether the file dialog offers only Markdown files. | [ ] |
| H15 | Repeat F1 and F2 on the Mac. | Selected states read as selected on Github and Night. | [ ] |
