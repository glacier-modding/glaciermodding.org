---
sidebar_position: 23
description: Creating a Peacock Plugin
---

# Creating a Peacock Plugin

When you deploy the mod, Simple Mod Framework already tells [Peacock](https://thepeacockproject.org/) about our contracts, locations, entrances, agency pickups and campaign. So the campaign works in Peacock without a plugin.

Two things are left that only a [Peacock Plugin](https://thepeacockproject.org/plugins) can do: give the new location its starting progression, and link the end of the Bank mission to the Modtown mission. We'll make a small plugin for those.

:::caution

Plugins can run any code on the user's computer, so Simple Mod Framework shows users a warning when a mod has one. If you don't need these two things, leave the plugin out.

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

The rest goes in between the two log functions.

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

And that's all there is to it! Redeploy the mod in SMF and the next time you restart the Peacock server, it will run your plugin.

## Wrapping up

That's it for this guide! After following this guide, you should now be able to:
1. Create a custom campaign
2. Modify an existing mission
3. Create a new mission from scratch
4. Create new NPCs
5. Use NavKit
6. Create new geometry
7. Give NPCs dramas with multiple acts, and have them interact with each other
8. Fill a mission with civilians and guards
9. Use trigger volumes
10. Add items, places to hide bodies, and objectives
11. Play an intro when the mission starts

Good luck and have fun creating custom campaigns!