---
sidebar_position: 1
title: Hitman Campaign Editor
description: Editing campaigns, missions, destinations, challenges and mastery visually, and finding mistakes in them
---

# Hitman Campaign Editor

:::info
Hitman Campaign Editor can be downloaded from [here](/hitman-campaign-editor)

Source code can be found at [https://github.com/dbierek/HitmanCampaignEditor](https://github.com/dbierek/HitmanCampaignEditor)
:::

A visual editor for custom campaigns in HITMAN: World of Assassination. It opens a mod for the
[Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework), and shows its campaigns, missions, destinations,
challenges, mastery, cutscenes, dialogue and music like the game's menus do. Click on a text or an image to change it, and the editor writes the change
to every file that needs it, including the [Peacock](https://thepeacockproject.org) plugin.

![The mission screen, with the briefing and the objectives](/img/hitman_campaign_editor/mission.jpg)

It doesn't make scenes. For those, use [GlacierKit](/docs/modding/hitman/tools/glacierkit), with the scene path and the UUIDs
that the editor shows.

:::tip Tutorials and guides
[Tutorials and Guides](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials) has an overview of how to make a campaign, and a tutorial for each of the other features. The
[Custom Campaign and Missions](/docs/modding/hitman/guides/customcampaigns) guide makes a whole campaign step by step, and explains what is in the files.
:::

## Installation
Download the file for your system from the link above, and run it. The builds aren't signed with a paid certificate, so your
system may warn you the first time:

 * **Windows**: choose *More info*, then *Run anyway*.
 * **macOS**: open the app once, then go to *System Settings > Privacy & Security* and choose *Open Anyway*.

When there is a new version, the start page offers to install it.

If HITMAN 3 is installed, the editor also shows the images that come with the game, and knows which texts and items exist. If
it can't find the game, choose its folder in *Options* > *Editor*. The editor only reads the game's files, and never changes
them.

Some features need another program on your computer. Players of your mod don't need any of them:

| Program | What it's for |
|---|---|
| [FFmpeg](https://ffmpeg.org/download.html) | Playing and adding cutscenes, recordings and music |
| [Java](https://adoptium.net) 8 or newer | Pictures on the career page |

## Opening a mod
Click *Open a mod*, and pick the folder that has the mod's `manifest.json`. The start page also lists the mods that you've
opened before.

![The start page](/img/hitman_campaign_editor/start.jpg)

To start a new mod, create it in GlacierKit first, as on the [Creating a Campaign Mod](/docs/modding/hitman/guides/customcampaigns/creating_mod) page, and then open
its folder here.

## Finding your way around

| Menu | What's in it |
|---|---|
| **Campaigns** | The campaigns and their missions. Open a mission for its briefing, objectives, starting locations, stashes, exits and scene. *Change the order* moves your campaigns between the ones of the game. |
| **Media** | [Cutscenes](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials/cutscenes), [dialogue](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials/dialogue) and [music](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials/music). |
| **Destinations** | The locations, with their missions, challenges, mastery rewards, images, and pictures on the career page. |
| **Characters** | The characters that the mod adds, with the targets first. |
| **Career** | Suits, and everything that can be unlocked, in the categories of the game's inventory. |
| **Items** | The items that the mod adds. Click *Stats* to [change a weapon](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials/weapons). |
| **Texts** | Every text in the mod, with its key. |
| **UUIDs** | Every UUID in the mod, with a search and a button to copy it. |
| **Issues** | The mistakes that the editor found. |
| **Options** | The mod's name and version, the [options for players](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials/player_options), and the settings of the editor, such as the game folder. |

 * **Texts**: click on a title or a description, and type.
 * **Images**: point at an image and click the button on it, or drop an image file on it. Then drag the box to the part that
   you want to use. The editor saves it in the size that the game needs.
 * **Translations**: pick a language at the top right. Texts without a translation show in English.
 * **UUIDs**: click on one to copy it, for instance to use it in a scene.
 * **Going back**: press Ctrl+[ and Ctrl+], or click the arrows at the top right, to go to the pages that you've seen before.
 * **Help**: click *?* at the top right or press F1, and point at anything to read what it does. Press Esc when you're done.

![Choosing the part of an image to use](/img/hitman_campaign_editor/crop.jpg)

## Saving
Nothing is written until you save. *See changes* shows every file that will change, line by line.

![The changes before saving](/img/hitman_campaign_editor/changes.jpg)

Saving only changes the values that you've edited, so the comments, the formatting and your own code in the plugin stay as
they are. The old versions of the files go to a backup folder. If another program changed a file in the meantime, the editor
asks before it overwrites it.

Then deploy the mod with Simple Mod Framework, and restart the Peacock server if you use it.

## Finding mistakes
*Issues* lists what's wrong with the mod:

 * texts, images, items and rewards that are neither in the mod nor in the game,
 * invalid UUIDs, and UUIDs that are used twice,
 * missions, starting locations and destinations that the Peacock plugin or the planning contract doesn't have.

Yellow and red labels mark the same things in the other menus, and some issues have a button that fixes them. This also works
for mods that weren't made with the editor.

![The list of issues](/img/hitman_campaign_editor/issues.jpg)

The editor can't check what happens inside a scene.

## Which files it edits
The editor works on the same files that you would edit by hand, so you can switch between the two whenever you like:

| What | Where it's saved | Explained in |
|---|---|---|
| Campaigns | `storyconfig.JSON.patch.json` | [Campaign Menu](/docs/modding/hitman/guides/customcampaigns/campaign_menu) |
| Briefing, objectives | `.contract.json` files | [Mission Contract](/docs/modding/hitman/guides/customcampaigns/mission_contract), [Creating Objectives](/docs/modding/hitman/guides/customcampaigns/objectives) |
| The map of starting locations, stashes and exits | The planning contract, `menumapsetup` and a patch for `mainmenu` | [Planning Contract](/docs/modding/hitman/guides/customcampaigns/planning_contract), [Menu Map Setup](/docs/modding/hitman/guides/customcampaigns/menumapsetup) |
| Characters, outfits, suits and items | The `.repository.json` file | [Repository File](/docs/modding/hitman/guides/customcampaigns/repository) |
| Destinations, and what can be unlocked | The `.unlockables.json` file | [Unlockables File](/docs/modding/hitman/guides/customcampaigns/unlockables) |
| Texts | `localisation` in `manifest.json` | [Manifest File](/docs/modding/hitman/guides/customcampaigns/manifest) |
| Cutscenes, dialogue and music | The `Cutscenes`, `Dialogue` and `Music` folders in the content folder | The [tutorials](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials) |
| Options for players | `options` in `manifest.json`, and a folder for each option | [Options for Players](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials/player_options) |
| Images | The `blobs` folder | [Campaign Menu](/docs/modding/hitman/guides/customcampaigns/campaign_menu) |
| Challenges, mastery, and a copy of the rest for Peacock | The `.plugin.js` file | [Creating a Peacock Plugin](/docs/modding/hitman/guides/customcampaigns/peacock_plugin) |
