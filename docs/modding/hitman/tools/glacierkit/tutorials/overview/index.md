---
sidebar_position: 1
title: Overview
description: The main parts of GlacierKit, and its contextual help button
---

![GlacierKit, with a project open in the Files tool](/img/glacierkit/overview.jpg)

GlacierKit's window has four parts:

 * the **title bar** at the top, with the contextual help button,
 * the **tools** on the left: a strip of icons, and the panel of the selected tool,
 * the **editor** on the right, where files open in tabs,
 * the **task bar** at the bottom.

## Contextual help
The **?** button in the title bar, left of the minimise button, turns on contextual help. The cursor becomes a question
mark, and a box next to it explains whatever is under it: a panel, a button, a checkbox or a view. Move the mouse
around to learn what each part of GlacierKit does.

![Contextual help explaining the Files panel](/img/glacierkit/contextual_help.jpg)

Press <kbd>Escape</kbd>, or click **?** again, to turn it off.

## Tools
Click an icon in the strip on the left to show its tool:

| Tool | What it's for |
| ---- | ------------- |
| **Files** | Your project: the mod folder you're working on. Click a file to open it, drag files to move them, and right-click for more. |
| **Game content** | Every file of the selected game, in a tree sorted by path. See [Finding and Extracting Files](/docs/modding/hitman/tools/glacierkit/tutorials/finding_files). |
| **Advanced search** | Search inside the game's files, not just their names. |
| **Text tools** | Calculate the hash of a path or of a localisation key, make UUIDs, and convert hashes between hexadecimal and decimal. |
| **GlacierKit settings** | Choose the game, and change GlacierKit's settings. |
| **Project settings** | Choose the options of your mod that GlacierKit deploys it with. |

### Files
The top of the panel shows the project's path: click it to open another folder. Type in *Filter...* to show only
matching files. Changes made outside GlacierKit, in Explorer or another program, show up on their own.

Right-click a file or folder for:

 * *New File* and *New Folder* (on a folder): type the file's name with its extension. A new `.entity.json` starts
   as an empty scene with one root entity, and a new `.repository.json` as an empty object. Patch files can't be made
   this way: make an entity and convert it, or open a game entity and save your changes, which makes the patch,
 * *Rename*, *Delete* and *Show in Explorer*,
 * for an `.entity.json`: *Normalise* (merges property overrides, sorts keys and pads entity IDs to 16 characters) and
   *Convert to Patch*,
 * for an `.entity.patch.json`: *Normalise* and *Convert to Entity*,
 * for both: *Patch This Entity* (makes a new patch on top of it, such as for an option of your mod),
 * for repository and unlockables files: convert between them and `JSON.patch.json` files,
 * for a `.material.json`: *Create Material Entity*.

Press <kbd>Ctrl</kbd> + <kbd>O</kbd> to open a file from outside the project.

### Advanced search
Type a query (regular expressions work), pick what to search, and start the search:

 * *Search entities*,
 * *Search BIN1 resources*,
 * *Search textual resources (JSON, XMLB, REPO, ORES)*,
 * *Search localisation*,
 * *Search all other resources*.

Under *Partitions to search*, untick the partitions you don't need. The results open in a tab. It reads every file of those
kinds, so it takes a while.

### Settings
 * **Game**: the copies of HITMAN, HITMAN 2, HITMAN 3 and 007 First Light that GlacierKit found. Click the one to work
   with, or click *Select game path* if yours isn't there. *Game content* and *Advanced search* need one, and so do the
   previews and the template lists of the entity editor.
 * *Use non-colour contrast*: shows the changes of an entity patch with bold, italic and struck-through text instead of
   colours.
 * *Enable editor connection*: connects to ZHMModSDK's Editor mod, so entities can be selected and moved in the
   running game. See [The Editor connection](/docs/modding/hitman/tools/glacierkit/tutorials/entities#the-editor-connection).
 * *Enable SMF integration*: GlacierKit builds your mod in the background, without changing the game, when its folder has a
   `manifest.json`. It then knows the files your mod adds, so you can follow references to them, patch them, and get
   suggestions for them.
 * **Additional mods**: the folders of other mods that yours needs, which GlacierKit builds before it.

### Project settings
Shows the options in your mod's manifest. Choose the ones that GlacierKit builds your mod with, so you can work on the
files of each option.

## The editor
Files open in tabs on the right. Drag a tab to reorder it, and press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save the file
in the active tab. A tab with unsaved changes asks before it closes.

What a tab shows depends on the file:

 * **Entities and entity patches** (`.entity.json`, `.entity.patch.json`) open in the entity editor. See
   [Editing Entities](/docs/modding/hitman/tools/glacierkit/tutorials/entities).
 * **Game files** open as a *Resource overview*, with a preview, extract buttons and their references. See
   [Finding and Extracting Files](/docs/modding/hitman/tools/glacierkit/tutorials/finding_files).
 * **Repository and unlockables patches** open in their own editors.
 * Other text files open as text.

With no tab open, the editor shows announcements and a hint about something GlacierKit can do.

JSON editors share a few keys:

| Key | Does |
| --- | ---- |
| <kbd>Ctrl</kbd> + <kbd>Space</kbd> | Suggestions: the properties an entity has and their default values |
| <kbd>F1</kbd> | The command palette, with operations like changing case or deleting duplicate lines |
| <kbd>Ctrl</kbd> + <kbd>H</kbd> | Find and replace |
| <kbd>F12</kbd> | Follow the reference, or open the factory, under the cursor |

## The task bar
The bar at the bottom lists what GlacierKit is doing in the background, like loading the game's files or searching.
It says *No tasks running* when it's idle.
