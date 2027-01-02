---
sidebar_position: 8
description: Mission Contracts
---

# Mission Contract

For this tutorial, we will go over creating a custom mission contract. It has the title, the briefing, the objectives, and everything else that the game needs to know about the mission.

## With the Campaign Editor
The contract is already there, so we only have to fill in the rest. On the `Campaigns` page, click on the image of the `Bank` mission.

1. Click on the title, and change it to `Bank mission`.
2. Click on the briefing below `Objectives`, and change it to `I need to take out Target McTargetface.`
3. Go to `Play`, and give the mission an image, which is the tile in the menu. Here is an example that you can use:  
   ![bank_tile_template.jpg](/img/customcampaigns/bank_tile_template.jpg)
4. Click `Save`.

![editor_play.jpg](/img/customcampaigns/editor_play.jpg)

`Play` also shows the path of the scene, `assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity`. It says that the scene isn't in the mod yet, which is right, as we'll make it on the next page.

The mission doesn't have any objectives yet. We'll add one when we have a target.

To see what the mission looks like in the game, go on with [Deploying the mod](#deploying-the-mod).

:::info Under the hood
The next sections show what's in the mission contract. If you've used the editor, there's nothing left to do there. You can also see the whole contract in the editor: open `Contract as JSON` at the bottom of `Play`. To do it by hand instead, follow these steps.
:::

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

Then add the texts for the title and the briefing to the `localisation` section of the `manifest.json` file:
```json
"UI_BANK_TITLE": { "english": "Bank mission" },
"UI_BANK_DESC": { "english": "I need to take out Target McTargetface." }
```

## Create the mission tile image
In the `blobs/images/campaign_demo` folder, create a new folder named `bank`, and in that folder, create a new image file for named `tile.jpg` with a resolution of 693 by 517.
![bank_tile_template.jpg](/img/customcampaigns/bank_tile_template.jpg)
> Here is an example you can use for the `tile.jpg` file 

## Deploying the mod
Let's deploy the mod and see what it looks like. In Simple Mod Framework, go to the `Mods` page, click `Enable` next to the mod if it isn't enabled yet, and then click `Apply Mods`. If you've used the Campaign Editor, the mod has a Peacock plugin. As plugins can run any code on the user's computer, Simple Mod Framework asks for permission first, so allow it. The bank mission's scene doesn't exist yet, so you can ignore a warning about that.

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