---
sidebar_position: 2
title: Finding and Extracting Files
description: Searching the game's files, reading a resource overview, following references and extracting files
---

The *Game content* tool shows every file of the game in a tree, sorted by path. Choose your copy of the game in the
*Settings* tool first (see the [Overview](/docs/modding/hitman/tools/glacierkit/tutorials/overview#settings)).

## Search
Type a hash, an extension or part of a path in the search box above the tree, and press <kbd>Enter</kbd>. Separate
words with spaces to find only files that match all of them: `agent47 default` finds the paths that contain both
`agent47` and `default`.

The dropdown next to the search box narrows the search to one kind of file: *Templates*, *Classes*, *Models*,
*Textures* or *Sound*. Tick *Separate tree by partition* to group the files by the partition (chunk) they're in.

Right-click a file in the tree to copy its hash (*Copy Hash*) or its path (*Copy Path*), or to extract it (*Extract*). Entities, the repository and
the unlockables can also be opened in the editor from there (*Open in Editor*).

![The search results for leather_chair_italian](/img/glacierkit/game_content_search.jpg)

## The resource overview
Click a file to open its *Resource overview* in a tab. It shows:

 * its full path, *Hash*, *Type* and *Partition*,
 * a preview, for the kinds of file GlacierKit can show: textures, meshes, sounds, localisation, and the JSON of
   files that convert to it,
 * buttons to extract it, which depend on the kind of file:

   | File | Buttons |
   | ---- | ------- |
   | Entities (`TEMP`) | *Open in editor*, *Extract as QuickEntity JSON*, *Extract as GLB*, and each of the two files, the `TEMP` (*Extract as file*) and its `TBLU` (*Extract blueprint as file*), as it is or as JSON |
   | Textures (`TEXT`) | *Extract as PNG* or *Extract as DDS*, with the `.texture.json` that Simple Mod Framework needs, *Extract as file* |
   | Images (`GFXI`) | *Extract as PNG*, *JPEG*, *TGA* or *DDS*, *Extract as file* |
   | Meshes (`PRIM`) | *Extract as OBJ*, *Extract as GLB*, *Extract as file* |
   | Materials (`MATI` and `MATT`) | *Extract as JSON*, *Extract as file* |
   | Sounds | *Extract as WAV* or *Extract as OGG* (or *Extract all as WAVs* and *Extract all as OGGs*), *Extract as file* |
   | Behavior trees (`AIBZ`) | *Extract as TXT*, *Extract as file* |
   | Repository and unlockables | *Open in editor*, *Extract as file* |
   | Localisation and some other files | *Extract as JSON*, *Extract as file* |
   | Everything else | *Extract as file* |

 * **References**: the files it uses, in the order the game stores them,
 * **Reverse references**: the files that use it, sorted by name,
 * **History**: the patches of the game that added or changed it.

Click a file in either list to open its overview in the same tab, or <kbd>Ctrl</kbd>-click it to open it in a new tab.

*Extract as file* saves the file as the game has it, named by its hash and type, like `00908BF8682B6AB3.MJBA`. It then
asks where to save its metadata, `00908BF8682B6AB3.MJBA.metadata.json`: put it next to the file. The
[Blender add-on](/docs/modding/hitman/tools/blender) and Simple Mod Framework find a file's references through its metadata,
so keep both together and keep the suggested names.

To extract many files at once, search for them, and use *Extract all* at the bottom of the panel. *Extract to paths* saves
them in folders by their paths.

## Follow the references
Most files point at the files they need, so the quickest way to find what goes with a file is to open it and look at
its *References*:

 * A mesh (`PRIM`) lists its materials (`MATI`), and a character mesh also its bone rig (`BORG`).
 * An animation (`MJBA`) lists the rig (`MRTR`) it was made for, and the rig's *Reverse references* list every
   animation made for it.
 * An entity (`TEMP`) lists the meshes, templates and other files it uses.

Going the other way, the *Reverse references* of a file show where the game uses it: the templates that place a
mesh, or the scenes that use a template.

## Example: a chair and its mesh
 1. In *Game content*, search for `leather_chair_italian` and click
    `leather_chair_italian_a.entitytemplate`, under `_pro > environment > templates > props > furniture >
    antique_furniture_b.template`. Its overview shows that it's a `TEMP`, with the hash `00194931A7FA2F7D`.

    ![The chair template's resource overview](/img/glacierkit/resource_overview_template.jpg)

 2. Click *Extract as QuickEntity JSON* to save the chair's entity, which you can open in GlacierKit's editor or put
    in your mod.
 3. In *References*, click `001B79632475D36C.PRIM`: the chair's mesh. Its overview shows the mesh in the preview.

    ![The chair mesh's resource overview](/img/glacierkit/resource_overview_mesh.jpg)

 4. Click *Extract as file*, and save it with the suggested name, then save its `.metadata.json` next to it.

The chair's other references are its collision (`ALOC`), its blueprint (`TBLU`), and an aspect that adds an explosion
blocker to it (`ASET`), and a class it uses (`CPPT`).
