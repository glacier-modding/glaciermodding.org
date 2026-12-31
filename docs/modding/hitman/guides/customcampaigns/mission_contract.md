---
sidebar_position: 8
description: Mission Contracts
---

# Mission Contract

For this tutorial, we will go over creating a custom mission contract.

## Creating the `mission_bank.contract.json` file

In GlacierKit, in the `shared/` folder, create a new folder named `Mission Contracts`. In that folder create a new file named `mission_bank.contract.json`, click it, and set its contents to:

```json
{
	"Data": {
		"EnableSaving": true,
		"Objectives": [],
		"GameDifficulties": [
			{ "Difficulty": "easy", "Bricks": [] },
			{ "Difficulty": "normal", "Bricks": [] },
			{ "Difficulty": "hard", "Bricks": [] }
		],
		"Bricks": [],
		"DevOnlyBricks": [],
		"Entrances": ["[INSERT NEW UUID FOR THE ENTRANCE]"],
		"GameChangers": [],
		"GameChangerReferences": []
	},
	"Metadata": {
		"Id": "[INSERT UUID FOR THE MISSION]",
		"IsPublished": true,
		"Title": "UI_BANK_TITLE",
		"Description": "UI_BANK_DESC",
		"CodeName_Hint": "New York",
		"ScenePath": "assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity",
		"TileImage": "images/campaign_demo/bank/tile.jpg",
		"Location": "LOCATION_GREEDY_RACCOON",
		"LastUpdate": "2025-05-02T19:44:00.000Z",
		"CreationTimestamp": "2025-05-02T19:44:00.000Z",
		"CreatorUserId": "[INSERT GENERATED CREATOR USER ID]",
		"Type": "mission",
		"Release": "3.0.0",
		"Entitlements": ["H2_LEGACY_EXPANSION"]
	},
	"UserData": {},
	"SMF": {}
}
```

In the `Entrances` field enter a new UUID for the new entrance, for instance:
`"Entrances": ["8e2bdc62-905d-43c1-8d91-3dceb8506a77"],`    

In the `Id` field enter the same UUID for this mission that you created for the `storyconfig.JSON.patch.json` file.

In this example, we are creating a custom mission for the New York location, so the `Location` field is set to `LOCATION_GREEDY_RACCOON`, the `CodeName_Hint` field is set to `New York`, and the `Entitlements` field list is set to `H2_LEGACY_EXPANSION`.

Set the `CreatorUserId` to your personal `CreatorUserId` if there is one that you use, or a new UUID generated with GlacierKit. It's not really used anywhere currently, but maybe down the line it will be.    

Press the save button.

## Create the mission tile image
In the `blobs/images/campaign_demo` folder, create a new folder named `bank`, and in that folder, create a new image file for named `tile.jpg` with a resolution of 693 by 517.
![bank_tile_template.jpg](/img/customcampaigns/bank_tile_template.jpg)
> Here is an example you can use for the `tile.jpg` file 

## Deploying mod
Let's deploy the mod and see what it looks like. In Simple Mod Framework, go to the `Mods` page, click `Enable` next to the mod if it isn't enabled yet, and then click `Apply Mods`. The bank mission's scene doesn't exist yet, so you can ignore a warning about that.

Go to the `Campaigns` tab and you will see the new `Hitman Campaign Demo` campaign.

When you click on the `Hitman Campaign Demo` tile, you will see the new bank mission.  
![/img/customcampaigns/mission_list.jpg](/img/customcampaigns/mission_list.jpg)

If you click on that mission, you will see the mission menu on the Objectives tab.
![/img/customcampaigns/mission_briefing_tab.jpg](/img/customcampaigns/mission_briefing_tab.jpg)

If you click on the briefing tile, you will see our custom briefing.
![/img/customcampaigns/mission_briefing.jpg](/img/customcampaigns/mission_briefing.jpg)

If you click the Planning tab, you will see that it shows our new starting location.
![/img/customcampaigns/objectives.jpg](/img/customcampaigns/objectives.jpg)

If you click the new location, it will show our new starting location as the only option.
![/img/customcampaigns/starting_locations.jpg](/img/customcampaigns/starting_locations.jpg)

If you go back and press the Play button, the game will crash, as we haven't actually created this scene.

## Saving your work
Now seems like a good time to make another commit. In GlacierKit, open the `Git` tab, choose `New feature` for the type, and enter this message:
```
add the bank mission to the menus
```
As the mission can't be played yet, we don't want a new version of the mod. So click `Commit locally` this time.

## Next Steps
Now that we have the menus set up for our new mission, lets make a new scene file and a new scenario file for it.