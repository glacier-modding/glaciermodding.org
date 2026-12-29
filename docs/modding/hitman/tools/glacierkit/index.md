---
sidebar_position: 1
title: GlacierKit
description: Details about GlacierKit
---

# GlacierKit

:::info
GlacierKit can be downloaded from [here](/glacierkit)

Source code can be found at [https://github.com/atampy25/glacierkit](https://github.com/atampy25/glacierkit)
:::

An integrated modding tool for the HITMAN World of Assassination trilogy and 007 First Light, by Atampy26. With it you can:

 * browse, search, preview and extract the files of HITMAN, HITMAN 2, HITMAN 3 and 007 First Light,
 * edit entities (templates, bricks and scenes) and entity patches in the [QuickEntity](https://github.com/atampy25/quickentity-rs)
   format, visually or as JSON,
 * edit repository and unlockables patches,
 * search inside the contents of the game's files,
 * work with [ZHMModSDK](/docs/modding/hitman/tools/zhmmodsdk)'s Editor, to move entities in the running game and sync
   the changes back.

It works on mod folders for the [Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework), and knows the
files that your mod adds to the game.

:::warning
GlacierKit 2 saves entities in the format of QuickEntity 3.2, for version 3 of Simple Mod Framework. Upgrade a mod made for
version 2 [with Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework#upgrading-mods-from-version-2) before
you open it.
:::

#### Installation:
Download the latest release from the link above and run the installer. GlacierKit updates itself: when there's a new
version, it offers to install it when it starts.

The first time you open it, pick your mod's folder as the project, then choose your copy of the game in the
*Settings* tool, as shown in the [Overview](/docs/modding/hitman/tools/glacierkit/tutorials/overview).

#### Usage:
Step by step tutorials are in the [Tutorials](/docs/modding/hitman/tools/glacierkit/tutorials) section, starting with
the [Overview](/docs/modding/hitman/tools/glacierkit/tutorials/overview).
