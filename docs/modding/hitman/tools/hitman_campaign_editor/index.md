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
challenges and mastery like the game's menus do. Click on a text or an image to change it, and the editor writes the change
to every file that needs it, including the [Peacock](https://thepeacockproject.org) plugin.

![The mission screen, with the briefing and the objectives](/img/hitman_campaign_editor/mission.jpg)

It doesn't make scenes. For those, use [GlacierKit](/docs/modding/hitman/tools/glacierkit), with the scene path and the UUIDs
that the editor shows. The [Custom Campaign and Missions](/docs/modding/hitman/guides/customcampaigns) guide makes a whole
campaign with both, step by step, and explains what is in the files.

## Installation
Download the file for your system from the link above, and run it. The builds aren't signed with a paid certificate, so your
system may warn you the first time:

 * **Windows**: choose *More info*, then *Run anyway*.
 * **macOS**: open the app once, then go to *System Settings > Privacy & Security* and choose *Open Anyway*.

When there is a new version, the start page offers to install it.

If HITMAN 3 is installed, the editor also shows the images that come with the game, and knows which texts and items exist. If
it can't find the game, choose its folder in *Options*. The editor only reads the game's files, and never changes them.

## Opening a mod
 * **Open a mod**: pick the folder that has the mod's `manifest.json`.
 * **New mod**: pick an empty folder. The editor makes the `manifest.json` for you.

To put the mod on GitHub and get releases from it, make it with GlacierKit first, as on the
[Creating a Campaign Mod](/docs/modding/hitman/guides/customcampaigns/creating_mod) page, and then open it here.

## Finding your way around

| Menu | What's in it |
|---|---|
| **Campaigns** | The campaigns and their missions. Open a mission for its briefing, objectives, starting locations, stashes, exits and scene. |
| **Destinations** | The locations, with their missions, challenges, mastery rewards, images, and pictures on the career page. |
| **Characters** | The characters that the mod adds, with the targets first. |
| **Career** | Suits, and everything that can be unlocked. |
| **Items** | The items that the mod adds. |
| **Texts** | Every text in the mod, with its key. |
| **UUIDs** | Every UUID in the mod, with a search and a button to copy it. |
| **Issues** | The mistakes that the editor found. |
| **Options** | The mod's name and version, the game folder, and updates. |

 * **Texts**: click on a title or a description, and type.
 * **Images**: point at an image and click the button on it, or drop an image file on it. You can move and zoom the image
   before it's used.
 * **Translations**: pick a language at the top right. Texts without a translation show in English.
 * **UUIDs**: click on one to copy it, for instance to use it in a scene.
 * **Help**: click *?* at the top right or press F1, and point at anything to read what it does. Press Esc when you're done.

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
| Images | The `blobs` folder | [Campaign Menu](/docs/modding/hitman/guides/customcampaigns/campaign_menu) |
| Challenges, mastery, and a copy of the rest for Peacock | The `.plugin.js` file | [Creating a Peacock Plugin](/docs/modding/hitman/guides/customcampaigns/peacock_plugin) |

## Pictures on the career page
The statistics on the game's career page show a silhouette for each location. To choose one, open a destination, go to
*Details* and click on *Career picture*. You can use a picture from the game, or your own image, which the editor turns into a
silhouette. Images with a transparent background work best.

Previews and your own images need [Java](https://adoptium.net) 8 or newer on your computer. Players don't need it.
