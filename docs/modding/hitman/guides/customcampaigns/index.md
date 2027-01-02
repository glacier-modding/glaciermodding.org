---
sidebar_position: 0
description: Getting started with Campaign creation
---

# Custom Campaign and Missions

In this category you will find a series of guides related to creating a new campaign for Hitman: World of Assassination. These guides will provide all the information needed to create a new campaign that can be played in Hitman: WoA in Offline mode, as well as on the Peacock server in Online mode.

# Requirements

This is a list of tools that are essential for any kind of Hitman modding. The tutorials will assume you have them installed and will ask you to make frequent use of them. We will also be installing a few more tools along the way.

-   [Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework)
-   [GlacierKit](/glacierkit)
-   [Hitman Campaign Editor](/hitman-campaign-editor)
-   A text editor for JSON files. GlacierKit can edit them too, so this is optional, but searching through all files of the mod is easier with an editor like [VSCode](https://code.visualstudio.com/Download) or [WebStorm](https://www.jetbrains.com/webstorm/).
-   A program to extract and archive ZIP files (such as [7-Zip](https://www.7-zip.org/))

## Example Mod
If you'd like to follow along with an example that uses this guide, it is available here:

### [Hitman Campaign Demo](https://github.com/dbierek/HitmanCampaignDemo)

## Two ways to edit a campaign
A campaign has two sides, and each has its own tool:

| What | Tool |
|---|---|
| The **scenes**: the level, the NPCs, and everything that happens in a mission | GlacierKit |
| The **menus**: campaigns, briefings, objectives, starting locations, destinations, challenges, mastery, and the Peacock plugin | [Hitman Campaign Editor](/docs/modding/hitman/tools/hitman_campaign_editor), or JSON files that you edit by hand |

One thing in the menus is often in several files, which all have to agree with each other. A starting location, for instance, is in five of them. Hitman Campaign Editor shows it as one thing, and writes it to all of those files.

So on the pages that are about the menus, you'll first see how to do it **with the Campaign Editor**. After that comes a box like this one:

:::info Under the hood
Everything below it is what the editor changes in the files. If you've used the editor, it's already done, so you only have to read it, and not do it again.
:::

It's still worth reading. You'll know where to look when something doesn't work, and you can change things that the editor has no button for. If you'd rather do everything by hand, skip the part about the editor, and follow the rest of the page.

You can switch between the two whenever you like, as the editor opens the same files. There are only two things to look out for:

* The editor picks the names of new files, text keys and images by itself, and generates the UUIDs. So they may be different from the ones in this guide. When a later page needs one of them, use the one from your own files.
* Save your files in GlacierKit before you save in the Campaign Editor, and the other way around. If a file has changed in the meantime, the Campaign Editor asks before it overwrites it.

The editor can do more than this guide needs, such as cutscenes, dialogue, and options for players. The [Tutorials and Guides](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials) of the editor show how.

## Next Steps
Let's get modding!