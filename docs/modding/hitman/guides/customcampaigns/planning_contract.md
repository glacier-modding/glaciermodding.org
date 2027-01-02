---
sidebar_position: 7
description: Planning Contract
---

# Planning Contract

For this tutorial, we will go over creating a custom planning contract.

Each custom mission scene will need a planning contract.

:::info Under the hood
If you've added the mission with the Campaign Editor, it has made this file already, in `shared/Planning Contracts/bank`, and there's nothing to do on this page. You can change the positions of the starting locations and stashes on the `Planning` page of the mission.

There is one difference: the file below is a copy of the one of the original mission, so it also has its exits. The one from the editor starts without any, so the map in the planning screen doesn't show them. To add them, copy the `Exits` list from the original file.

To do it by hand instead, follow these steps.
:::

## Creating the Planning Contract file
Let's use the Raccoon scene's planning contract as an example and modify it to fit our new scene.

We created a hash for this planning contract in the previous step. We will need to use that hashed value in hexadecimal format when naming our new planning contact file. Copy that value from the `menumapsetup_hitman_campaign_demo.entity.json` file.

In the `shared` folder, create a new folder named `Planning Contracts`, and in that folder create a new folder named `bank`

In GlacierKit, go to the `Game content` tab and enter `scene_raccoon_basic.worldmapmetadata.json` and press enter. You will see the `scene_raccoon_basic.worldmapmetadata.json` file. Click it and click the `Extract as file` button.

Navigate to the `shared/Planning Contracts/bank` folder. For the file name, use the hashed value we copied from our `menumapsetup...` file (`0027913897DEC7E8`). You should now have a new file with the name: `0027913897DEC7E8.JSON`. Keep the extension in capitals, as Simple Mod Framework ignores the file otherwise. GlacierKit will also ask where to save its metadata, `0027913897DEC7E8.JSON.metadata.json`. We don't actually need that file, so you can cancel that, or delete the file.

## Modifying the Planning Contract file

In GlacierKit, open the new `0027913897DEC7E8.JSON` file. We can see that this file is not currently formatted, so let's format it before we continue working on it.

Right-click within the file and click `Format Document`.

Now that it's formatted, let's change the `scene` field to point to our new scene. Delete the text in the value that is already there and replace it with:  
`assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity`

> Note that this is the path of our bank mission's scene without the `[` at the start and the `].pc_entitytemplate` at the end. We will create that scene later.

Delete all the entrances except for one.

Change the id for that last remaining entrance to the one from the repository entry for the CEO's office starting location.

Change the `isDefaultSpawn` and `isPreferredSpawn` values for that entrance from `false` to `true`.

The world transform here isn't actually used by the game, so we can just leave that the same.

The first part of your planning contract file should now look like this:

```json
{
    "scene": "assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity",
    "actors": [],
    "entrances": [
        {
            "id": "[INSERT STARTING LOCATION UUID HERE]",
            "isDefaultSpawn": true,
            "isPreferredSpawn": true,
            "WorldTransform": "-0.044435, 0.999012, 0, -0.999012, -0.044435, 0, 0, 0, 1, -53.10691, -23.68412, -1.97"
        }
    ],
```

Click the save button.

## Next Steps
Now that we have a Planning Contract for our mission, let's move on to making a Mission Contract for it.