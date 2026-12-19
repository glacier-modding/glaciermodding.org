---
sidebar_position: 11
description: Using NavKit
---

# Using NavKit
For this tutorial, we will go over how to use [NavKit](https://github.com/glacier-modding/NavKit/).

## What is NavKit for?
You can make a map using just the ZHMModSDK and GlacierKit, so why do you need a third tool?

The reason NavKit was created was because NPCs cannot directly use level geometry for pathfinding. They need to have the walkable areas of the map defined explicitly. In Hitman: World of Assassination, the way these are defined is through two files, a navigation mesh (NAVP) file, and an AI Reasoning Grid (AIRG) file.

NavKit is used to take a level's geometry and generate these two files for the level so that NPCs will be able to walk along the surface of the level normally.

Now that we know why we need NavKit when making custom levels, let's install it.

## Installing NavKit
To install NavKit, click the link above, download the latest release `.msi` installer file, and run it.

You will need to make sure you have ZHMModSDK installed (described in the [previous step](scene_modified.md)), with the NavKitSDKMod mod that sends the scene to NavKit. Copy `NavKitSDKMod.dll` from the [NavKitSDKMod release](https://github.com/glacier-modding/NavKitSDKMod/releases) named in the NavKit release notes to the `Retail\mods` folder, and enable `NavKitSDKMod` in the ZHMModSDK menu in game.

You will need to install [Blender](https://www.blender.org/download/), as NavKit uses it to build a 3D mesh of the extracted scene with the level's geometry. 

You will also need to install the latest Visual C++ Redistributable from https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-140. Make sure you get the X64 version.

That's it, now you should be able to launch the `NavKit.exe` file and see the NavKit user interface.

![navkit.jpg](/img/navkit/tutorials/navkit_main_window.jpg)

> For a step by step guide to every part of NavKit, see the [NavKit tutorials](/docs/modding/hitman/tools/navkit/tutorials).

## Using NavKit
The first thing you may notice is the coordinate axes. Note that here Y is up and Z is forward, unlike in Hitman, which is Z-up and Y-forward. This is due to the tool NavKit uses ([Recast](https://recastnav.com/)) under the hood for a lot of the generation features. Don't worry, it will automatically convert between the coordinate systems as needed.

With NavKit you can load, save, and visualize NAVP and AIRG files, and many of the other files a map needs, such as crowd maps and 2D maps. You can also do the same with GLB files, which are 3D model files.

The main way to use NavKit is to follow these 4 steps:
1. Extract a scene from the game to a `.nav.json` file.
2. Take the `.nav.json` file and use it to build a `.glb` file (a 3D mesh of the scene).
3. Take the `.nav.json` and `.glb` files and use them to build a `.navp` file.
4. Take the `.navp` and `.glb` files and use them to build a `.airg` file.

> `Extract > Extract Scene, build navp and airg` does all four steps in one go. In this guide we will do them one at a time, to see what each step does.

Once you have the NAVP and AIRG files, you can tell your custom mission to use them and the NPCs will follow your custom level geometry.

## Brief overview of navigation mesh (NAVP) files
A navigation mesh is a simplified 3D mesh of a map's walkable space. The mesh is divided into flat polygons, called areas, and the areas are connected by their edges. In Hitman: World of Assassination, the navigation mesh is saved in the form of a NavPower (NAVP) file.
![sapienza_navp.jpg](/img/customcampaigns/sapienza_navp.jpg)
> The official Sapienza NAVP, as visualized in NavKit.  

When an NPC needs to find a path from one point of the map to another, the game:
1. Plots the start and end points on the navigation mesh
2. Checks if it can get from the start point to the end walking only along connected areas
3. Plots a course that minimizes the distance needed 

The NAVP file is a great tool, but the pathfinding calculations can get a little expensive when many NPCs need to pathfind on large maps. That's where the AI Reasoning Grid comes in.

## Brief overview of AI Reasoning Grid (AIRG) files
The AI Reasoning Grid is an even more simplified version of a map's walkable space. The "grid" consists of waypoints and connections between them. The waypoints are generated and placed only in valid areas of the NAVP file, and two waypoints are only connected if there is nothing between them, or if only a small obstacle is between them. In Hitman: World of Assassination, the AI Reasoning Grid is saved in the form of an AIRG file.

![sapienza_airg.jpg](/img/customcampaigns/sapienza_airg.jpg)
>The official Sapienza AIRG, as visualized in NavKit.

## Putting the NAVP and AIRG files together

Before the game ever checks the navigation mesh, it first checks the simplified AI Reasoning Grid, since the "valid path" check is a much lighter computation. If there is a valid path along connected waypoints from the start point to the end point, only then does it check the navigation mesh.

![sapienza_navp_and_airg.jpg](/img/customcampaigns/sapienza_navp_and_airg.jpg)
>The official Sapienza NAVP, and the official Sapienza AIRG, as visualized in NavKit.

## Custom level geometry with the original navp and airg
Now that we know how NAVP and AIRG files work, we can start to see a problem with our custom mission. We have modified the level geometry, but we are still using the original NAVP and AIRG. This means that the NPCs don't understand what should and should not be walkable space where our changes are, and NPCs will start to walk through obstacles, or avoid blank spaces.

With our custom mission running, let's get a guard in the room and lure them across the room to see how they interact with our new chair.

Go in to free cam mode on ZHMModSDK and select an NPC.

Click the `Move to Hitman` button.

Move 47 out of the NPC's vision by selecting him and dragging 47 away using the gizmo.

Throw a coin to lure the NPC.

![walk_on_chair.jpg](/img/customcampaigns/walk_on_chair.jpg)

He's walking on the couch. That's not very polite!

Let's take a look at the original New York NAVP and see why this is happening.

First we need to extract the original NAVP and AIRG.

## Loading a NAVP file and AIRG from the game files
In NavKit, click `File > Open > Navmesh from Rpkg`. Type `raccoon` in the box at the top to filter the list, and click `[assembly:/_pro/scenes/missions/greedy/mission_raccoon/scene_raccoon_basic.navp].pc_navp`. Then click `Open Navp`.

Now, click `File > Open > Airg from Rpkg`. Type `raccoon` in the box at the top, and click `[assembly:/_pro/scenes/missions/greedy/mission_raccoon/scene_raccoon_basic_scene.airg].pc_airg`. Then click `Open Airg`.

Once they are both done loading, you should see both the NAVP and AIRG displayed in NavKit.
![new_york_navp_and_airg.jpg](/img/customcampaigns/new_york_navp_and_airg.jpg)

It can be a little tricky to get your bearings when looking at just the NAVP and AIRG, but you should be able to tell where the CEO's office is. Let's fly there and see what it looks like.

![ceo_office_original_navp_and_airg.jpg](/img/customcampaigns/ceo_office_original_navp_and_airg.jpg)

As you can see, there is only a cutout for a single chair, and there is a cutout for the crate's original position. This is why the guard walked over the chair instead of around it.

Let's generate a new NAVP file and a new AIRG file and set our custom mission to use them to fix this issue.

## Extracting a Scene
The first step to generating a new NAVP file and a new AIRG file is to extract a scene.

For this we will need to set a couple of settings. Click `Settings > NavKit Settings`.

1. Set your `Hitman 3` directory by pressing the `Browse` button next to `Hitman Directory`.
2. Set the `Output` directory to a directory of your choice by pressing the `Browse` button next to `Output Directory`. It should be on a drive that has a decent amount of space. I recommend a drive with at least 1 GB of free space, since there will need to be a lot of ALOC (collision) files extracted and a GLB file will need to be generated. While the ALOC files are small, the GLB files can get pretty large.
3. Set the `blender.exe` path by pressing the `Browse` button next to `Blender Executable`.

Click `OK` to save the settings. Now that the settings are configured, make sure Hitman is running and your custom mission is loaded.

Click `Extract > Extract Scene from game`.

NavKit connects to NavKitSDKMod in the game, which walks the entity tree and sends NavKit the scene: the meshes, rooms, pathfinding boxes and seed points, and the other entities NavKit uses. NavKit saves it as `output.nav.json` in your output folder and loads it.

> If the game has an older NavKitSDKMod than your NavKit needs, NavKit tells you which version to install. Install it, restart the game, and extract again.

Once it is done, you should see the scene's bounding box and some red boxes appear in NavKit. These are `Pathfinding Boxes` with an `Exclude` type. They tell NPCs to avoid that region, even if it is within a valid NAVP area.
![navkit_extracted_scene.jpg](/img/customcampaigns/navkit_extracted_scene.jpg)

Now that you have the scene extracted, let's save it so we can load it later if we want.

To save the extracted scene, click `File > Save > Scene`.

You can save the file anywhere, but it can be helpful to keep a copy of all the outputs in the output folder. To stay organized, let's create a new folder in the `output` folder for our campaign named `Hitman Campaign Demo`. Create another new folder in that folder named `Bank`. Then name the file `bank.nav.json` and click the `Save` button.

## Building a GLB (3D mesh) of the scene
Now that we have the scene extracted, you can close Hitman if you want.

Click `Build > Build GLB from Scene`.

This may take a few minutes, as NavKit extracts all the ALOC (collision) files the scene uses from the RPKG files and uses Blender to put them together. Once you have the ALOC files extracted, the next time you build, it will be faster. When it's done, you will see a 3D representation of your custom mission comprised of the collision files for all the entities in the level. These are lower fidelity models of the 3D models of the level geometry that are used to calculate collisions efficiently.

![navkit_obj_built.jpg](/img/customcampaigns/navkit_obj_built.jpg)

As you can see, the new chair is there, and the crate has been moved to the new location.

Let's save this GLB file so we can load it again later if we want.

Save it as `bank.glb` in your new `Bank` folder by clicking `File > Save > GLB`.

Now let's build the NAVP.

## Building a NAVP from a GLB and NavKit scene file
Now that we have the `NavKit Scene` file and the `GLB` file loaded for our custom mission, click `Build > Build Navmesh from GLB and Scene`.

After around a minute, the new navp should be loaded.
![navkit_generated_navp.jpg](/img/customcampaigns/navkit_generated_navp.jpg)

You can see that the new navp has been generated and there are now cutouts for both the chairs. In this case, it also generated some sloped ares on the chairs, but since they are not connected to anything, they shouldn't cause any issues.

> If you'd like to experiment with the settings, you can lower the `Max Climb` or `Max Slope` values in `Settings > Recast Settings` and regenerate the NAVP, but for the tutorial we'll proceed with this version.

Once you are satisfied with the NAVP, click `File > Save > Navp` and save it to your `Bank` folder as `bank.navp`.

The AIRG waypoints and connections still go through the new chair, so let's build the AIRG.

## Building an AIRG from a NAVP file
Now that we have the NAVP and GLB loaded, click `Build > Build Airg from Navmesh and GLB`.

This may take a few minutes. When it's done, you should see that the airg waypoints and connections mostly no longer go through the new chair.

> The AIRG will connect over small gaps like corners or small obstacles. This is OK because it's just used for the initial pathfinding calculation. If the NPC determines it can walk from one AIRG waypoint to another, it will perform the pathfinding calculation using the NAVP to determine the actual path it will walk.

Click `File > Save > Airg` and in your new `Bank` folder, save the file as `bank.airg`.

Now we have a new NAVP file and a new AIRG file for our custom scene that uses the new level geometry properly. Let's make the custom scene use these files.

## Using the NAVP file in your custom scene
In GlacierKit, go to the `scenario_raccoon.brick` file and click the `Open in editor` button, and in the `Tree` view, search for `navp`. You will see a node named `PathfinderConfiguration`. If you click that node, you will see that the `resource` field is set to:
`[assembly:/_pro/scenes/missions/greedy/mission_raccoon/scene_raccoon_basic.navp].pc_navp`

![navp_original_node.jpg](/img/customcampaigns/navp_original_node.jpg)

Let's use a property override to change the `resource` field. We will need to choose a new IOI string for our NAVP. The naming convention for NAVP files is generally to name it the same string as the scene, but ending in `.navp].pc_navp`, so we'll do the same. Since the IOI string for our scene is:
`[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity].pc_entitytemplate`
let's use:
`[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.navp].pc_navp`

Let's add this to our project's `Custom paths` so we don't lose it. In GlacierKit, go to the `Settings` tab, scroll down to `Custom paths` and click the `Add an entry` button. Paste in:  
`[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.navp].pc_navp`  
and click the `Continue` button. 

For the property override, we will need the entity id of this `PathfinderConfiguration` node. It is shown above the node's text area in the right panel, under the word `Editor`: `3f33852272bbd53f`.

Back in our `scenario_bank.entity.json` file, on the `Overrides` tab, go to the `Property overrides` tab. Add this object at the end of the list:

```json
{
  "entities": [
    {
      "ref": "3f33852272bbd53f",
      "externalScene": "[assembly:/_pro/scenes/missions/greedy/mission_raccoon/scenario_raccoon.brick].pc_entitytype"
    }
  ],
  "properties": {
    "m_NavpowerResourceID": {
      "type": "ZRuntimeResourceID",
      "value": {
        "resource": "[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.navp].pc_navp",
        "flag": "5F"
      }
    }
  }
}
```

Press the save button.

This will override the NAVP that the scenario uses with our custom NAVP, but we don't actually have it in the mod folder yet.

The name of the file that we will need in our mod folder will actually need to use the hashed IOI string, in hexadecimal format. Let's copy our NAVP's IOI String and use GlacierKit to convert it for us.

In GlacierKit, go to the `Text tools` tab on the left sidebar and enter:  
`[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.navp].pc_navp`  
into the `Hash calculator`. Click the copy icon next to the `Hex` field, to copy the value `00DCA47815BC371B`.

Let's save another copy of our NAVP file, this time to the actual mod. In NavKit, click `File > Save > Navp` and navigate to `[HITMAN DIRECTORY]/Simple Mod Framework/Mods/HitmanCampaignDemo/bank/chunk12/`, and use our hashed value `00DCA47815BC371B` for the name.

Now the game will be able to find and load our NAVP file.

## Using the AIRG file in your custom scene
Let's do the same thing for the AIRG file.

In GlacierKit, go to the `scenario_raccoon.brick` file and click the `Open in editor` button, and in the `Tree` view, search for `airg`. You will see a node named `AI Reasoning Grid`. If you click that node, you will see that the `resource` field is set to:
`[assembly:/_pro/scenes/missions/greedy/mission_raccoon/scene_raccoon_basic_scene.airg].pc_airg`

![airg_original_node.jpg](/img/customcampaigns/airg_original_node.jpg)

Let's use a property override to change the `resource` field. We will need to choose a new IOI string for our AIRG. The naming convention for AIRG files is generally to name it the same string as the scene, but ending in `.airg].pc_airg`, so we'll do the same. Since the IOI string for our scene is:
`[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.entity].pc_entitytemplate`
let's use:
`[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.airg].pc_airg`

Let's add this to our project's `Custom paths` so we don't lose it. In GlacierKit, go to the `Settings` tab, scroll down to `Custom paths` and click the `Add an entry` button. Paste in:  
`[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.airg].pc_airg`  
and click the `Continue` button.

For the property override, we will need the entity id of this `AI Reasoning Grid` node. It is shown above the node's text area in the right panel, under the word `Editor`: `4247b786624f801f`.

Back in our `scenario_bank.entity.json` file, on the `Overrides` tab, go to the `Property overrides` tab. Add this object at the end of the list:

```json
{
  "entities": [
    {
      "ref": "4247b786624f801f",
      "externalScene": "[assembly:/_pro/scenes/missions/greedy/mission_raccoon/scenario_raccoon.brick].pc_entitytype"
    }
  ],
  "properties": {
    "m_pGrid": {
      "type": "ZRuntimeResourceID",
      "value": {
        "resource": "[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.airg].pc_airg",
        "flag": "5F"
      }
    }
  }
}
```

Press the save button.

This will override the AIRG that the scenario uses with our custom AIRG, but we don't actually have it in the mod folder yet.

As before, the name of the file that we will need in our mod folder will actually need to use the hashed IOI string, in hexadecimal format. Let's copy our AIRG's IOI String and use GlacierKit to convert it for us.

In GlacierKit, go to the `Text tools` tab on the left sidebar and enter:  
`[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_bank/scene_bank.airg].pc_airg`  
into the `Hash calculator`. Click the copy icon next to the `Hex` field, to copy the value `0065C805E39F128A`.

Let's save another copy of our AIRG file, this time to the actual mod. In NavKit, click `File > Save > Airg` and navigate to `[HITMAN DIRECTORY]/Simple Mod Framework/Mods/HitmanCampaignDemo/bank/chunk12/`, and use our hashed value `0065C805E39F128A` for the name.

Now the game will be able to find and load our AIRG file.

## Testing the custom NAVP and AIRG
We now have our custom mission using custom NAVP and AIRG files. Let's try it out.

Redeploy, relaunch and start the custom mission.

Just as before, teleport the guard into the room and lure him with a distraction to the other side of the chair to see how his pathfinding reacts to the new chair.

![navkit_guard_walking_around.jpg](/img/customcampaigns/navkit_guard_walking_around.jpg)

We can see that the guard avoids the new chair now.

## Making a new release
Since we've made a lot of changes, let's commit our changes to the `create-scenario-and-scene` branch, merge that into the `next-release` branch, and make a new release from both of our new feature commits.

In WebStorm, click the terminal button, and on the terminal, enter:
```batch
git commit -am "Created scenario, scene, and added navp and airg"
```
Press enter and then enter:
```batch
git push -u origin head
```
As before, click the new pull request link, create the pull request based on the `next-release` branch, `Squash & Merge` with the message being `feat: Created scenario, scene, and added navp and airg`, and delete the branch when prompted.

Now go back to the repo's main page on GitHub, and click the `New Pull Request` button on the yellow bar on top for the `next-release` branch. Create the PR.

This time, just use a regular `Create a Merge commit`, which will include both of your `feat:` commits rather than squashing them. The message here isn't as important, but you don't need to include `feat:`.

Go ahead and delete the `next-release` branch when prompted as well.

The GitHub actions workflow will run and create a new release for your mod.

Back in WebStorm, let's clean up those branches. Enter:
```batch
git checkout main
```
Then:
```batch
git pull
```
Then:
```batch
git branch -D create-scenario-and-scene
```
Then:
```batch
git branch -d next-release
```
Next we will be adding an NPC so enter:  
```batch
git checkout -b Add-NPC
```

## Next Steps
Now that we can have NPCs use our custom level geometry, let's add a new NPC that will be our target.