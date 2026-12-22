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

Tick *Separate tree by partition* to group the files by the partition (chunk) they're in.

Right-click a file in the tree to copy its hash (*Copy Hash*) or its path (*Copy Path*). Entities, the repository and
the unlockables can also be opened in the editor from there (*Open in Editor*).

## The resource overview
Click a file to open its *Resource overview* in a tab. It shows:

 * its full path, *Hash*, *Type* and *Partition*,
 * a preview, for the kinds of file GlacierKit can show: textures, meshes, sounds, localisation, and the JSON of
   files that convert to it,
 * buttons to extract it, which depend on the kind of file:

   | File | Buttons |
   | ---- | ------- |
   | Entities (`TEMP` and `TBLU`) | *Open in editor*, *Extract as QuickEntity JSON*, and each of the two files as a binary file or as ResourceLib JSON |
   | Textures | *Extract image*, *Extract file* |
   | Sounds | *Extract as WAV* (or *Extract all as WAVs*), *Extract file* |
   | Repository, unlockables, localisation and other files that ResourceLib reads | *Extract as JSON* or *Open in editor*, *Extract file* |
   | Everything else | *Extract file* |

 * **References**: the files it uses, in the order the game stores them,
 * **Reverse references**: the files that use it, sorted by name.

Click a file in either list to open its overview in the same tab, or <kbd>Ctrl</kbd>-click it to open it in a new tab.

*Extract file* saves the file as the game has it, named by its hash and type, like `00908BF8682B6AB3.MJBA`, with a
`.meta` file next to it. Tools that read game files, like the
[Blender add-on](/docs/modding/hitman/tools/blender), find a file's references through that `.meta` file, so keep
both together and keep the suggested names.

## Follow the references
Most files point at the files they need, so the quickest way to find what goes with a file is to open it and look at
its *References*:

 * A mesh (`PRIM`) lists its bone rig (`BORG`) and its materials (`MATI`).
 * An animation (`MJBA`) lists the rig (`MRTR`) it was made for, and the rig's *Reverse references* list every
   animation made for it.
 * An entity (`TEMP`) lists the meshes, templates and other files it uses.

Going the other way, the *Reverse references* of a file show where the game uses it: the templates that place a
mesh, or the scenes that use a template.

## Example: 47's suit and an animation
These are the files for [Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md) in
the Blender add-on's tutorials:

 1. Search for `007749C5E756ACF0` and click `[agent47_s2_suit.weightedprim](bodypart)`. It's 47's suit: a *weighted*
    prim (a character mesh), whose path ends in `.pc_weightedprim`.
 2. Click *Extract file*, and save it in an empty folder, like `C:\workspace\output\007749C5E756ACF0.PRIM`.
 3. In *References*, click `00015C2AAD155541.BORG`, the suit's skeleton, then *Extract file* and save it in the same
    folder.
 4. Search for `hm_stand_idle_suit_relaxed.xmd` and click
    `[hm_stand_idle_suit_relaxed.xmdtake](assembly:/geometry/characters/_export_rigs/biped~~.xml).animation`, under
    `animations > hitman01 > movement > 004_idles_fidgets > stand > disguises`. It's `00908BF8682B6AB3`. Extract it
    to the same folder.
 5. In its *References*, click `00E71E841B0C2B05.MRTR`, the rig it was made for, and extract it to the same folder.

:::tip
Human characters (47, NPCs, guards) from all three games share the same skeleton, so an animation made for one plays
on any of them. Most use the `biped` rig (`00E71E841B0C2B05`) and have `biped~~.xml` in their path. Crowd animations
use the smaller `crowdrig` (`00F4856AB12C44F5`), and a few cutscene animations use a character's own rig, like
`male_reg` or Diana's. Animals and props have rigs of their own.
:::
