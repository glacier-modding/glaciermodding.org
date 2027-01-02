---
sidebar_position: 42
description: Creating a Peacock Plugin
---

# Creating a Peacock Plugin

[Peacock](https://thepeacockproject.org/) is a server that replaces the official one, and it lets mods add things to it. For this tutorial we will be [creating a Peacock Plugin](https://thepeacockproject.org/plugins) for our Hitman Campaign Demo mod.

This is where our campaign works:

| Mode | The campaign is in the menu | Our own objectives |
|---|---|---|
| Offline | Yes | Yes |
| Peacock | Only with a plugin | Yes |
| Official server | No | No |

The official server only knows the missions of the game. Changes to an existing mission's scene do work there, but the objectives stay the ones of the official contract.

Creating a plugin can be pretty technical, but we'll walk through each step and not get too much into the weeds. 

## With the Campaign Editor
The editor has made the plugin together with the campaign, and it has kept it up to date ever since. So the missions, the locations, the starting locations and the stashes are already in there. Only the link from one mission to the next is missing:

1. On the `Campaigns` page, open the `Bank mission`, and go to `Play`.
2. For `Next mission, for the Continue button`, choose `Modtown Throwdown mission`.
3. Click `Save`.

![editor_next_mission.jpg](/img/customcampaigns/editor_next_mission.jpg)

If you've changed a contract by hand, the plugin still has the old version of it. The `Issues` page tells you so. Click `Use the contract` there, and save, and they are the same again.

Then go on with [Trying it out](#trying-it-out).

:::info Under the hood
The next sections show how to write the plugin yourself. The one from the editor does the same things, but it's written a bit differently. You can add your own code to it, and the editor leaves that alone.
:::

## Updating the manifest file
Open your project folder in an IDE like WebStorm or VSCode or another text editor of your choice.

Open the `manifest.json` file and add this line inside `data`:
```json
    "peacockPlugins": ["HitmanCampaignDemo.plugin.js"],
```
## Creating the plugin file
In the root directory, next to the manifest file, create a new file called `HitmanCampaignDemo.plugin.js` and open it.

First off, we will need a few `requires`. Put these at the top of the new file:
```js
const { log, LogLevel } = require("@peacockproject/core/loggingInterop")
const { getVersionedConfig } = require("@peacockproject/core/configSwizzleManager")
```

Next we'll create our main function. This is what the Peacock server will run for our mod when it is started up.
```js
module.exports = function hitmanCampaignDemoPlugin(controller) {
    log(LogLevel.INFO, "Loading HitmanCampaignDemo Plugin...");
    log(LogLevel.INFO, "Done loading HitmanCampaignDemo Plugin.");
}
```

Now we'll add our first mission. In between the log functions, add this:
```js
    controller.addMission([CONTENTS OF THE MISSION_BANK.CONTRACT.JSON FILE]);
```
Replace `[CONTENTS OF THE MISSION_BANK.CONTRACT.JSON FILE]` with the entire contents of the `shared/Mission Contracts/mission_bank.contract.json` file.

Now we'll need to add the entrance for the bank mission:
```js
    controller.configManager.configs["Entrances"]["assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity"] = ["[BANK ENTRANCE REPOSITORY UUID]"]
```
Replace `[BANK ENTRANCE REPOSITORY UUID]` with the repository entry uuid for the bank mission's entrance.

Now we need to add the Modlandia Parent Location and Modtown Location:
```js
    const locations = controller.configManager.getVersionedConfig("LocationsData", "h3", false)
    locations.parents["LOCATION_PARENT_MODLANDIA"] = {
        "Id": "LOCATION_PARENT_MODLANDIA",
        "Guid": "[LOCATION_PARENT_MODLANDIA UNLOCKABLE UUID]",
        "DisplayNameLocKey": "",
        "GameAsset": "",
        "Type": "location",
        "Subtype": "location",
        "RMTPrice": -1,
        "GamePrice": -1,
        "IsPurchasable": false,
        "IsPublished": true,
        "IsDroppable": false,
        "Capabilities": [],
        "Qualities": {},
        "Properties": {
            "Icon": "images/locations/modlandia/tile.jpg",
            "LockedIcon": "images/locations/modlandia/tile.jpg",
            "DlcImage": "images/livetile/dlc/tile_hitman3.jpg",
            "DlcName": "GAME_STORE_METADATA_S3_GAME_TITLE",
            "IsLocked": false,
            "UpcomingContent": false,
            "UpcomingKey": "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
            "Background": "images/locations/modlandia/background.jpg",
            "Order": 0,
            "LimitedLoadout": false,
            "NormalLoadoutUnlock": "",
            "ProgressionKey": "LOCATION_MODLANDIA",
            "Season": 1,
            "RequiredResources": [
                "[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown.entity].entitytemplate",
            ],
            "Entitlements": [],
        },
    }
    locations.children["LOCATION_MODTOWN"] = {
        "Id": "LOCATION_MODTOWN",
        "Guid": "[LOCATION_MODTOWN UNLOCKABLE UUID]",
        "Type": "location",
        "Subtype": "sublocation",
        "RMTPrice": -1,
        "GamePrice": -1,
        "IsPurchasable": false,
        "IsPublished": true,
        "IsDroppable": false,
        "Capabilities": [],
        "Qualities": {},
        "Properties": {
            "ParentLocation": "LOCATION_PARENT_MODLANDIA",
            "Icon": "images/campaign_demo/modtown/tile.jpg",
            "LockedIcon": "images/campaign_demo/modtown/tile.jpg",
            "DlcImage": "images/livetile/dlc/tile_hitman3.jpg",
            "DlcName": "GAME_STORE_METADATA_S3_GAME_TITLE",
            "IsLocked": false,
            "UpcomingContent": false,
            "UpcomingKey": "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
            "Background": "images/campaign_demo/modtown/background.jpg",
            "Order": 0,
            "LimitedLoadout": false,
            "ProgressionKey": "LOCATION_MODTOWN",
            "CreateContractId": "[YOUR CREATOR ID FROM THE MODTOWN UNLOCKABLE]",
            "HideProgression": false,
            "RequiredResources": [
                "[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown.entity].entitytemplate",
            ],
            "Entitlements": [],
        },
    }
```
Note that these are basically just the Unlockables for the parent location and location, but we've made sure the `Id` field is set as well.

Replace `[LOCATION_PARENT_MODLANDIA UNLOCKABLE UUID]` with the UUID from the Modlandia Unlockable, `[LOCATION_MODTOWN UNLOCKABLE UUID]` with the UUID from the Modtown Unlockable, and `[YOUR CREATOR ID FROM THE MODTOWN UNLOCKABLE]` with your Creator ID from the Modtown Unlockable. 

Next we'll need to specify that our Modtown Throwdown mission takes place at this location:
```js
    controller.missionsInLocation.h3["LOCATION_MODTOWN"] = ["[MODTOWN MISSION UUID]"]
```
Replace `[MODTOWN MISSION UUID]` with the UUID of the Modtown mission from the `mission_modtown.contract.json` file.

Now let's set some default progression info for the Modlandia parent location:
```js

    const userDefault = getVersionedConfig(
        "UserDefault",
        "h3",
        false,
    );
    userDefault.Extensions.progression.Locations["LOCATION_PARENT_MODLANDIA"] = {
        "Xp": 0,
        "Level": 0,
        "PreviouslySeenXp": 0
    }
```

Now it's time to add the Modtown mission:
```js
    controller.addMission([CONTENTS OF THE MISSION_MODTOWN.CONTRACT.JSON FILE]);
```
Replace `[CONTENTS OF THE MISSION_MODTOWN.CONTRACT.JSON FILE]` with the entire contents of the mission_modtown.contract.json file.

Let's also add the starting locations for the Modtown mission:
```js
    controller.configManager.configs["Entrances"]["assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown.entity"] = [
        "[UUID OF OUTSIDE]",
        "[UUID OF INSIDE THE HOUSE]",
        "[UUID OF BACK ALLEY]",
        "[UUID OF AT THE DJ BOOTH]",
        "[UUID OF ON THE TOWER]",
        "[UUID OF AT THE DRINK TABLES]"
    ]
```
Replace the UUIDs with the ones of the starting locations' repository entries.

And the stashes:
```js
    controller.configManager.configs["AgencyPickups"]["assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown.entity"] = [
        "[UUID OF BEHIND THE RECEPTION]",
        "[UUID OF THE TOWER STASH]"
    ]
```

Next we need to set up our actual Campaign:
```js
    controller.hooks.contributeCampaigns.tap(
        "HitmanCampaignDemoPlugin",
        (
            campaigns,
            genSingleMissionFunc,
            genSingleVideoFunc,
            gameVersion,
        ) => {
            const storyData = [
                genSingleMissionFunc(
                    "[BANK MISSION UUID]",
                    gameVersion,
                ),
                genSingleMissionFunc(
                    "[MODTOWN MISSION UUID]",
                    gameVersion,
                ),
            ]

            const campaignTemplate = {
                Type: "",
                BackgroundImage: "images/campaign_demo/campaign_demo_tile.jpg",
                Image: "",
                Name: "UI_HITMAN_CAMPAIGN_DEMO",
                Properties: {
                    BackgroundImage: "images/campaign_demo/campaign_demo_tile.jpg",
                },
                StoryData: storyData,
            }

            campaigns.push(campaignTemplate)
        },
    )
```
Replace `[BANK MISSION UUID]` with the UUID for the Bank mission from the `mission_bank.contract.json` file.

Replace `[MODTOWN MISSION UUID]` with the UUID for the Modtown mission from the `mission_modtown.contract.json` file.

Finally, let's set up the `Next mission` link from the end of the Bank mission to the Modtown mission:
```js

    controller.hooks.getNextCampaignMission.tap(
        "HitmanCampaignDemoPlayNextAdditions",
        (
            contractId,
            gameVersion,
        ) => {
            if (contractId !== "[BANK MISSION UUID]") {
                return
            }

            return {
                nextContractId: "[MODTOWN MISSION UUID]",
                campaignDetails: {
                    CampaignName: "UI_HITMAN_CAMPAIGN_DEMO",
                    ParentCampaignName: null,
                },
            }
        })
```
Replace `[BANK MISSION UUID]` with the UUID for the Bank mission from the `mission_bank.contract.json` file.

Replace `[MODTOWN MISSION UUID]` with the UUID for the Modtown mission from the `mission_modtown.contract.json` file.

## Trying it out
1. Redeploy the mod. As plugins can run any code on the user's computer, Simple Mod Framework asks for permission first. Check what's in the plugin, and allow it.
2. **Restart the Peacock server.** It only reads the plugins when it starts, so do this after every deploy that changes something in the plugin or in the contracts.
3. Start the game through Peacock, and go to `Campaigns`. Hitman Campaign Demo should be there.

If it isn't, look at the window of the Peacock server. It should say `Loading HitmanCampaignDemo Plugin...`, or `Loading Hitman Campaign Demo plugin...` for the one from the editor, and any mistake in the plugin is there, too.

> The contracts are copied into the plugin. When you change an objective in a contract file, change it in the plugin as well. The Campaign Editor does both at once. Otherwise, it's only different when playing offline.

To compare your file with a working example, look at [HitmanCampaignDemo.plugin.js](https://github.com/dbierek/HitmanCampaignDemo/blob/main/HitmanCampaignDemo.plugin.js) in the Hitman Campaign Demo mod.

## Next Steps
The campaign works online now. That lets us add something that only exists there: on the next page, we'll make challenges.
