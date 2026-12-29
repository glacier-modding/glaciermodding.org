---
sidebar_position: 11
title: Importing Outfits
description: Importing all the meshes of an outfit at once into Blender, with their textures, from its entity JSON
---

An outfit is made of many meshes: a jacket, trousers, shoes, a head, hands, glasses. The add-on can import all of them at
once onto one armature, from the outfit's entity JSON. The meshes get materials
with the game's textures.

![The outfit of a helicopter pilot in Blender](/img/blender/tutorials/importing_outfits/outfit.jpg)

## What you need
The add-on gets the meshes and textures from the game with two other programs:

 1. Download `rpkg-cli`, the command line version of [RPKG Tool](https://github.com/glacier-modding/RPKG-Tool/releases/latest)
    (the file that ends in `-cli.zip`), and [TonyTools](https://github.com/AnthonyFuller/TonyTools/releases/latest), which has
    `HMTextureTools` for the textures.
 2. Extract both to a new folder in the folder of the game, such as `HITMAN 3\Tools`.

If HITMAN is installed with Steam, the add-on finds them there. Otherwise, in Blender, go to *Edit > Preferences > Add-ons*,
open *Glacier 2 Engine Tools*, and set *Runtime Folder* to the `Runtime` folder of the game. You can also set the paths of
*rpkg-cli* and *HMTextureTools* there, if you keep them somewhere else.

## Importing
 1. In [GlacierKit](/docs/modding/hitman/tools/glacierkit), find the outfit's entity by searching for `outfit_`, and
    save it with *Extract as QuickEntity JSON*.
 2. In Blender, go to *File > Import > Glacier Outfit (.entity.json)*, and select the file.

The first import takes about half a minute. After that the files are kept until the game or your deployed mods change.

 * The file can also be a wardrobe (`charset_`) or the outfit kit of a mod. *Character* sets whether you get the outfit of
   NPCs or that of Agent 47, and *Variation* which one of them. The outfits of a kit are placed beside each other.
 * To see the textures, switch the viewport to *Material Preview*. The materials are close to the game's, but not the same:
   details such as the weave of cloth are left out. For the meshes alone, turn off *Textures* when you import.
 * Only the highest level of detail is shown. The others are hidden, as are the cages of cloth. To show them, click the eye
   icons in the *Outliner*, or turn off *Show Only High Detail* when you import.
 * If the file is in the `content` folder of a mod, the mod's own `.PRIM`, `.BORG` and `.entity.json` files are used in
   place of the game's. Its own textures and materials are used once it is deployed.

## Exporting
Each part is in a collection of its own, with the hash of its `PRIM` as name. Select the collection of the part you changed
when you [export it](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes#4-export-to-prim).

Things that are attached to a bone, such as glasses and watches, are parented to an empty that places them. The empty is not
part of the mesh, so moving it doesn't change the export. Edit the mesh to change its shape, and the outfit's entity to change
where it is.
