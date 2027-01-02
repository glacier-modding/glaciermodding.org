---
sidebar_position: 7
title: Changing the Game's Content
description: Editing the campaigns, missions, characters, items and texts of the game
---

# Changing the Game's Content
The editor can also change what comes with the game, such as the text of a briefing, the objectives of a mission, or the name
of an item.

1. Open the mod that the changes should go to.
2. Go to *Options* > *Editor*, and turn on *Show the game's content*.
3. To see the challenges and the mastery of the game too, choose the folder of Peacock there. They come from Peacock.

*Campaigns* and *Destinations* now show the ones of the game next to yours. *Characters*, *Career* and *Items* have a
*From the game* list with a search.

![The campaigns of the game, next to the one of the mod](/img/hitman_campaign_editor/game_campaigns.jpg)

Change them like your own. The editor never changes the files of the game or of Peacock, and saves only what's different, as
patches in your mod. *Use the game's again* takes a change out of it.

| What you change | Where it's saved |
|---|---|
| Texts | `Game texts/*.localisation.patch.json`, only for the language that you've changed |
| Characters, suits, items and unlockables | The `.repository.json` and `.unlockables.json` files, only with what's different |
| Missions | `Game missions/[UUID].contract.json`, and a patch for starting locations and stashes |
| Campaigns | The patch of the story config, and the Peacock plugin |
| Destinations, challenges and mastery | The Peacock plugin |

If two mods change the same thing, the one that is deployed last wins.
