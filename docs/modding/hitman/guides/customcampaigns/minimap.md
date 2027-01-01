---
sidebar_position: 41
description: Making the minimap for a new location
---

# Generating the Minimap

There is still an empty square in the corner of the screen where the minimap should be. For this tutorial, we will let NavKit draw one for Modtown.

The minimap is a `GFXF` file, which is a small Flash movie. You don't have to draw anything: NavKit makes it from the walls, the floors and the NAVP.

## What you need
* [NavKit](https://github.com/glacier-modding/NavKit/releases), which we've been using since the [Using NavKit](using_navkit.md) page.
* [Java](https://www.java.com/) 8 or later, as NavKit uses a tool that needs it.

## Adding a map to the scene
The scene has to say that it has a map, and which file that is. For that, there's a brick of its own. Download [mapcontent_modland_modtown.entity.json](/files/customcampaigns/mapcontent_modland_modtown.entity.json), and save it to your `modland` folder.

These are the important entities in it:

| Entity | What it does |
|---|---|
| `Map_Slice0`, `Map_Slice1`, `Map_Slice2` | The maps of the levels, from the bottom to the top. |
| `Map_Satellite` | The background around it. |
| `VolumeBox_Slice0`, ... | A box with everything that belongs to that level. |
| `MapSpaceConfig_Slice0`, `MapSpaceConfig_Background`, ... | Connects each map to its box. |
| `MapConfig` | Combines them, and is the map that the game uses. |

### Levels
The game shows the map of the box that 47 is in, so it changes when he climbs up. These are the ones of Modtown:

| Level | Height | What is on it |
|---|---|---|
| `Slice0` | `-2` to `1.8` | The ground, the first step, and the inside of the buildings |
| `Slice1` | `1.8` to `5.5` | The raised part of the town |
| `Slice2` | `5.5` to `30` | The roofs and the tower |

To add another one, make copies of the five entities of a slice, and count up the number in their names. Do the same in the `m_sClassName` and the `factory` of its `Scene_Modtown_SLICE_00`, and in `m_sExportMapName`. Then change the height of the box, and add the new map to the `m_aProviders` of `MapConfig`. The boxes must not overlap.

Then open the `scene_modtown.entity.json` file, and add the brick to it, in the same way as the other bricks on the [Creating a New Mission](scene_new.md) page. Press the save button, and redeploy.

## Building the map
1. Start the mission, and load the scene in NavKit.
2. Build the NAVP, like before. If you've changed the level since the last time, save the new NAVP and AIRG, too.
3. Click `Build > Build GFX from Scene, Navmesh and GLB`.
4. Turn on the map in the `View` menu, to see what it looks like.

If you don't like the colors or the lines, change them in `Settings > Gfxf Settings`, and build it again.

## Saving the map
Click `File > Save > Gfxf`, go to the `modland` folder, and use the name `002B22A4B0C93759.GFXF`. That's the hash of the path that the brick refers to:
```
[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/maps/scene_modtown/scene_modtown.swf].pc_swf
```
> For a map of another mission, use a path of your own in the brick, and get its hash in the `Text tools` of GlacierKit.

## Testing
Redeploy, and start the mission. The minimap should show the buildings, and the people around 47. Climb onto the steps and the tower, and it should change.

![minimap.jpg](/img/customcampaigns/minimap.jpg)

![minimap_levels.jpg](/img/customcampaigns/minimap_levels.jpg)

Walk into the house. The walls and the door should be in the right place. If a building has more doors on the map than it really has, there's a gap in the walls of the NAVP or the scene at that place: check that no wall is missing, and build both again. When you move a building later, build the map again, along with the NAVP and the AIRG.

There is more about maps on the [Maps](/docs/modding/hitman/tools/navkit/tutorials/maps) page of NavKit.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Modtown is finished. Next, we'll make sure that it works online, with a Peacock plugin.
