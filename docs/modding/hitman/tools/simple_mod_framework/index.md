---
sidebar_position: 1
title: Simple Mod Framework
description: Installing Simple Mod Framework, using mods, making your own, and what changes in version 3
---

# Simple Mod Framework

:::info
Simple Mod Framework can be downloaded from [here](/simple-mod-framework)

Source code can be found at
[https://github.com/atampy25/simple-mod-framework](https://github.com/atampy25/simple-mod-framework)
:::

The mod manager for HITMAN World of Assassination, by Atampy26. Simple Mod Framework (SMF for short) puts mods in the
game, which is called *deploying* them. A mod is a folder of source files, like the ones
[GlacierKit](/docs/modding/hitman/tools/glacierkit) saves, and SMF turns them into the game's own format for you.

Mods can also be *patches*, which hold only what they change in a file. That way several mods can change the same file, and
a mod is less likely to break when the game updates. See
[You Shouldn't Make RPKG Mods](/docs/modding/hitman/dont_rpkg) for why that's better than sharing `.rpkg` files.

SMF only changes the game's files. For mods that run code inside the game, see
[ZHMModSDK](/docs/modding/hitman/tools/zhmmodsdk). You can use both at the same time.

## Installation
 1. Download `Release.zip` from [here](/simple-mod-framework).
 2. Make a folder named `Simple Mod Framework` in the game's folder, next to `Retail` and `Runtime`. On Steam the game's
    folder is `C:\Program Files (x86)\Steam\steamapps\common\HITMAN 3` by default.
 3. Extract everything in the ZIP into that new folder.
 4. Run `Mod Manager.cmd` in it.

If the Mod Manager says the framework wasn't installed correctly, check that `Mod Manager.cmd` is directly in the folder
you made, not in another folder inside it.

## Using mods
 1. Click *Add a Mod* and select the ZIP of the mod you downloaded.
 2. Click *Enable* next to the mod.
 3. Click *Apply* and wait until it says *Deploy successful*.
 4. Start the game like you normally would.

Nothing changes in the game until you click *Apply*, also when you disable a mod or change its settings. Close the game
first.

Mods are deployed from top to bottom. If two of them replace the same file, the lower one wins.

## Making mods
A mod is a folder in `Simple Mod Framework\Mods`, with a `manifest.json` that describes it and a folder with its files:

```
Mods/
├─ MyMod/
│  ├─ manifest.json
│  ├─ content/
│  │  ├─ chunk0/
│  │  │  ├─ my change.entity.patch.json
```

`chunk0` is the part of the game that the files belong to. The type of a file is told by the end of its name, such as
`.entity.json` or `.entity.patch.json`. Any other game file goes in as it is, named by its hash.

 * Click *Enable developer mode* on the Mod Manager's *Info* page. This also adds SMF's documentation to the Mod Manager.
 * To start quickly, use the [mod template](https://github.com/atampy25/smf-mod) on GitHub. It also handles updates of your
   mod.
 * After changing a file, click *Apply* again and restart the game.

These guides make a mod from start to finish:

* [Custom Campaigns](/docs/modding/hitman/guides/customcampaigns)
* [Suit Modding](/docs/modding/hitman/guides/suitmodding)
* [NPC Swap](/docs/modding/hitman/guides/npc_swap_tutorial)

The full reference is in [SMF's documentation](https://github.com/atampy25/simple-mod-framework/blob/main/docs/Index.md),
with every setting of the [manifest](https://github.com/atampy25/simple-mod-framework/blob/main/docs/Manifest.md) and all
the [file types](https://github.com/atampy25/simple-mod-framework/blob/main/docs/Special%20File%20Types.md).

## Version 3
Version 3 is a rewrite that also supports 007 First Light and runs on Linux. It's in beta, and has
[its own downloads](https://github.com/hitman-rs/simple-mod-framework/releases/latest) and
[its own documentation](https://simple-mod-framework.gitbook.io/docs).

It works differently from version 2:

 * You can extract it to any folder, it doesn't have to be in the game's folder.
 * It can install and update ZHMModSDK, on its *Settings* page.
 * Mods no longer have chunk folders, and the format of the manifest changed. Use the
   [version 3 mod template](https://github.com/hitman-rs/smf-mod) for new mods.

:::warning
Mods made for version 2 have to be converted. *Add a Mod* in version 3 does that for you, so don't copy them to its `Mods`
folder or edit them by hand. Mods with scripts can't be converted.
:::

The guides on this site are written for version 2.
