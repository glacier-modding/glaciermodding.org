---
sidebar_position: 10
title: 007 First Light
description: Importing 007 First Light meshes and bone rigs, and exporting meshes for HITMAN or 007 First Light
---

Use [GlacierKit](https://github.com/atampy25/glacierkit/releases/latest) to find and extract the files (see
[Editing Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md#1-find-and-extract-the-files)
for how to search and extract).

The add-on reads and writes PRIMs (static, weighted and linked meshes, with their cloth) and bone rigs (`.borg`) of 007
First Light as well as HITMAN's, and converts between them.

### Import
Import them as usual: the add-on detects the game. The collection's *Global Prim Properties* show the game in
*Game*, and armatures imported from a BORG remember it too.

### Export
The *Export PRIM* dialog has a *Game* option:

 * *Collection's*: the game the collection's PRIM was imported from (the default),
 * *HITMAN* or *007 First Light*: save it for that game instead.

The *Export BORG* dialog has the same option, defaulting to the game of the armature's BORG.

Differences between the games that matter when converting:

| | HITMAN | 007 First Light |
| --- | --- | --- |
| Bones a weighted vertex can follow | up to 6 | 3, or 4 for meshes that use a fourth |
| Bones of a weighted mesh | the first 255 of its rig | the first 1024 of its rig |
| Face poses and look-at constraints in the BORG | yes | no, it has twist constraints instead |

The export keeps the strongest bones of each vertex when it has to drop some. Many First Light characters use bones
past the 255th, so their meshes need a HITMAN rig before they can be exported for HITMAN; the export stops with an error
naming the bone otherwise.

Meshes read from a First Light PRIM keep data the add-on doesn't edit, so an unchanged First Light mesh exports back
exactly as it was. New meshes get the game's defaults for it.
