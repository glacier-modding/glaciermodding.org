---
sidebar_position: 3
title: Other Included Mods
description: What the other mods that come with ZHMModSDK do, and their controls
---

These come with ZHMModSDK, next to [the Editor](/docs/modding/hitman/tools/zhmmodsdk/editor). Turn them on in the
[list of mods](/docs/modding/hitman/tools/zhmmodsdk/overview#choosing-mods).

## For making and testing mods

### FreeCam
A camera you fly yourself. Press <kbd>K</kbd> to turn it on and off, and hold <kbd>Shift</kbd> to go faster.

| Keys | Does |
| ---- | ---- |
| <kbd>F3</kbd> | Locks the camera and gives you control of 47, and back |
| <kbd>F8</kbd> | Pauses and resumes the game |
| <kbd>F9</kbd> | Kills the NPC you aim at |
| <kbd>Ctrl</kbd> + <kbd>F6</kbd> | Teleports 47 to where you aim |
| <kbd>Alt</kbd> + <kbd>W</kbd> / <kbd>S</kbd> | Changes the camera's speed |
| <kbd>Ctrl</kbd> + <kbd>W</kbd> / <kbd>S</kbd> | Changes the field of view |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> / <kbd>D</kbd> | Rolls the camera, and <kbd>Ctrl</kbd> + <kbd>X</kbd> levels it |
| <kbd>Space</kbd> + <kbd>Q</kbd> / <kbd>E</kbd> | Changes the camera's height |

The **FREECAM** window has the rest of the controls, with those for a controller, and these options:

 * *Use editor style freecam*: controls it with the mouse, like a 3D program. Drag with the middle button to move and the
   right button to look, scroll to zoom, and press <kbd>Z</kbd> to go to the entity selected in the Editor,
 * *Move in freecam*: lets 47 move while the free camera is on. Without it, he stands still,
 * *Pause game in freecam*: pauses the game whenever the free camera is on.

### Noclip
Walks 47 through walls and floors. Press <kbd>Ctrl</kbd> + <kbd>N</kbd>, or tick **NOCLIP** in the bar. Move with
<kbd>W</kbd>, <kbd>A</kbd>, <kbd>S</kbd> and <kbd>D</kbd> in the direction the camera looks, and hold
<kbd>Shift</kbd> to go faster.

### Player
Makes 47 invincible or invisible, gives him infinite ammo, one hit kills and other weapon cheats, puts him in any outfit
of the level, and teleports every item or character to him. *Is invisible* is handy when you want to look around a level
without being spotted.

### Assets
Spawns props, by their name or the path of their file, in the world or in 47's inventory, and characters in the outfit you
choose.

### Outfits
Loads the outfits of other levels into this one, including the global outfits of seasons 2 and 3, so you can use them
with *Player*, *Assets* and the Editor.

### DebugMod
Draws information in the level: the names, health and behaviour of characters, the navigation mesh, the reasoning grid,
obstacles and the areas pathfinding uses. Useful to check the
[navigation files you made with NavKit](/docs/modding/hitman/tools/navkit). **POSITIONS** shows where 47 and the camera
are.

### World
Speeds time up or slows it down.

### NoPause
Keeps the game running while you're in another window, such as GlacierKit.

### SkipIntro
Skips the videos when the game starts, and goes straight to the main menu.

### MaxPatchLevel
Makes the game load patch files up to number 1000, without editing `packagedefinition.txt`.

### DebugCheckKeyEntityEnabler
Makes the debug keys that are left in the game's levels work, such as those that mute sounds.

## For playing

### AdvancedRating
Shows your rating as you play, with every event that cost you points.

### Randomizer
Replaces the items, weapons and outfits in the level with random ones. Its window chooses what's randomised, and which
items may appear.

### TitaniumBullets
Makes bullets go through walls.

### WakingUpNpcs
Makes knocked out NPCs wake up after 4 to 8 minutes.

### QuickSave
Saves with <kbd>F5</kbd> and loads with <kbd>F9</kbd>. FreeCam uses <kbd>F9</kbd> too, so take care with both on.

### FreelancerSeeder
Sets the seed that Freelancer campaigns are made from, so you can play the same one again or share it.

### Clumsy
47 falls over when he tries to take cover. It needs content of its own: see its
[instructions](https://github.com/OrfeasZ/ZHMModSDK/tree/master/Mods/Clumsy).

## Online

### OnlineTools
Changes the server the game connects to, for use with a local or community server, and its connection settings.

### DiscordRichPresence
Shows the level and mode you're playing on Discord. It needs a file from Discord: see its
[instructions](https://github.com/OrfeasZ/ZHMModSDK/tree/master/Mods/DiscordRichPresence).

:::note
The source code also has **Hitmen**, an experiment with multiplayer. It isn't in the released versions.
:::
