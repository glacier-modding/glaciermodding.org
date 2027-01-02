---
sidebar_position: 44
description: Mastery levels, and rewards to unlock
---

# Mastery

Every location of the game has mastery levels, which unlock starting locations, stashes and equipment. For this tutorial, we will give Modtown ten levels, with a reward for each one after the first:

| Level | Reward |
|---|---|
| 2 | Starting location: Inside the House |
| 3 | Stash: Behind the Reception |
| 4 | Starting location: Back Alley |
| 5 | Super Sidekick's suit |
| 6 | Starting location: At the Drink Tables |
| 7 | Starting location: DJ Booth |
| 8 | Starting location: On the Tower |
| 9 | Large stash: On the Tower |
| 10 | Super Targetman's suit |

Each level takes 4,500 XP. The [challenges](challenges.md) give 68,000 altogether, so there's no need to do all of them.

Like challenges, mastery comes from the server, so this only works with Peacock.

> When playing offline, nothing is locked.

## With the Campaign Editor
First, add the suit, so that it can be a reward:

1. Go to `Career > Suits`, and click `New suit`. Enter `Super Sidekick`, and click `Add`.
2. Now change its name to `Super Sidekick's Suit`, and its description to `An open jacket, a long tie and a bowler hat. Every hero needs a sidekick.` As we've entered the short name first, its ID is `TOKEN_OUTFIT_HERO_SUPER_SIDEKICK`, like on this page.
3. Give it an image.

Do the same for Super Targetman's suit. Then add the levels:

1. Go to `Destinations`, open `Modtown`, and go to `Mastery`.
2. Choose each reward from the table under `Add a reward from this mod…`.
3. Set the `Highest level` to `10` and the `XP per level` to `4500`, and check the `Level` of each reward. Next to it, the editor shows whether the challenges give enough XP.
4. Click `Save`.

![editor_mastery.jpg](/img/customcampaigns/editor_mastery.jpg)

The editor can't make the outfit that 47 wears. You still need the three files from [A suit as a reward](#a-suit-as-a-reward), and the `localisedLines` from [The texts](#the-texts). Your suit has a UUID of its own, so replace `b39a3c77-a41c-4c6a-901f-3df8a77d522f` with its `Repository` UUID in the patch file and in the `localisedLines`. For Super Targetman's suit, replace `e4b6a0d2-7c35-4f18-9a6e-52d8c1f3b907`.

:::info Under the hood
The rest of this page shows what's in the plugin and in the other files. To do it by hand instead, follow these steps.
:::

## Adding the levels
In the plugin, below the challenges, add this:
```js
	controller.masteryService.registerMasteryData({
		LocationId: "LOCATION_PARENT_MODLANDIA",
		GameVersions: ["h3"],
		MaxLevel: 10,
		XpPerLevel: 4500,
		HideProgression: false,
		Drops: [
			{
				Id: "STARTING_LOCATION_MODTOWN_HOUSE",
				Level: 2
			},
			{
				Id: "AGENCYPICKUP_MODTOWN_RECEPTION",
				Level: 3
			},
			{
				Id: "STARTING_LOCATION_MODTOWN_ALLEY",
				Level: 4
			},
			{
				Id: "TOKEN_OUTFIT_HERO_SUPER_SIDEKICK",
				Level: 5
			},
			{
				Id: "STARTING_LOCATION_MODTOWN_SERVER",
				Level: 6
			},
			{
				Id: "STARTING_LOCATION_MODTOWN_DJ",
				Level: 7
			},
			{
				Id: "STARTING_LOCATION_MODTOWN_TOWER",
				Level: 8
			},
			{
				Id: "AGENCYPICKUP_MODTOWN_TOWER",
				Level: 9
			},
			{
				Id: "TOKEN_OUTFIT_HERO_SUPER_TARGETMAN",
				Level: 10
			}
		]
	})
	controller.masteryService.rebuildDropIndexes("h3")
```
| Field | What it does |
|---|---|
| `MaxLevel` | The highest level. |
| `XpPerLevel` | How much XP it takes to get to the next one. |
| `Drops` | The rewards. `Id` is the name of an unlockable, and `Level` is when the player gets it. |

The last line matters: Peacock makes a list of all rewards when it starts, before it loads the plugins. This makes it do that again.

Our location also needs the starting progression from the [Creating a Peacock Plugin](peacock_plugin.md) page. If you haven't added that `userDefault` part, do it now.

> An unlockable that isn't in any `Drops` list is available from the start.

## A suit as a reward
The starting locations and the stashes are unlockables already, from the [Starting Locations](starting_locations.md) page. The suit is new. We'll take the outfit that we made for Super Sidekick, and make a version for 47.

That takes three files:

| File | What it is |
|---|---|
| [charset_agent47_super_sidekick.entity.json](/files/customcampaigns/charset_agent47_super_sidekick.entity.json) | The charset, with the outfit as `HeroA`. That's the kind that 47 uses. |
| [outfit_agent47_super_sidekick_v0.entity.json](/files/customcampaigns/outfit_agent47_super_sidekick_v0.entity.json) | The outfit. It's Super Sidekick's, but with 47's head. |
| [globaldata_super_sidekick_suit.entity.patch.json](/files/customcampaigns/globaldata_super_sidekick_suit.entity.patch.json) | A patch for `globaldata.brick`, which is where the game keeps all of 47's suits. |

Download them, and save them in the `modland/Outfits` folder. You already have the second one, if you made the disguise on the [Enforcers](enforcers.md) page. If you used other names for Super Sidekick's outfit, change the paths in the outfit file.

> The charset has to be referenced as `.pc_entitytemplate`, and not as `.pc_entitytype`. Otherwise, the game crashes.

### The repository
Add a new item to the repository, with the UUID `b39a3c77-a41c-4c6a-901f-3df8a77d522f`, which is the one in the patch:
```json
{
	"CommonName": "CHAR_Global_Hero_Super_Sidekick_M",
	"Description": "UI_TOKEN_OUTFIT_HERO_SUPER_SIDEKICK_DESC",
	"HeroDisguiseAvailable": true,
	"Image": "images/campaign_demo/modtown/sidekick_suit.jpg",
	"IsHitmanSuit": true,
	"Name": "UI_TOKEN_OUTFIT_HERO_SUPER_SIDEKICK_NAME",
	"Category": "",
	"ImageTransparent": "",
	"TokenID": "TOKEN_OUTFIT_HERO_SUPER_SIDEKICK"
}
```

### The unlockable
```json
"TOKEN_OUTFIT_HERO_SUPER_SIDEKICK": {
	"Guid": "[NEW UUID]",
	"Type": "disguise",
	"Subtype": "classic",
	"RMTPrice": -1,
	"GamePrice": -1,
	"IsPurchasable": false,
	"IsPublished": true,
	"IsDroppable": false,
	"Capabilities": [],
	"Qualities": {},
	"Properties": {
		"Quality": 4,
		"Rarity": "common",
		"LoadoutSlot": "disguise",
		"IsConsumable": false,
		"RepositoryId": "b39a3c77-a41c-4c6a-901f-3df8a77d522f",
		"OrderIndex": 21
	},
	"Rarity": "common"
},
```

### The texts
The name and the description of a suit are in two places. The first one is the menu, with the usual keys in the `localisation` section:
```json
"UI_TOKEN_OUTFIT_HERO_SUPER_SIDEKICK_NAME": {
	"english": "Super Sidekick's Suit"
},
"UI_TOKEN_OUTFIT_HERO_SUPER_SIDEKICK_DESC": {
	"english": "An open jacket, a long tie and a bowler hat. Every hero needs a sidekick."
}
```

The second one is the mission, for when 47 changes back into it. Add these to `localisedLines`:
```json
"[assembly:/localization/hitman6/conversations/ui/pro/online/repository/outfits_hero.sweetmenutext?/b39a3c77-a41c-4c6a-901f-3df8a77d522f_hitman6_hero_super_sidekick_m_name_.sweetline].pc_sweetline": "UI_TOKEN_OUTFIT_HERO_SUPER_SIDEKICK_NAME",
"[assembly:/localization/hitman6/conversations/ui/pro/online/repository/outfits_hero.sweetmenutext?/b39a3c77-a41c-4c6a-901f-3df8a77d522f_hitman6_hero_super_sidekick_m_description_.sweetline].pc_sweetline": "UI_TOKEN_OUTFIT_HERO_SUPER_SIDEKICK_DESC"
```

And save a picture as `blobs/images/campaign_demo/modtown/sidekick_suit.jpg`.

![mastery_suit.jpg](/img/customcampaigns/mastery_suit.jpg)

### Another suit
Super Targetman's suit is the reward for level 10, and works in the same way. Save these three files in the `modland/Outfits` folder too:

| File | What it is |
|---|---|
| [charset_agent47_super_targetman.entity.json](/files/customcampaigns/charset_agent47_super_targetman.entity.json) | The charset. |
| [outfit_agent47_super_targetman_v0.entity.json](/files/customcampaigns/outfit_agent47_super_targetman_v0.entity.json) | Super Targetman's outfit, but with 47's head. |
| [globaldata_super_targetman_suit.entity.patch.json](/files/customcampaigns/globaldata_super_targetman_suit.entity.patch.json) | The patch for `globaldata.brick`. |

Then make copies of the item in the repository, the unlockable and the four texts, and change these in them:

| In the first suit | In this one |
|---|---|
| `b39a3c77-a41c-4c6a-901f-3df8a77d522f` | `e4b6a0d2-7c35-4f18-9a6e-52d8c1f3b907` |
| `SUPER_SIDEKICK` | `SUPER_TARGETMAN` |
| `super_sidekick` | `super_targetman` |
| `Super_Sidekick` | `Super_Targetman` |
| `sidekick_suit.jpg` | `targetman_suit.jpg` |
| `"OrderIndex": 21` | `"OrderIndex": 22` |

Give the unlockable a new UUID as its `Guid`, and write a new name and description. Save his picture as `blobs/images/campaign_demo/modtown/targetman_suit.jpg`.

> Each suit needs its own patch file, and the entities in it need IDs that no other patch uses.

## Testing
Redeploy, restart the Peacock server, and start the game. Go to `Destinations`, and choose Modlandia. The mastery page should list all of the rewards.

![mastery.jpg](/img/customcampaigns/mastery.jpg)

Do a few challenges, finish the mission, and see whether the level goes up. To test the rewards without playing for them, turn off `enableMasteryProgression` in the options of Peacock. Then everything is unlocked.

If the page is empty, check that the `LocationId` is the one of the parent location.

## Wrapping up

That's it for this guide! After following this guide, you should now be able to:
1. Create a custom campaign
2. Modify an existing mission
3. Create a new mission from scratch
4. Create new NPCs, civilians and crowds
5. Use NavKit for the navigation and the minimap
6. Create new geometry
7. Give NPCs dramas with multiple acts, and have them interact with each other
8. Use trigger volumes
9. Add items, disguises, keys and poison
10. Make objectives
11. Set up trespassing areas, frisk zones, enforcers and security cameras
12. Let 47 climb, take cover, and hide in plain sight
13. Add starting locations, exits and stashes
14. Play an intro when the mission starts
15. Make a party with a DJ, lights and dancers
16. Play music that fits what's happening
17. Set up traps
18. Bring the mission online with Peacock, with challenges and mastery


Good luck and have fun creating custom campaigns!
