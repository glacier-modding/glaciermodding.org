---
sidebar_position: 1
title: Simple Mod Framework
description: Installing Simple Mod Framework, using mods, making your own, and upgrading mods made for version 2
---

# Simple Mod Framework

:::info
Simple Mod Framework can be downloaded from [here](/simple-mod-framework)

Source code can be found at
[https://github.com/hitman-rs/simple-mod-framework](https://github.com/hitman-rs/simple-mod-framework)
:::

:::tip Official documentation
The main source of documentation is [SMF's own documentation](https://simple-mod-framework.gitbook.io/docs). It covers
the [structure of a mod](https://simple-mod-framework.gitbook.io/docs/structure-of-a-mod), the [manifest](https://simple-mod-framework.gitbook.io/docs/manifest-format), all the
[file types](https://simple-mod-framework.gitbook.io/docs/special-file-types) and [SDK integration](https://simple-mod-framework.gitbook.io/docs/sdk-integration).

This page is a short introduction. Where the two differ, follow SMF's documentation.
:::

The mod manager for the HITMAN World of Assassination trilogy and 007 First Light, by Atampy26. Simple Mod Framework (SMF
for short) puts mods in the game, which is called *deploying* them. A mod is a folder of source files, like the ones
[GlacierKit](/docs/modding/hitman/tools/glacierkit) saves, and SMF turns them into the game's own format for you.

Mods can also be *patches*, which hold only what they change in a file. That way several mods can change the same file, and
a mod is less likely to break when the game updates. See
[You Shouldn't Make RPKG Mods](/docs/modding/hitman/dont_rpkg) for why that's better than sharing `.rpkg` files.

SMF mostly changes the game's files. For mods that run code inside the game, see
[ZHMModSDK](/docs/modding/hitman/tools/zhmmodsdk). You can use both at the same time: SMF can install and update ZHMModSDK
for you on its *Settings* page, and a mod can include SDK mods. See [SDK integration](https://simple-mod-framework.gitbook.io/docs/sdk-integration).

## Installation
 1. Download `Windows.zip` or `Linux.zip` from [here](/simple-mod-framework).
 2. Extract everything in the ZIP into a new folder. It can be anywhere, it doesn't have to be in the game's folder.
 3. Run `Simple Mod Framework.exe` in it.
 4. Go to the *Mods* page, and choose your copy of the game in *Game install*.

If you still have version 2, don't extract version 3 over it: give it a folder of its own. Add your mods to version 3 again
with *Add a Mod*, as [below](#upgrading-mods-from-version-2).

## Using mods
 1. On the *Mods* page, click *Add a Mod* and select the ZIP or 7z file of the mod you downloaded.
 2. Click *Enable* next to the mod.
 3. If the mod has options, click the gear next to it to choose them.
 4. Click *Apply Mods* and wait until it says *Deployment successful*.
 5. Start the game like you normally would.

Nothing changes in the game until you click *Apply Mods*, also when you disable a mod or change its options. Close the game
first.

Mods are deployed from top to bottom. If two of them replace the same file, the lower one wins.

On the *Profiles* page you can save the list of enabled mods with their options, to switch between lists.

## Making mods
These are the basics. For everything else, see [Structure of a mod](https://simple-mod-framework.gitbook.io/docs/structure-of-a-mod) and
[Manifest format](https://simple-mod-framework.gitbook.io/docs/manifest-format) in SMF's documentation.

A mod is a folder in SMF's `Mods` folder, with a `manifest.json` that describes it and a folder with its files. The folder
has the same name as the mod's `id`:

```
Mods/
├─ MyName.MyMod/
│  ├─ manifest.json
│  ├─ content/
│  │  ├─ my change.entity.patch.json
```

The smallest manifest looks like this:

```json
{
    "$schema": "https://raw.githubusercontent.com/hitman-rs/simple-mod-framework/main/docs/.gitbook/assets/manifest-schema.json",
    "id": "MyName.MyMod",
    "name": "My Mod",
    "description": "What my mod does.",
    "authors": ["My Name"],
    "version": "1.0.0",
    "frameworkVersion": "3.0.2",
    "url": null,
    "conditions": { "supportedGames": ["h3"] },
    "data": {
        "contentFolders": ["content"]
    }
}
```

 * `supportedGames`: `h1`, `h2` and `h3` are the HITMAN games, and `fl` is 007 First Light.
 * `url`: the mod's page on GitHub, ModWorkshop or Nexus Mods, where SMF checks for updates. Keep it `null` until the mod
   has one.
 * `contentFolders`: the folders with the mod's files. Put the files in them in any way you like, with or without folders of
   their own. SMF works out which of the game's partitions (chunks) each file belongs in, and makes sure everything that a
   file refers to is there too.

The type of a file is told by the end of its name, such as `.entity.json` or `.entity.patch.json`. Any other game file goes
in as it is, named by its hash and type in capitals, like `00EF23669E24D8F7.NAVP`. If it refers to other files, it needs its
`.metadata.json` next to it, like `00908BF8682B6AB3.MJBA.metadata.json`. GlacierKit saves both when you extract a file.

 * Turn on *Enable mod developer mode* on the *Settings* page for a few extra tools.
 * To start quickly, use the [mod template](https://github.com/hitman-rs/smf-mod) on GitHub. It also makes the releases of
   your mod, with a list of changes for its users.
 * After changing a file, click *Apply Mods* again and restart the game.
 * Read the warnings that SMF shows after it deploys. They tell you about files it didn't use and about references to files
   that don't exist, which can crash the game.
 * To share the mod, put the files in its folder in a ZIP file, with `manifest.json` at the top level.

These guides make a mod from start to finish:

* [Custom Campaigns](/docs/modding/hitman/guides/customcampaigns)
* [Suit Modding](/docs/modding/hitman/guides/suitmodding)
* [NPC Swap](/docs/modding/hitman/guides/npc_swap_tutorial)

## Upgrading mods from version 2
Version 3 can't use mods made for version 2 as they are. *Add a Mod* converts them for you: select the ZIP of the mod, and SMF
upgrades it as it adds it. Don't copy a version 2 mod into the `Mods` folder, or edit it by hand.

If you made the mod, continue with the upgraded folder in version 3's `Mods` folder. These are the biggest changes:

 * The chunk folders and the manifest's `dependencies` and `packagedefinition` are gone, as SMF works them out itself. The
   upgrade keeps the folders, with the names of the partitions (`chunk0` becomes `super`), but you can move the files.
 * The manifest has a new format, with the folders and texts in `data`. The texts in `localisation` are sorted by key and
   then by language.
 * Every option has an `id`. The upgrade makes them up, so change them to something you can read.
 * Entities are in the format of QuickEntity 3.2, which GlacierKit 2 uses too, and textures are a `.texture.json` with a
   `.texture.png` or `.texture.dds`.
 * Extracted game files have a `.metadata.json` instead of a `.meta` or `.meta.json`.

Scripts can't be converted, and have to be written again. SMF's documentation explains
[every change](https://simple-mod-framework.gitbook.io/docs/migration-from-v2/migration-from-smfv2).
