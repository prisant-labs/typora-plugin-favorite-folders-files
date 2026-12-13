# Open native checks

This page lists every check that still needs a person in front of Typora. Start here. The full reference checklist is [README.md](README.md); this page is the ordered to-do list drawn from it.

There are two passes: one ordered Windows pass and one ordered Mac pass. Each runs top to bottom in one sitting. Steps the maintainer is waiting on right now come early: the Core settings checks lead the Windows pass, and the macOS prompt count leads the Mac pass. Two groups sit at the end of their pass on purpose, because they change the install they run on. The update pill checks end the Windows pass, and the helper step ends the Mac pass.

## How to record results

- Write **P** (pass), **F** (fail) or **S** (skipped) in the Result column. Add one sentence for anything surprising.
- Keep real paths, folder names and user names out of the notes. This file is public.
- Commit the marked file through a pull request. A Mac can then pull the same file.
- When a section passes, remove its "not yet tested in Typora" lines from the README, the user guide and the changelog in the same or a later pull request.
- Report a failure with its step number. A failure in the new-group or dragging sections may justify a patch release.
- The coverage table near the end maps every old step ID to its new step. Old IDs (1.1 to H15) no longer appear in the passes except where a section heading or intro names the old part or step it came from.

## Windows pass

Run these steps in order on Windows. The Core settings checks need Core 2.10.96 or later.

| Field | Windows |
|---|---|
| Date | |
| OS version | |
| Typora version | |
| Community Plugin Core version | |
| Core tabs on or off | |
| Favorites install | |

### Install Favorites 0.5.0 in the test vault (was Part A)

The test vault is `test/vault` in this repository. Its `.typora` folder is ignored by Git, so a fresh clone has no plugin installed there.

| # | Do this | Expect | Result |
|---|---|---|---|
| W1 | Download `plugin.zip` from the [0.5.0 release](https://github.com/prisant-labs/typora-plugin-favorite-folders-files/releases/tag/0.5.0). Extract it into `test/vault/.typora/plugins/prisant-labs.favorite-folders-files/`. Remove `test/vault/.typora/plugins/dist/` if it exists. | The folder holds `main.js`, `manifest.json`, `style.css` and the two license files. | [ ] |
| W2 | Make sure `test/vault/.typora/plugins.json` contains `{"prisant-labs.favorite-folders-files": true}`. | | [ ] |
| W3 | Open `test/vault/doc.md` in Typora. Open Community Plugin's **Vault Settings**. | Favorites is enabled and reads **Installed 0.5.0**. Another version means a global install is loading instead. | [ ] |

[CONTRIBUTING.md, "Try a build in Typora"](../../CONTRIBUTING.md#try-a-build-in-typora) explains why only one copy may sit in the vault.

### Core 2.10.96 settings navigation and Hotkey groups (was Part 1)

These steps check two changes the Favorites maintainer contributed to Community Plugin Core. They are not Favorites code. They shipped in Core 2.10.96 as [PR 118 (keyboard and screen-reader support for the settings navigation)](https://github.com/typora-community-plugin/typora-community-plugin/pull/118) and [PR 119 (Hotkey page grouped into core and plugin commands)](https://github.com/typora-community-plugin/typora-community-plugin/pull/119). Report a failure on the matching pull request or as a new Core issue.

Update Core to 2.10.96 or newer first, from Core's own update prompt or its **About** page. Then open the settings with **Ctrl+.**. Favorites is already installed from the steps above, because W10 and W11 look for its commands. Step W13 switches community plugins off and on, so run it while Favorites is not in the middle of another check.

| # | Do this | Expect | Result |
|---|---|---|---|
| W4 | Press **Tab** until the focus reaches a sidebar item. Then click an item with the mouse. | A focus ring in the accent color surrounds the focused item. A mouse click draws no ring. | [ ] |
| W5 | Press **Down** and **Up**, then **Home** and **End**. | The focus moves item by item across the group boundaries. **Home** and **End** jump to the first and last items. | [ ] |
| W6 | Press **Enter** on one item, then **Space** on another. | Each key opens that page. | [ ] |
| W7 | Type `plugin` into the filter box, then press **Down**. | The focus lands on the first item that remains. The arrow keys skip the hidden items. | [ ] |
| W8 | Look at the sidebar as a whole. This step matters most. | No item looks like a button, and no new borders appear. Without a focus ring, the active item looks as it did before the update. Note any outline a theme adds. | [ ] |
| W9 | Optional: turn on Windows Narrator with **Ctrl+Win+Enter**, and move through the sidebar. | Narrator reads each item as a button, and the open page as "current page". A checkbox or text box is read with its row's name. | [ ] |
| W10 | Open **Hotkey**. | The list starts with **Core commands**, followed by **Plugin commands**. Favorites' commands are under **Plugin commands**. | [ ] |
| W11 | Search for `favorites`, then clear the search. | While searching, the **Core commands** title disappears. After clearing, both groups come back. | [ ] |
| W12 | Hover the **+** next to a command that has no hotkey. | The tooltip reads **Add hotkey**. | [ ] |
| W13 | Type a search on **Hotkey**. Leave the page, switch a community plugin off or on in **Installed Plugins**, and return. | That plugin's commands are gone or back. The search text is still there. | [ ] |

### New group on Add Favorite (was Part B, 0.5.0)

Use synthetic group names such as "Test group 1".

| # | Do this | Expect | Result |
|---|---|---|---|
| W14 | Click **+** in the Favorites header. Click **New group…** below **Save in group**. | A name field opens with **Create group** and **Cancel new group**. The cursor is in the field. | [ ] |
| W15 | Type `Test group 1` and press Enter. | The field closes. **Save in group** now shows **Test group 1**. | [ ] |
| W16 | Click **Save**. | The Favorite appears inside a new **Test group 1** in the list. | [ ] |
| W17 | Click **+** again, open **New group…**, and type the name of an existing group. Click **Create group**. | A message below the field names that group, and no group is created. | [ ] |
| W18 | Clear the field and click **Create group**. | The message asks for a name. | [ ] |
| W19 | Make a group named `Test group 2`, then press **Cancel**, and choose to discard. | The page closes, and no **Test group 2** appears anywhere. | [ ] |
| W20 | Make `Test group 3`, then pick a different group in **Save in group**, and **Save**. | The Favorite is saved in the group you picked, and no **Test group 3** exists. | [ ] |
| W21 | Open **New group…**, type something, then click **Cancel new group**. | The field closes. The page stays open with everything else unchanged. | [ ] |
| W22 | Narrow the sidebar as far as it goes, and open **New group…** again. | The name field and both buttons stay usable, and nothing overlaps. | [ ] |

### Dragging a Favorite between groups (was Part C, 0.5.0)

You need at least three groups with Favorites, one of them collapsed, plus **Ungrouped**. Leave **Views** on **Outline** and **Items** on **A-Z** to start. The first step below sets this up. The check that the moves and Custom order survive a restart is part of the shared restart step in the Browse roots section, so that one restart serves two checks. W25 sits right after W24, so that it puts a moved Favorite back before the Custom order is set.

| # | Do this | Expect | Result |
|---|---|---|---|
| W23 | Make sure the list has at least three groups that each hold at least one Favorite, one of them collapsed, plus **Ungrouped** with a Favorite in it. W16 made one group. Make two more with **New group…** on **Add Favorite**, as in W14 to W16, and add Favorites to them. Then set **Views** to **Outline** and **Items** to **A-Z**. | The list shows three groups with Favorites, one of them collapsed, plus **Ungrouped**. **Views** reads **Outline** and **Items** reads **A-Z**. | [ ] |
| W24 | Drag a Favorite's row onto another group's rows, and let go. | While dragging, the target group is tinted and outlined. On release the Favorite moves there, and the status line says "Moved … to …". The file or folder does **not** open. | [ ] |
| W25 | After a drop, use the row's **⋯** menu, then **Move Favorite to group**, to put it back. | The Favorite returns to its group. | [ ] |
| W26 | Drag a Favorite onto a **collapsed** group's heading. | The Favorite moves into that group. | [ ] |
| W27 | Drag a Favorite onto **Ungrouped**. | The Favorite moves to **Ungrouped**. | [ ] |
| W28 | Click a Favorite normally. Then Ctrl+click one. | The click opens it. Ctrl+click behaves as it did before 0.5.0. Neither one moves anything. | [ ] |
| W29 | Start a drag, press Escape before letting go, then release over another group. | Nothing moves, and nothing opens. | [ ] |
| W30 | Drag a Favorite a little and drop it back on its own row. | Nothing moves, and nothing opens. | [ ] |
| W31 | Drag a Favorite outside the list, for example onto the editor, and let go. | Nothing moves. | [ ] |
| W32 | During any drag, watch the cursor and the page. | The cursor shows a grab hand. No text in the panel or the editor gets selected. | [ ] |
| W33 | In a long list, drag toward the top or bottom edge of the panel. | The list scrolls while the pointer stays near the edge. The drop target follows the pointer. | [ ] |
| W34 | Switch **Items** to **Custom**. Drag a Favorite between two rows of another group. | A line shows where it will go. On release it lands at that line. | [ ] |
| W35 | Still under **Custom**, drag a Favorite to a new place within its own group. | It moves to the new place. | [ ] |
| W36 | Switch **Views** to **Filter**, and try to drag a row. Then type in the search box and try again. | Neither one drags. A click still opens the Favorite. | [ ] |
| W37 | Try to drag a row on the **Recent** tab. | It does not drag. | [ ] |

### Add Favorite pickers and the Recent fix (was Part D, 0.4.0)

| # | Do this | Expect | Result |
|---|---|---|---|
| W38 | On **Add Favorite**, click **Choose file…**. | Typora's own file dialog opens at the open folder, and it offers only Markdown files. | [ ] |
| W39 | Pick `test/vault/second.md`. | It is listed as **Chosen** and selected. Nothing is saved until **Save**. Typora's open file does not change. | [ ] |
| W40 | Open **Choose file…** again and cancel the dialog. | Nothing changes, and no message appears. | [ ] |
| W41 | Click **Choose folder…**, and pick `test/outside-vault`. | It is listed as **Chosen**. Typora's open folder does not change. | [ ] |
| W42 | After W39 and W41, look at Windows' own Recent list, for example in File Explorer's Quick access. | Neither pick appears there. | [ ] |
| W43 | Type a Markdown path, then a folder path, and click **Use path** for each. | The Markdown path is listed as a document, and the folder path as a folder. | [ ] |
| W44 | In File Explorer, use **Copy as path** on a file, paste it, and click **Use path**. | The quotes are removed, and the file is listed. | [ ] |
| W45 | Type a path that does not exist, **Save** it, and click it. | It opens as unavailable, and the Favorite is not removed. | [ ] |
| W46 | With **Recent** on screen, open two files within a second, using **File → Open Recent**. Don't touch the window or the panel. | Both reach the top of **Files** within about two seconds. | [ ] |

### Browse roots and the settings page (was Part E, 0.3.0)

These are steps 23 to 27 of [README.md, "Browse"](README.md#browse), plus the idle check. There are two restarts. W50 restarts Typora right after W49 to check that the Browse root changes are kept. A second restart, after W54, serves two checks: that the dragging moves and Custom order are kept, and that the root order is kept. Do W51 to W54 on the way to it.

| # | Do this | Expect | Result |
|---|---|---|---|
| W47 | Open **Browse**, then the gear at the end of the **Views** row. Type `Notes` in the path field and click **Add folder**. | "Enter a full folder path" appears right below the path field. Typing clears it. | [ ] |
| W48 | Choose a folder that is already a root. | "That folder is already a root." appears in the same place. | [ ] |
| W49 | In Typora's settings, under **Favorites → Browse**: move a root, remove one, add one with **Choose folder…** and one by its path, and hide **Home** with its eye button. | Each change shows in the panel at once. | [ ] |
| W50 | Restart Typora. | The changes from W49 are kept. | [ ] |
| W51 | In the settings, type `Notes` and click **Add folder**. | The message appears in the **Add a root** row, below the path field. The typed text stays. | [ ] |
| W52 | On **Manage Browse roots**, drag **Home** above your first root. Move **Drives** up one place with its arrow, then hide it with its eye button. | Drives stays in the list, dimmed and marked **Hidden**. | [ ] |
| W53 | **Save**. | The tree shows Home first, and no Drives. | [ ] |
| W54 | Show Drives again, and **Save**. | Drives comes back in the same place. | [ ] |
| W55 | Restart Typora once, after W54. Before you look, set **Views** back to **Outline** and **Items** to **Custom**. | Dragging: The moves and the Custom order from W34 and W35 are kept. Root order: The order is kept. | [ ] |
| W56 | Open the Favorites panel, select some text in the search box, and wait ten seconds without touching anything. | The selection stays. Nothing in the panel flickers or jumps. | [ ] |
| W57 | Optional, with the 0.2.0 `plugin.zip`: with Home placed first, expand a folder in a window that runs 0.2.0. | In the newer window, Home and Drives go back to after the roots, and every root is still there. | [ ] |

### Selected states, Recent scroll and the ribbon (was Part F, 0.1.3 and 0.1.4)

| # | Do this | Expect | Result |
|---|---|---|---|
| W58 | Switch Typora to its default **Github** theme. Look at the selected **Favorites**/**Recent** tab, the selected **Files**/**Folders** option, and the selected **Views** options. | Each one reads as selected, not faded. A saved star is filled. | [ ] |
| W59 | Repeat W58 with the **Night** theme. | The same. | [ ] |
| W60 | On **Recent**, with more files than fit, click **Files**. Scroll to the bottom and wait five seconds. | The list stays where you left it. Before 0.1.4 it jumped to the top within about two seconds. | [ ] |
| W61 | Click a row in that list, scroll to the bottom again, and wait five seconds. | The list stays where you left it. | [ ] |
| W62 | Right-click the ribbon. | The Favorites entry shows a small star beside its name, like Files and Outline. | [ ] |
| W63 | Compare **Recent → Files** with Typora's **File → Open Recent**. | The Markdown files match, in the same order. | [ ] |

### The update pill (was Part G, 0.1.4)

Run this section last. It uses a **global** install and a folder without its own `.typora` settings. The vault copy from the install steps overrides a global install of the same ID, so the two steps below keep the vault out of this section. It needs an install older than the latest release, such as 0.4.0. Core's update deletes the plugin folder before it downloads, and a failed download leaves Favorites uninstalled, so keep the latest `plugin.zip` at hand.

| # | Do this | Expect | Result |
|---|---|---|---|
| W64 | Close every window on `test/vault`, or remove `test/vault/.typora/plugins/prisant-labs.favorite-folders-files/`. Download `plugin.zip` from the [0.4.0 release](https://github.com/prisant-labs/typora-plugin-favorite-folders-files/releases/tag/0.4.0). Extract it into a folder named `prisant-labs.favorite-folders-files` inside the `plugins` folder of your Community Plugin installation. Keep the 0.5.0 `plugin.zip` at hand. | The global `plugins` folder holds Favorites 0.4.0, and no open window runs on the vault copy. | [ ] |
| W65 | Restart Typora on a folder that has no `.typora` folder of its own. Under **Installed Plugins**, enable **Favorites** for Global Settings. Open the Favorites settings page. | Favorites is enabled and reads **Installed 0.4.0**. | [ ] |
| W66 | With a global 0.4.0 install, open a folder outside `test/vault`, and open the Favorites panel. | Within a few seconds, a pill naming the latest version appears in the header. The settings page shows that version beside **Installed**. | [ ] |
| W67 | Narrow the sidebar. | The pill shows only an arrow and the version. | [ ] |
| W68 | Click the pill. Read the text, and follow the release link. Click **Cancel**. | The link opens the release page. **Cancel** changes nothing. | [ ] |
| W69 | Tab to the pill, press Enter, then press Escape. | The dialog closes, focus returns to the pill, and nothing changes. | [ ] |
| W70 | With a second Typora window open, click the pill, then **Update**. | Core reports success. This panel reloads without a pill, and the saved Favorites are intact. | [ ] |
| W71 | In the second window, add or move a Favorite before restarting it. | It keeps working on the old version until it restarts. | [ ] |
| W72 | Optional: repeat from a 0.4.0 install, but start the update from the **settings page** pill. | Record what Core's settings window shows after Core unloads the Favorites tab. | [ ] |
| W73 | Optional: turn off **Check for updates automatically**, reinstall 0.4.0, and open the panel. | No pill appears until you open Core's **Installed Plugins** or **Plugin Marketplace** tab and return. | [ ] |

## Mac pass

Run these steps in order on a Mac. The prompt count needs Typora 1.14.16 or later, Core 2.10.97 or later, and `typora-helper` uninstalled.

Three steps need a build that contains two fixes. In the first fix, Browse waits sixty seconds for a macOS folder listing instead of ten. In the second, **Choose folder…** and **Choose file…** keep names with `#`, `?` and `%`. M7 (the sixty-second wait) and M8 (the thirty-second wait) need the first fix. M32 (names with `#`, `?` and `%`) needs the second. The 0.5.0 build from M2 contains neither fix. Use 0.5.1, the first release after 0.5.0, or a local build from `main` after both fixes merge, and install it in M2 in place of the 0.5.0 download. A local build from `main` still reads **Installed 0.5.0**, so record which build it is. The 0.5.0 code gives up on a listing after ten seconds. It may also cut a name at `#` or `?`, or treat a name with `%` as a cancel. Record the build you used under **Favorites install**.

| Field | macOS |
|---|---|
| Date | |
| OS version | |
| Typora version | |
| Community Plugin Core version | |
| Core tabs on or off | |
| Favorites install | |

### Prepare the Mac and install Favorites 0.5.0 (setup for the prompt count)

The prompt count needs Typora 1.14.16 or later and Core 2.10.97 or later. On a Mac without the helper, Core 2.10.96 loads no plugins from the global plugins folder ([Core issue 121](https://github.com/typora-community-plugin/typora-community-plugin/issues/121)). Do not install the helper until the last step of this pass.

| # | Do this | Expect | Result |
|---|---|---|---|
| M1 | Update Core to 2.10.97 or newer, and make sure Typora is 1.14.16 or later. If `typora-helper` is installed, run `brew services stop typora-helper` and then `brew uninstall typora-helper`. Stopping the service alone is not enough, because Core still finds the helper and starts it on demand. | Typora and Core meet those versions, and Homebrew no longer lists `typora-helper`. | [ ] |
| M2 | Download `plugin.zip` from the [0.5.0 release](https://github.com/prisant-labs/typora-plugin-favorite-folders-files/releases/tag/0.5.0). Extract it into a folder named `prisant-labs.favorite-folders-files` inside the `plugins` folder of your Community Plugin installation, the folder that holds your other community plugins. | The folder holds `main.js`, `manifest.json`, `style.css` and the two license files. | [ ] |
| M3 | Restart Typora on a folder that has no `.typora` folder of its own. Under **Installed Plugins**, tick **Favorites** for Global Settings. | Favorites is enabled and reads **Installed 0.5.0**. A drive icon marks a manual install. | [ ] |

### macOS prompt count (was Part 2)

Typora 1.14.16 and later on macOS ask "Allow Typora to run this shell command?" before every shell command. Core 2.10.92 removed most of Core's own commands. Core 2.10.96 adds an optional helper, [typora-helper](https://github.com/typora-community-plugin/typora-community-plugin/blob/main/docs/en-us/user-guide/1d-macos-helper.md), that takes over Core's remaining file operations.

Favorites' **Browse** runs its own quoted `/bin/ls` for each folder it lists, and the helper does not cover it. This count decides whether Browse should move to a listing that needs no shell. Click **Run Command** for every prompt in this section; each command only reads.

| # | Do this | Expect | Result |
|---|---|---|---|
| M4 | Quit Typora completely, then start it and open a folder. Count the prompts until the window settles. | Record the count, and the command each prompt shows. | [ ] |
| M5 | Open the Favorites panel on **Favorites**, then on **Recent**. Open a Favorite. | Record any prompt. None is expected. | [ ] |
| M6 | Switch to **Browse** and expand one folder, then a second one. | Record the prompts per folder. One `/bin/ls` prompt per folder is expected. | [ ] |
| M7 | Expand a third folder, but wait more than sixty seconds before clicking **Run Command**. | Record whether the folder lists or shows as unreadable. Browse gives up on a listing after sixty seconds. This needs a build with the sixty-second fix, as the note at the start of this pass explains. | [ ] |
| M8 | Expand another folder, wait about thirty seconds, and then click **Run Command**. | The folder lists. This confirms the sixty-second wait: 0.5.0 gave up after ten seconds, so on 0.5.0 this folder would show as unreadable. This needs a build with the sixty-second fix. | [ ] |
| M9 | Run the [Browse listing probe](README.md#browse-listing-probe-macos), and copy its report here or into the pull request that records this part. | The report ends with `RESULT: PASS` or `RESULT: FAIL`. Either answer is useful: it decides whether Browse can list folders without a shell. | [ ] |

Record the Typora version and whether the helper was installed. A copy of the M4 and M33 counts is also useful on [Core issue 116 (macOS shell prompts)](https://github.com/typora-community-plugin/typora-community-plugin/issues/116).

### Favorites on the Mac (was Part H)

Click **Run Command** for any `/bin/ls` prompt from Browse. **Cancel** on a Browse listing shows that folder as unreadable. Saving, opening a Favorite, **Choose folder…** and **Choose file…** should show no prompt; record it as a finding if one does. Three old steps that only said "repeat" (repeat B1 to B3, repeat C1, C4, C5 and C8, and repeat F1 and F2) are written out in full below.

| # | Do this | Expect | Result |
|---|---|---|---|
| M10 | Click **+** in the Favorites header. Click **New group…** below **Save in group**. | A name field opens with **Create group** and **Cancel new group**. The cursor is in the field. | [ ] |
| M11 | Type `Test group 1` and press Enter. | The field closes. **Save in group** now shows **Test group 1**. | [ ] |
| M12 | Click **Save**. | The Favorite appears inside a new **Test group 1** in the list. Together, M10 to M12 show that **Create group** works. Record the macOS and Safari versions in this step's Result notes. | [ ] |
| M13 | Make sure the list has at least three groups that each hold at least one Favorite, one of them collapsed, plus **Ungrouped** with a Favorite in it. Make two more groups as in M10 to M12, and add Favorites to them. Then set **Views** to **Outline** and **Items** to **A-Z**. | The list shows three groups with Favorites, one of them collapsed, plus **Ungrouped**. **Views** reads **Outline** and **Items** reads **A-Z**. | [ ] |
| M14 | Drag a Favorite's row onto another group's rows, and let go. | While dragging, the target group is tinted and outlined. On release the Favorite moves there, and the status line says "Moved … to …". The file or folder does **not** open. | [ ] |
| M15 | Click a Favorite normally. Then Cmd+click one. On a Mac, Cmd+click takes the place of Ctrl+click. | The click opens it. Cmd+click behaves as it did before 0.5.0. Neither one moves anything. | [ ] |
| M16 | Start a drag, press Escape before letting go, then release over another group. | Nothing moves, and nothing opens. | [ ] |
| M17 | During any drag, watch the cursor and the page. | The cursor shows a grab hand. No text in the panel or the editor gets selected. Together, M14, M15, M16 and M17 show that dragging behaves as on Windows. | [ ] |
| M18 | Check the panel at narrow and wide sidebar widths. | It fills the sidebar, with nothing squeezed to one side. | [ ] |
| M19 | With Favorites open, look above the panel. Switch to Files or Outline from the ribbon, and back. Also switch with Typora's **View** menu or its shortcuts. | Typora's own "Outline"/"Files" header row is hidden while Favorites is open. It returns for Files and Outline. | [ ] |
| M20 | Run **Favorites: Copy Recent diagnostics** from the command palette. Copy the report, then close it. | It ends with `RESULT: PASS`. The dialog opens, copies and closes. | [ ] |
| M21 | Open Quick Open (Cmd+Shift+O) with an empty query, with Favorites enabled, and again after disabling Favorites. | Recent files are listed both times. | [ ] |
| M22 | With **Recent** visible, open a file from outside Recent. | It appears in Recent within a few seconds. | [ ] |
| M23 | Clear Typora's list from **File → Open Recent**. | Record what happens to **Files** and to **Folders** on the next read. | [ ] |
| M24 | Disable and re-enable Favorites, then restart Typora. | No Favorite is lost. | [ ] |
| M25 | Click a Recent folder. Then Cmd+click one. | Both switch this window to that folder. | [ ] |
| M26 | Add a Browse root named with an apostrophe, such as `It's here`, and expand it. | Its contents appear. | [ ] |
| M27 | Expand Home → **Documents** or **Desktop**. | If macOS asks for access, record the prompt. After **Don't Allow**, record whether the folder shows **No access** or no entries. | [ ] |
| M28 | Expand **Volumes**. | The startup volume and any mounted disks appear. | [ ] |
| M29 | On **Add Favorite**, use **Choose file…** and **Choose folder…**. | Record whether each dialog opens, and whether the file dialog offers only Markdown files. | [ ] |
| M30 | On the Mac, switch Typora to its default **Github** theme. Look at the selected **Favorites**/**Recent** tab, the selected **Files**/**Folders** option, and the selected **Views** options. | Each one reads as selected, not faded. A saved star is filled. | [ ] |
| M31 | On the Mac, switch Typora to its **Night** theme. Look at the selected **Favorites**/**Recent** tab, the selected **Files**/**Folders** option, and the selected **Views** options. | Each one reads as selected, not faded. A saved star is filled. Together, M30 and M31 show that selected states read as selected on Github and Night. | [ ] |
| M32 | In a disposable test folder, create a folder named `Atlas #2` and two Markdown files named `Notes?.md` and `100% Plan.md`. On **Add Favorite**, click **Choose folder…** and pick `Atlas #2`, then click **Choose file…** and pick each file in turn, saving each pick. Then use **Choose folder…** in **Manage Browse roots** (the gear at the end of the **Views** row on **Browse**) to pick `Atlas #2` as a Browse root. | Record, for each pick, whether the saved path matches the name exactly, with nothing cut off at `#` or `?` and no `%` sequence decoded. Record whether any pick was treated as a cancel. This needs a build with the chosen-path fix, as the note at the start of this pass explains. | [ ] |

### Install the helper and count again (was step 2.5, moved to the end)

This step comes last on purpose. The steps above expect `/bin/ls` prompts without the helper, so the helper goes in only now.

| # | Do this | Expect | Result |
|---|---|---|---|
| M33 | Optional: install the helper as its guide describes, restart Typora, and repeat M4 and M6. | Record both counts with the helper. Core's own prompts should drop to one or none; the Browse prompts are expected to stay. | [ ] |

## Coverage table

Every one of the 92 old steps appears below with its new step. No step was deleted. A pass on the current build covers the new-group, dragging, picker, Browse root (except the optional 0.2.0 step) and selected-state steps. The update pill steps are covered only when an older version is installed, as the setup steps describe. The optional 0.2.0 step is never covered by a current-build pass.

| Old ID | Old step | New step | Notes |
|---|---|---|---|
| 1.1 | Press Tab until the focus reaches a sidebar item | W4 | Carried over unchanged apart from step numbers. |
| 1.2 | Press Down and Up, then Home and End | W5 | Carried over unchanged apart from step numbers. |
| 1.3 | Press Enter on one item, then Space on another | W6 | Carried over unchanged apart from step numbers. |
| 1.4 | Type plugin into the filter box, then press Down | W7 | Carried over unchanged apart from step numbers. |
| 1.5 | Look at the sidebar as a whole | W8 | Carried over unchanged apart from step numbers. |
| 1.6 | Optional: turn on Windows Narrator with Ctrl+Win+Enter, an... | W9 | Carried over unchanged apart from step numbers. |
| 1.7 | Open Hotkey | W10 | Needs Favorites installed, so the install steps come first. |
| 1.8 | Search for favorites, then clear the search | W11 | Needs Favorites installed, so the install steps come first. |
| 1.9 | Hover the + next to a command that has no hotkey | W12 | Carried over unchanged apart from step numbers. |
| 1.10 | Type a search on Hotkey | W13 | Runs early in the Windows pass, while Favorites is not mid-test. |
| 2.1 | Quit Typora completely, then start it and open a folder | M4 | Carried over on the Mac. Repeated with the helper in M33. |
| 2.2 | Open the Favorites panel on Favorites, then on Recent | M5 | Carried over unchanged apart from step numbers. |
| 2.3 | Switch to Browse and expand one folder, then a second one | M6 | Carried over on the Mac. Repeated with the helper in M33. |
| 2.4 | Expand a third folder and wait before clicking Run Command | M7 | Browse listing timeout step. The wait and the give-up point now say sixty seconds instead of ten, because the build that ships as 0.5.1 waits sixty seconds. The Expect cell also points to the build note at the start of the Mac pass. |
| 2.5 | Optional: install the helper as its guide describes, resta... | M33 | Moved to the end of the Mac pass, after the former Part H steps, because those expect `/bin/ls` prompts without the helper. |
| 2.6 | Run the Browse listing probe | M9 | Carried over unchanged apart from step numbers. |
| A1 | Download plugin.zip from the 0.5.0 release | W1 | Carried over unchanged apart from step numbers. |
| A2 | Make sure test/vault/.typora/plugins.json contains {"prisa... | W2 | Carried over unchanged apart from step numbers. |
| A3 | Open test/vault/doc.md in Typora | W3 | Carried over unchanged apart from step numbers. |
| B1 | Click + in the Favorites header | W14, M10 | Carried over on Windows, and repeated in full on the Mac in M10 to M12, which expand old H1. |
| B2 | Type Test group 1 and press Enter | W15, M11 | Carried over on Windows, and repeated in full on the Mac in M10 to M12, which expand old H1. |
| B3 | Click Save | W16, M12 | Carried over on Windows, and repeated in full on the Mac in M10 to M12, which expand old H1. |
| B4 | Click + again, open New group…, and type the name of an ex... | W17 | Carried over unchanged apart from step numbers. |
| B5 | Clear the field and click Create group | W18 | Carried over unchanged apart from step numbers. |
| B6 | Make a group named Test group 2, then press Cancel, and ch... | W19 | Carried over unchanged apart from step numbers. |
| B7 | Make Test group 3, then pick a different group in Save in ... | W20 | Carried over unchanged apart from step numbers. |
| B8 | Open New group…, type something, then click Cancel new group | W21 | Carried over unchanged apart from step numbers. |
| B9 | Narrow the sidebar as far as it goes, and open New group… ... | W22 | Carried over unchanged apart from step numbers. |
| C1 | Drag a Favorite's row onto another group's rows, and let go | W24, M14 | Carried over on Windows, and repeated in full on the Mac in M14 to M17, which expand old H2. |
| C2 | Drag a Favorite onto a collapsed group's heading | W26 | Carried over unchanged apart from step numbers. |
| C3 | Drag a Favorite onto Ungrouped | W27 | Carried over unchanged apart from step numbers. |
| C4 | Click a Favorite normally | W28, M15 | Carried over on Windows, and repeated in full on the Mac in M14 to M17, which expand old H2. |
| C5 | Start a drag, press Escape before letting go, then release... | W29, M16 | Carried over on Windows, and repeated in full on the Mac in M14 to M17, which expand old H2. |
| C6 | Drag a Favorite a little and drop it back on its own row | W30 | Carried over unchanged apart from step numbers. |
| C7 | Drag a Favorite outside the list, for example onto the edi... | W31 | Carried over unchanged apart from step numbers. |
| C8 | During any drag, watch the cursor and the page | W32, M17 | Carried over on Windows, and repeated in full on the Mac in M14 to M17, which expand old H2. |
| C9 | In a long list, drag toward the top or bottom edge of the ... | W33 | Carried over unchanged apart from step numbers. |
| C10 | Switch Items to Custom | W34 | Carried over unchanged apart from step numbers. |
| C11 | Still under Custom, drag a Favorite to a new place within ... | W35 | Carried over unchanged apart from step numbers. |
| C12 | Restart Typora | W55 | Merged into the shared restart step with E9. Each check keeps its own expectation. |
| C13 | Switch Views to Filter, and try to drag a row | W36 | Carried over unchanged apart from step numbers. |
| C14 | Try to drag a row on the Recent tab | W37 | Carried over unchanged apart from step numbers. |
| C15 | After a drop, use the row's ⋯ menu, then Move Favorite to ... | W25 | Moved to directly after C1, so it puts a moved Favorite back before the Custom order from C10 and C11 is set. |
| D1 | On Add Favorite, click Choose file… | W38 | Carried over unchanged apart from step numbers. |
| D2 | Pick test/vault/second.md | W39 | Carried over unchanged apart from step numbers. |
| D3 | Open Choose file… again and cancel the dialog | W40 | Carried over unchanged apart from step numbers. |
| D4 | Click Choose folder…, and pick test/outside-vault | W41 | Carried over unchanged apart from step numbers. |
| D5 | After D2 and D4, look at Windows' own Recent list, for exa... | W42 | Carried over unchanged apart from step numbers. |
| D6 | Type a Markdown path, then a folder path, and click Use pa... | W43 | Carried over unchanged apart from step numbers. |
| D7 | In File Explorer, use Copy as path on a file, paste it, an... | W44 | Carried over unchanged apart from step numbers. |
| D8 | Type a path that does not exist, Save it, and click it | W45 | Carried over unchanged apart from step numbers. |
| D9 | With Recent on screen, open two files within a second, usi... | W46 | Carried over unchanged apart from step numbers. |
| E1 | Open Browse, then the gear at the end of the Views row | W47 | Carried over unchanged apart from step numbers. |
| E2 | Choose a folder that is already a root | W48 | Carried over unchanged apart from step numbers. |
| E3 | In Typora's settings, under Favorites → Browse: move a roo... | W49 | Carried over unchanged apart from step numbers. |
| E4 | Restart Typora | W50 | Carried over unchanged apart from step numbers, as its own restart directly after E3. |
| E5 | In the settings, type Notes and click Add folder | W51 | Carried over unchanged apart from step numbers. |
| E6 | On Manage Browse roots, drag Home above your first root | W52 | Carried over unchanged apart from step numbers. |
| E7 | Save | W53 | Carried over unchanged apart from step numbers. |
| E8 | Show Drives again, and Save | W54 | Carried over unchanged apart from step numbers. |
| E9 | Restart Typora | W55 | Merged into the shared restart step with C12. Each check keeps its own expectation. |
| E10 | Open the Favorites panel, select some text in the search b... | W56 | Carried over unchanged apart from step numbers. |
| E11 | Optional, with the 0.2.0 plugin.zip: with Home placed firs... | W57 | Optional. Needs the 0.2.0 `plugin.zip` in a second window, so a pass on the current build never covers it. Not counted as covered. |
| F1 | Switch Typora to its default Github theme | W58, M30 | Carried over on Windows, and repeated in full on the Mac in M30 and M31, which expand old H15. |
| F2 | Repeat F1 with the Night theme | W59, M31 | Carried over on Windows, and repeated in full on the Mac in M30 and M31, which expand old H15. |
| F3 | On Recent, with more files than fit, click Files | W60 | Carried over unchanged apart from step numbers. |
| F4 | Click a row in that list, scroll to the bottom again, and ... | W61 | Carried over unchanged apart from step numbers. |
| F5 | Right-click the ribbon | W62 | Carried over unchanged apart from step numbers. |
| F6 | Compare Recent → Files with Typora's File → Open Recent | W63 | Carried over unchanged apart from step numbers. |
| G1 | With a global 0.4.0 install, open a folder outside test/va... | W66 | Covered only when an older version is installed. The two new steps before it set that up. |
| G2 | Narrow the sidebar | W67 | Covered only when an older version is installed. |
| G3 | Click the pill | W68 | Covered only when an older version is installed. |
| G4 | Tab to the pill, press Enter, then press Escape | W69 | Covered only when an older version is installed. |
| G5 | With a second Typora window open, click the pill, then Upd... | W70 | Covered only when an older version is installed. |
| G6 | In the second window, add or move a Favorite before restar... | W71 | Covered only when an older version is installed. |
| G7 | Optional: repeat from a 0.4.0 install, but start the updat... | W72 | Covered only when an older version is installed. |
| G8 | Optional: turn off Check for updates automatically, reinst... | W73 | Covered only when an older version is installed. |
| H1 | Repeat B1 to B3 | M10, M11, M12 | Expanded in full into the three steps that carry B1 to B3, on the Mac. |
| H2 | Repeat C1, C4, C5 and C8 | M14, M15, M16, M17 | Expanded in full into the steps that carry C1, C4, C5 and C8, with Cmd+click in place of Ctrl+click, after a new setup step. |
| H3 | Check the panel at narrow and wide sidebar widths | M18 | Carried over unchanged apart from step numbers. |
| H4 | With Favorites open, look above the panel | M19 | Carried over unchanged apart from step numbers. |
| H5 | Run Favorites: Copy Recent diagnostics from the command pa... | M20 | Carried over unchanged apart from step numbers. |
| H6 | Open Quick Open (Cmd+Shift+O) with an empty query, with Fa... | M21 | Carried over unchanged apart from step numbers. |
| H7 | With Recent visible, open a file from outside Recent | M22 | Carried over unchanged apart from step numbers. |
| H8 | Clear Typora's list from File → Open Recent | M23 | Carried over unchanged apart from step numbers. |
| H9 | Disable and re-enable Favorites, then restart Typora | M24 | Carried over unchanged apart from step numbers. |
| H10 | Click a Recent folder | M25 | Carried over unchanged apart from step numbers. |
| H11 | Add a Browse root named with an apostrophe, such as It's h... | M26 | Carried over unchanged apart from step numbers. |
| H12 | Expand Home → Documents or Desktop | M27 | Carried over unchanged apart from step numbers. |
| H13 | Expand Volumes | M28 | Carried over unchanged apart from step numbers. |
| H14 | On Add Favorite, use Choose file… and Choose folder… | M29 | Carried over unchanged apart from step numbers. |
| H15 | Repeat F1 and F2 on the Mac | M30, M31 | Expanded in full into the two steps that carry F1 and F2, on the Mac. |
| none (new) | Setup for dragging between groups, Windows | W23 | New setup step: Part C needs three groups, one collapsed, plus Ungrouped. |
| none (new) | Setup for dragging between groups, Mac | M13 | New setup step, as above. |
| none (new) | Update pill setup, Windows | W64, W65 | New setup steps: a global 0.4.0 install, outside the vault. |
| none (new) | Mac setup | M1, M2, M3 | New setup steps: Core and Typora versions, helper removed, Favorites 0.5.0 installed. |
| none (new) | Browse lists a folder after a thirty-second wait, Mac | M8 | New step. It confirms the sixty-second wait, which 0.5.0 did not have. |
| none (new) | Names with #, ? and % on the Mac choosers | M32 | New step. |

## Holding section: proposed retirements (JP to decide)

A step that this page no longer carries would be kept here word for word, so that retiring it stays JP's decision. No step is proposed for retirement. All 92 old steps are carried into a pass, and the coverage table says where each one went.

## Open questions for the maintainer

1. Should the update pill checks run as a real update from 0.5.0 to 0.5.1, or keep the faked-manifest method in [README.md, "Update pill"](README.md#update-pill)? The steps here assume an older global install such as 0.4.0.
2. Should the Mac pass add the Windows-only steps that may also apply on macOS, such as the new-group error messages, the typed-path steps, and the Browse roots and settings steps?
3. Should the passes take in the native checks that exist only in [README.md](README.md), such as the remaining Browse steps, the Windows Recent bridge checks and two-window sharing?
4. How should the page handle a step with an F or S result: leave it in place with the note, move it to a short "known failures" list, or open an issue and link it?
