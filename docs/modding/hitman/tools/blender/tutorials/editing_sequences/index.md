---
sidebar_position: 6
title: Camera Sequences
description: Making, importing, framing, editing and exporting cutscenes and camera sequences
---

Sequences are the cutscenes and scripted camera moments of the game: an intro, a kill, a mission failure. A sequence
is an entity (`ZSequenceEntity`) in a brick. It has a track for every entity it moves. Each track holds animations
(`.mjba`) for characters and cameras, curves, and camera cuts that pick which camera is shown.

The add-on loads every sequence of a brick from its [QuickEntity](https://github.com/atampy25/quickentity-rs) `.entity.json`. You
can then change the camera work, the timing and the actors' animations, and write the changes back to the same file.
It can also make a new sequence from cameras and actors you set up in Blender: see the
[camera intro example](#example-a-new-camera-intro-for-47).

The example below uses `SEQ_Fail_SUV` from Hawke's Bay, the shot of a target escaping in an SUV. It has three actors (the
target, a dock worker and the SUV), a camera with three shots, and a cut to that camera.

## 1. Get the sequence
 1. Get the brick that holds the sequence as a `.entity.json`. For a [Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework)
    mod it's usually already in the mod's `content` folder. For a game brick, open it in
    [GlacierKit](/glacierkit) and save it as a QuickEntity entity.
 2. Set up `rpkg-cli` and `HMTextureTools` as in [Importing Outfits](/docs/modding/hitman/tools/blender/tutorials/importing_outfits/index.md).
    The add-on uses them to get the animations, rigs, meshes and textures that the sequence needs from the game.

Animations that your mod adds are taken from the mod's `content` folder. To use other files, such as an animation you are
still working on, put them in a folder and pick it in the import's options. Name them `HASH.TYPE`, like
`002CD2916D74F794.MJBA`.

:::tip
A camera animation is an `.mjba` like any other. Its rig has two bones: `CharacterWorldSpaceTM` and a camera bone
named `CAM_...`. Its path usually ends in `cam010.xmdtake`, `cam020.xmdtake` and so on, one per shot.
:::

## 2. Load the level with NavKit
A sequence only has its cameras and actors, not the level around them. Without the level you see them in an
empty scene without its NPCs, and can't tell what a shot shows or whether the camera goes through a wall.
[NavKit](/docs/modding/hitman/tools/navkit/index.md) gets the level out of the running game and into a `.blend` file:

 1. Set up NavKit and [NavKitSDKMod](https://github.com/glacier-modding/NavKitSDKMod) as in
    [Setup and Configuration](/docs/modding/hitman/tools/navkit/tutorials/setup_and_config).
 2. In NavKit, open *Settings > Scene Mesh Settings* and pick how the level should look in Blender:
    * *Mesh Type for Build: Prim*, with *Extract texture TEXT files from RPKG files* and *Apply textures to scene
      mesh* ticked, gives the level as it looks in the game, with its textures. It takes the longest.
    * *Mesh Type for Build: Aloc* gives its collision meshes, without textures. It's quicker, and enough to frame shots.
 3. Start the mission that the sequence plays in, and choose *Extract > Extract Scene from game*. See
    [Extracting a Scene](/docs/modding/hitman/tools/navkit/tutorials/extracting_scenes) for more. You can close the game
    afterwards.
 4. Choose *Build > Build Blend from Scene*, then *File > Save > Blend*. See
    [Scene Meshes](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes).
 5. Open the saved `.blend` file in Blender.

A point in the `.blend` is the same point in the game, so the sequences you import into it play where they do in the
game, and you can frame shots against the real level.

:::tip
If you only change the timing or an actor's animation, you can skip this step and import the sequence into an empty scene.
:::

## 3. Import the sequences
 1. In Blender, enable the add-on if it isn't. Open the level's `.blend` file from step 2. In a new scene instead, delete the
    default cube, camera and light.
 2. *File > Import > Glacier Sequence (.entity.json)*, and select the `.entity.json`.
 3. On the right of the file browser:
    * *Sequence*: *All* loads every sequence of the brick. To load only one, pick it by name.
    * *Resources*: a folder with files of your own, or leave it empty. What isn't there is extracted from the game.
    * *NPCs and Moving Objects*: loads the meshes of what the sequence moves. See
      [the next step](#4-check-the-actors-and-vehicles).
    * *Keep Bone Lengths*: as for single animations.
 4. Click *Import Glacier Sequence*.

For every sequence, the import makes:

 * a collection named after the sequence, with an empty named `... Origin`. That is the place in the level where the
   sequence plays, and everything that plays relative to it is parented to it.
 * an armature for every actor and camera that plays an animation, named after its track. A camera armature also has a
   Blender camera, `... Camera`, parented to its `CAM_...` bone.
 * a Blender camera for every camera moved by curves instead of an animation, and an empty for every other moved entity.
 * a strip in the *NLA Editor* for every animation or curve of a track, at the time it plays in the sequence.
 * a timeline marker for every camera cut, bound to the camera it cuts to, and a marker for every sequence event.

Press <kbd>Numpad 0</kbd> in the 3D viewport to look through the active camera, and <kbd>Space</kbd> to play. The
cut markers switch the camera, as in the game.

The timeline shows one sequence at a time, with its own frame rate, length, camera cuts and events, and the objects of the
others are hidden. After the import that's the first of the brick. To go to another one, click it in the list in the
sidebar (<kbd>N</kbd>), *Glacier* tab, *Sequence* panel. What you changed in the others is kept.

The first import of a sequence can take a minute or two, as its files are extracted. If an animation can't be found, the
import lists it in a warning and skips that track.

## 4. Check the actors and vehicles
With *NPCs and Moving Objects* on, the import also loads the meshes of what the sequence moves, and they play it:

 * **NPCs of the level**: NavKit's scene has every NPC as meshes without bones. For each NPC in the sequence, the import
   finds the same meshes in the game, with their bones, and puts them on an armature that plays the NPC's animations.
   Where the sequence doesn't move the NPC, it stands where the level has it.
 * **Vehicles and other objects**: cars, helicopters, barriers and doors get their meshes from the game, with everything
   that is attached to them. Wheels and doors turn if the animation turns them.
 * **Characters that are only in the sequence**, like the driver of a forklift, get the meshes of their outfit.

While a sequence is shown, the level's own copies of these are hidden, so nothing is there twice. They come back when you
show a sequence that doesn't use them. To see an NPC with its meshes, open the level's `.blend` from step 2 before
you import. Vehicles and characters of the sequence are loaded into an empty scene as well.

An NPC that a sequence moves but doesn't animate stands with its arms out, since what it does then comes from its AI in the
game.

### Add a mesh yourself
An actor that is still a skeleton, like 47, or an NPC when the level isn't loaded, can be given any mesh:

 1. Import the character's mesh with its skeleton (*File > Import > Glacier RenderPrimitive (.prim)* with *Use BoneRig*),
    as in [Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md).
 2. Click the mesh's armature, then <kbd>Shift</kbd>-click the actor's armature, so the actor is active.
 3. In the sidebar (<kbd>N</kbd>), *Glacier* tab, *Sequence* panel, click *Dress Actor*.

Every bone of the mesh's armature that the actor also has now copies the actor's bone. To undo it, delete the
*Glacier Actor* constraints, or the mesh's armature.

None of these meshes are exported with the sequence.

## 5. Edit the cameras
### Camera animations
The Blender camera is parented to the `CAM_...` bone, so it moves with the camera armature. The armature object follows
the shot's path, and the bone adds any extra movement.

 1. In the *NLA Editor*, click the camera armature's strip for the shot to change, and press <kbd>Tab</kbd> to edit
    its animation.
 2. Move and rotate the armature object (or the `CAM_...` bone in *Pose Mode*), and key it (<kbd>I</kbd>).
 3. Press <kbd>Tab</kbd> again when you're done.

### Field of view
The game's camera uses a vertical field of view in degrees. With the camera armature selected, the *Animation* panel of
the *Glacier* tab has a *Camera* box with *Field of View (vertical)*. Hover over it and press <kbd>I</kbd> to key it.
It drives the camera's focal length, so don't change *Focal Length* itself. The field of view of a camera animation is
saved in its `.mjba`.

### Cameras moved by curves
Cameras that aren't animated by an `.mjba` are moved by curves in the sequence itself. They're imported as keys of the
camera's location and rotation, and their field of view as keys of *Field of View (vertical)*. Edit them in the
*Graph Editor* like any other keys. Only the curves you change are rewritten when you export.

## 6. Change the timing and the cuts
 * **Timing.** Move a strip in the *NLA Editor* (<kbd>G</kbd>) to start an animation or curve earlier or later, or
   change *Frame Start* and *Frame End* in the strip's sidebar (<kbd>N</kbd>) to cut it short. The sequence's length is
   the scene's *End* frame.
 * **Camera cuts.** A cut is a timeline marker with a camera. To add one, go to the frame, press <kbd>M</kbd> in the
   timeline to add a marker, select the camera, and use *Marker > Bind Camera to Markers* (<kbd>Ctrl</kbd> +
   <kbd>B</kbd>). Move a cut by moving its marker, and delete it by deleting the marker.
 * **Sequence events** are the markers named `Event ...`. They can be moved too.

## 7. Edit the actors
Each actor's animation is edited like a single animation, with its strip in tweak mode (<kbd>Tab</kbd> in the *NLA
Editor*). That includes its facial animation and its events. See
[Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md).

## 8. Export
 1. *File > Export > Glacier Sequence (.entity.json)*. The file name is the one that was imported. Click *Export
    Glacier Sequence*. This writes the timing of every strip, the curves you changed, the camera cuts and the event
    markers of every sequence you imported from the file back to it. Everything else in the file stays as it was.
 2. For every animation you changed (a camera shot, its field of view, an actor):
    1. In the *NLA Editor*, click its strip and press <kbd>Tab</kbd>.
    2. Select its armature, and *File > Export > Glacier Animation (.mjba)*.
    3. Tick *Action Frame Range*, so the frames of that strip are exported and not the whole sequence.
    4. Name the file after the animation's hash, like `00AD6FA50F1A0579.MJBA`, and click *Export MJBA Animation*.
    5. Press <kbd>Tab</kbd> again.

To play it in the game, put the `.entity.json` in your Simple Mod Framework mod's `content` folder, and
the `.mjba` files with the `.metadata.json` files that the add-on wrote next to them. Then deploy the mod.

## Example: a new camera intro for 47
This example makes a new intro for The Final Test (the ICA Facility training mission): three shots of 47 with camera
cuts between them, and a field of view that changes during each shot. It uses only 47 and the game's own files. There's
no new rig, mesh or bone. It goes through the whole workflow, from the level in the game to the sequence playing in it.

You need:
 * [ZHMModSDK](/docs/modding/hitman/tools/zhmmodsdk/overview) with [NavKitSDKMod](https://github.com/glacier-modding/NavKitSDKMod),
   and [NavKit](/docs/modding/hitman/tools/navkit/index.md) set up as in its
   [Setup and Configuration](/docs/modding/hitman/tools/navkit/tutorials/setup_and_config) page,
 * [GlacierKit](/glacierkit),
 * Blender with the add-on,
 * a [Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework) mod to put the sequence in.

### 1. Load the mission in the game
Start HITMAN 3 with ZHMModSDK and NavKitSDKMod, and load The Final Test. To skip the menus, set ZHMModSDK's
`auto_load_scene` in `Retail\mods.ini`:

```ini
[sdk]
auto_load_scene = assembly:/_pro/scenes/missions/thefacility/_scene_mission_polarbear_module_002.entity
```

Remove the line again afterwards, or every start of the game skips the menu.

### 2. Extract the scene to NavKit
 1. In NavKit, open *Settings > Scene Mesh Settings* and pick how the level should look in Blender:
    * *Mesh Type for Build: Prim*, with *Extract texture TEXT files from RPKG files* and *Apply textures to scene
      mesh* ticked, gives the level as it looks in the game, with its textures. It takes the longest.
    * *Mesh Type for Build: Aloc* gives its collision meshes, without textures. It's quicker, and enough to frame shots.
 2. With the mission running, choose *Extract > Extract Scene from game*. See
    [Extracting a Scene](/docs/modding/hitman/tools/navkit/tutorials/extracting_scenes) for more.

### 3. Save the scene mesh as a .blend file
 1. Choose *Build > Build Blend from Scene*. NavKit has Blender put the level's meshes together, as in
    [Scene Meshes](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes).
 2. Choose *File > Save > Blend*, and save it as `thefacility_scene.blend`.

You can close the game now.

### 4. Open the level in Blender
Open `thefacility_scene.blend` in Blender, and enable the add-on if it isn't. The level is where it is in the game. A
point in Blender is the same point in the game, with Z up, so you can frame shots against the real level.

### 5. Import 47
In GlacierKit, search for these hashes and extract each into a folder, like `C:\workspace\intro`, with its
`.metadata.json`:

| File | Hash | What it is |
| ---- | ---- | ---------- |
| `.prim` | `00C32AB85F240E67` | 47's signature suit |
| `.borg` | `00015C2AAD155541` | the suit's skeleton |
| `.prim` | `002F5293D4F41A8D` | 47's head |
| `.mjba` | `00908BF8682B6AB3` | `hm_stand_idle_suit_relaxed`, the idle 47 stands in |
| `.mrtr` | `00E71E841B0C2B05` | the rig of the idle |

 1. *File > Import > Glacier RenderPrimitive (.prim)*, select the suit with *Use BoneRig* ticked, and import it. Do the
    same for the head. See [Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md)
    for more about importing 47.
 2. Select the armature, and in the sidebar (<kbd>N</kbd>), *Glacier* tab, *Animation* panel, set *Rig (MRTR)* to the
    `.mrtr` and click *Import MJBA* with the idle. 47 now breathes and shifts his weight like in the game.
 3. Put the armature where 47 starts. In GlacierKit, open the mission's `location_interior.brick`
    (`[assembly:/_pro/scenes/missions/thefacility/location_interior.brick]`) and find `Agent47_Default` under `Hero`.
    Copy the position and rotation of its *m_mTransform* to the armature's *Location* and *Rotation* (in degrees, *XYZ
    Euler*): here that's X -1.318, Y 20.141, Z -1.469, and a Z rotation of 56°. Note the ID of `Agent47_Default`,
    `6a561b6be27290db`. The sequence plays the idle on that entity.
 4. In the *Sequence* panel of the *Glacier* tab, with the armature selected, click *Make Actor*, and paste the ID into
    *Actor Entity*.

### 6. Make the sequence
Here you make a new sequence. To change an existing one, import it with *File > Import > Glacier Sequence
(.entity.json)* instead, and go on as in [Import the sequences](#3-import-the-sequences).

 1. Set the length: in the timeline, set *Start* to 1 and *End* to 271 (9 seconds at 30 frames a second, the frame
    rate of the idle).
 2. Make a collection named `SEQ_47_Intro`, and make it the active collection (click it in the Outliner). Move 47's
    armature and meshes into it.
 3. Add an empty (*Add > Empty > Plain Axes*) at 47's position, and name it `SEQ_47_Intro Origin`. The sequence plays
    relative to it.
 4. Add three cameras (*Add > Camera*) in the collection, named `Cam_Wide`, `Cam_Face` and `Cam_Hands`. For each:
    1. Parent it to the origin: select the camera, then <kbd>Shift</kbd>-click the origin, press <kbd>Ctrl</kbd> +
       <kbd>P</kbd>, and choose *Object (Without Inverse)*. The camera jumps to the origin, and its location is now
       relative to it, the way the sequence stores it.
    2. In the *Sequence* panel, click *Add Field of View*. It's the game's vertical field of view in degrees, and it
       drives the camera's lens.
    3. Look through the camera (select it and press <kbd>Ctrl</kbd> + <kbd>Numpad 0</kbd>), and frame the shot. Key
       the camera's location and rotation (<kbd>I</kbd>) at the start and end of its shot, and key *Field of View
       (vertical)* the same way (hover over it and press <kbd>I</kbd>). For example:

       | Camera | Frames | Movement | Field of view |
       | ------ | ------ | -------- | ------------- |
       | `Cam_Wide` | 1 to 91 | Pulls back from behind 47, showing the room | 35° to 50° |
       | `Cam_Face` | 91 to 181 | Slides past his face, from the left to the front | 30° to 18°: a slow zoom in |
       | `Cam_Hands` | 181 to 271 | Drops from his shoulder to his hands | 55° to 40° |

 5. Add the cuts. In the timeline, go to frame 1, press <kbd>M</kbd> to add a marker, select `Cam_Wide`, and choose
    *Marker > Bind Camera to Markers* (<kbd>Ctrl</kbd> + <kbd>B</kbd>). Do the same for `Cam_Face` at frame 91 and
    `Cam_Hands` at frame 181.

Press <kbd>Numpad 0</kbd> and <kbd>Space</kbd> to watch it: the markers switch the camera, as the game will.

:::tip
Keep the cameras' *Rotation Mode* at *XYZ Euler*, the way sequences store rotations. 47's armature isn't parented to
the origin, so he plays his idle where he stands in the game. An actor parented to the origin is moved by its
animation's root motion from the origin instead.
:::

### 7. Export the sequence
 1. Click the `SEQ_47_Intro` collection in the Outliner, so it's the active collection.
 2. *File > Export > Glacier New Sequence (.entity.json)*, or *Export New Sequence* in the *Sequence* panel.
 3. Set *Name* to `SEQ_47_Intro`, name the file `seq_47_intro.entity.json`, and click *Export New Sequence*.

This writes a new `.entity.json` with the sequence in it:
 * the origin, with every new entity under it,
 * a `ZCameraEntity` for each camera, moved by curves made from its keys, with its field of view keys as another curve,
 * an *Active Camera Track* with a cut for each camera marker,
 * a group that plays the idle on 47's entity, and a stand-in entity with 47's ID, so the file is valid on its own.

To change the sequence, change it in Blender and export it again with the same name: the new sequence replaces the old
one. You can also export it straight into a brick of your mod. Pick the brick's `.entity.json` as the file, and the
sequence is added to it.

The idle is a game animation, so there's no `.mjba` to export. If you animate 47 yourself, export his animation as in
[Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md), then import that
`.mjba` back on the armature before you export the sequence, so the sequence names its hash.

### 8. Play it in the game with GlacierKit
 1. In GlacierKit, open your mod's folder as the project, then `location_interior.brick`, the brick with 47 in it.
    GlacierKit keeps your changes to a game brick as an entity patch (`.entity.patch.json`) in your mod.
 2. Open `seq_47_intro.entity.json` in GlacierKit too. Select `SEQ_47_Intro Origin` in its tree, copy it with
    <kbd>Ctrl</kbd> + <kbd>C</kbd>, and paste it into `location_interior.brick` under `Scene`. Everything under the
    origin comes along.
 3. The group `EntityTrack_Agent47...` that plays the idle has 47's ID in *m_targetEntity*. In
    `seq_47_intro.entity.json` that ID belongs to a stand-in entity outside the origin, so it isn't copied. In
    `location_interior.brick` it's the real `Agent47_Default`, so it works as it is. If you pasted the sequence into another brick,
    point *m_targetEntity* at 47 again.
 4. Start the sequence when the mission starts. Add a `GameEventListener` entity
    (`[modules:/zgameeventlistenerentity.class]`) with *m_eEvent* set to `GET_IntroCutEnd`, and connect its
    `EventOccurred` output to the `Start` input of `SEQ_47_Intro`, so yours plays after the game's fly-in. A level
    loaded with `auto_load_scene` has no contract and skips the game's intro: use `GET_GameplayStart` there.
    To start it at once and lock the controls, see [Make it play like a mission intro](#make-it-play-like-a-mission-intro).
 5. Save the brick, deploy the mod with Simple Mod Framework, and start the mission.

The game's own intro plays, then yours: the letterbox comes up, the three shots cut from one to the next, and the field
of view changes during each, while 47 stands in his idle. When it ends, the camera goes back to 47.

## Make it play like a mission intro
The intros of the game's missions start as soon as 47 spawns, take the controls away until they end, and often cut to
other characters. This continues the [camera intro example](#example-a-new-camera-intro-for-47), and makes it work the
same way.

![Two guards talking in a new intro](/img/blender/tutorials/editing_sequences/intro_talking_guards.jpg)

### 1. Start at once, without control of 47
The game does both with one entity, the `HeroSpawnSequenceDirector`. It plays its sequences when 47 spawns. While they
play, 47 can't move and the HUD is hidden, and the player can skip them. Afterwards the HUD fades back in.

In GlacierKit, add this entity to the brick with your sequence, under the same parent as the sequence's origin. Use an ID
of your own:

```json
"feed00000000d1c7": {
    "parent": "fffffffffffffffe",
    "name": "HeroSpawnSequenceDirector",
    "factory": "[assembly:/_pro/design/screenplay/sequence.template?/herospawnsequencedirector.entitytemplate].pc_entitytype",
    "blueprint": "[assembly:/_pro/design/screenplay/sequence.template?/herospawnsequencedirector.entitytemplate].pc_entityblueprint",
    "properties": {
        "m_rSpawner": { "type": "SEntityTemplateReference", "value": "ID of the HeroSpawn" },
        "m_aSequences": { "type": "TArray<SEntityTemplateReference>", "value": ["ID of SEQ_47_Intro"] },
        "m_bOriginalCameraDisabled": { "type": "bool", "value": false },
        "m_nPriority": { "type": "uint32", "value": 200 }
    }
}
```

 * `m_rSpawner` is the starting location the intro belongs to: a `HeroSpawn` entity, made from
   `herospawn.entitytemplate`. The default one has *m_bDefaultHeroSpawn* ticked. If it's in another brick, make the
   value a reference with an `externalScene`.
 * `m_aSequences` lists the sequences, which play one after the other.
 * Remove the `GameEventListener` or anything else that starts the sequence. The director does that now.

A mission of the game already has a director for its own intro. To replace that intro, change *m_aSequences* of the
director it has instead of adding a second one.

### 2. Fade out the black bars
When you export the sequence, *Letterbox Fade Out* sets how many seconds the black bars take to fade out at the end. The
default is 1.5, as in the game's intros. With 0 they disappear at once.

In a sequence you already have, it's the *m_letterboxFadeOut* property of the `ZSequenceEntity`, a `ZGameTime` in ticks
(1048576 per second):

```json
"m_letterboxFadeOut": { "type": "ZGameTime", "value": { "m_nTicks": 1572864 } }
```

If your intro has more than one sequence, set it only on the last one.

### 3. Cut to two characters talking
A sequence can move characters somewhere else, play animations on them, and put them back. The player only sees them
talking.

 1. Pick two characters of the level, and copy their entity IDs. They use the `npcactor.entitytemplate` template.
 2. Find an animation for each. The game's standing conversations are in `mr_stand_basic.xmd` and
    `mr_stand_confident.xmd`, for men. These two are used here:

    | Character | Animation | Hash | Length |
    | --------- | --------- | ---- | ------ |
    | Talking, with both hands | `mr_stand_basic`, `angry_gesture_7sec_02` | `003D6A7B163A51D4` | 211 frames |
    | Listening | `mr_stand_basic`, `angry_listen_01` | `00CE1D9A05EFA049` | 240 frames |

    Other takes are named `neutral_gesture`, `angry_gesture` and `neutral_listen`, with their length in seconds. Pick
    animations made for the `biped` rig. The ones under `010_crowd` are made for crowds, which have a smaller skeleton.

    Simple Mod Framework makes sure that your level loads them, wherever in the game they come from.
 3. Extract both `.mjba` files, and the biped rig `00E71E841B0C2B05.MRTR`.
 4. Make room for the shot. Set the scene's *End* to 482, and move the third camera's keys and marker to start at frame
    392. The guards get frames 181 to 392.
 5. For each character, with the `SEQ_47_Intro` collection active:
    1. Add an empty where they should stand (*Add > Empty > Single Arrow*). This is their mark. Characters face -Y when
       the empty isn't rotated. To make them face each other, 1.2 meters apart along X, rotate the left one 90° around Z
       and the right one -90°.
    2. Deselect everything, and import their animation with *File > Import > Glacier Animation (.mjba)* and the biped
       rig. This makes a new armature.
    3. Parent the armature to the mark, and not to the sequence's origin: select the armature, <kbd>Shift</kbd>-click the
       mark, press <kbd>Ctrl</kbd> + <kbd>P</kbd>, and choose *Object (Without Inverse)*.
    4. In the *Sequence* panel, click *Make Actor*. Paste the character's ID in *Actor Entity*, and tick *Return
       Afterwards*.
    5. In the *NLA Editor*, click *Push Down Action* next to the armature's action. Move its strip to start at frame 181,
       and set the strip's end to 392, so it doesn't last longer than the shot.
 6. Add a camera for the shot as in [Make the sequence](#6-make-the-sequence), framed on the two armatures, with a
    camera marker at frame 181.
 7. Export the sequence again with the same name.

The export turns this into, for each character:
 * a `ZMorphemeBoneTrack` that plays the animation, for as long as the strip,
 * a `ZTrajectoryTrack` with a `ZEulerAngleTrajectorySource`, which holds the character on the mark,
 * *m_bRestoreValueAfterEnd* ticked on that `ZTrajectoryTrack`, by *Return Afterwards*. The game then puts the character
   back where they stood when the strip ends. Without it they stay on the mark.

:::tip
Keep both strips inside the shot. A character jumps to the mark at the start of the strip and back at its end, so the
camera shouldn't be on them, or on the place they come from, outside of it.
:::

## Make a new sequence with a new rig
A sequence can also show things the game doesn't have. This example makes its entities by hand. It walks the robot dog
from [Making New Rigs](/docs/modding/hitman/tools/blender/tutorials/making_rigs/index.md) across the floor while a new camera shot
circles it.

![The robot dog's sequence in the game](/img/blender/tutorials/editing_sequences/robot_dog_sequence.jpg)

### 1. Make the animations
 * **The actor's animation**: the dog's walk, exported with *Root Motion* so the dog moves along the floor.
 * **The camera shot**: *File > Import > Glacier Rig (.mrtr)* with a game camera rig, like `00DB205433500983.MRTR`.
   The rig comes with a Blender camera on its camera bone. Leave *Original MJBA* empty, and animate the armature
   object: its movement is the camera's path. Look through the camera (<kbd>Numpad 0</kbd>) to frame the shot, and key
   *Field of View* in the *Camera* box of the *Animation* panel. Export it as a new `.mjba`, with *Root Motion*.

Both animations need the same frame range. Name them after hashes of your own, as for the rigs.

### 2. Add the entities
[robot_dog_sequence.entity.json](/files/blender/tutorials/editing_sequences/robot_dog_sequence.entity.json) has
everything the sequence needs. Copy its entities into a brick of your mod with GlacierKit or QuickEntity, and change
the hashes to your own:

| Entity | Type | What to set |
| ------ | ---- | ----------- |
| `RobotDogSequence` | `ZSpatialEntity` | Where the sequence happens: the animations are placed relative to it. |
| `RobotDog` | `ZLinkedEntity` with the animation player aspect, an animated prop | `m_ResourceID`: the creature's `.prim`. |
| `RobotDogCamera` | `ZCameraEntity` | Nothing: the sequence moves it. |
| `SEQ_RobotDog` | `ZSequenceEntity` | `m_duration`: the length in ticks (1048576 per second). `m_sequenceOrigin`: `RobotDogSequence`. |
| `Active Camera Track` > `ActiveCameraItem` | `ZRenderDestinationTrack` > `ZSingleActiveCameraSource` | `m_pCamera`: `RobotDogCamera`, for the whole duration. |
| `EntityTrack_RobotDog` | `ZEntityGroup` | `m_targetEntity`: `RobotDog`. |
| `DogBoneTrack` > `DogBones` | `ZMorphemeBoneTrack` > `ZMorphemeBoneSource` | `m_animationResourceID`: the walk. |
| `DogTrajectoryTrack` > `DogTrajectory` | `ZMorphemeTrajectoryTrack` > `ZMorphemeTrajectorySource` | The walk again, in `CSPACE_SEQUENCE_ORIGIN`: its root motion moves the dog. |
| `EntityTrack_Camera` | `ZEntityGroup` | `m_targetEntity`: `RobotDogCamera`. |
| `CameraTrajectoryTrack` > `CameraTrajectory` | `ZTrajectoryTrack` > `ZMorphemeTrajectorySource` | The camera shot: moves the camera. |
| `CameraFovTrack` > `CameraFov` | `ZEntityPropertyTrack` (`m_fFovYDeg`) > `ZMorphemeFovSource` | The camera shot again: its field of view. |

Every item has an `m_startTime` and an `m_duration`. Each track lists its items in `m_aItems`, and the sequence and the
groups list their tracks and groups in `m_aTracksAndGroups`.

### 3. Play it
Put the `.prim`, `.borg`, `.mrtr` and `.mjba` files with their `.metadata.json` files in `content`, deploy the mod,
and start the sequence by signalling its `Start` input pin. For a test, use the
[ZHMModSDK Editor](/docs/modding/hitman/tools/zhmmodsdk/editor). In a mission, connect `Start` to whatever should trigger it,
like an area trigger. The sequence takes over the camera, letterboxes the screen, and plays the dog's walk and the
camera shot together.

Once the sequence is in the `.entity.json`, it can be imported into Blender and edited like any other.

## Limits
 * When you import a sequence, you can change, move, shorten and remove what it has, but not add new actors or tracks.
   To add those, make the sequence again with *Export New Sequence*, as in the [camera intro
   example](#example-a-new-camera-intro-for-47), or add them to the `.entity.json` with GlacierKit or QuickEntity and
   import it again.
 * *Export New Sequence* makes cameras moved by curves, and actors that play an animation on an entity of the scene.
   Other kinds of tracks, like events and sound, are added with GlacierKit.
 * Tracks that show and hide things aren't imported, so an object that the game only shows for a part of the sequence is
   there all the time in Blender.
 * The paint of vehicles is shown without its dirt and wear.
 * Actors placed relative to a character (`CSPACE_CHARACTER_RELATIVE`) are shown relative to the sequence's origin.
 * A few camera animations store their starting orientation differently. They can show up pointing away from the
   actors in Blender. They still export correctly, as long as you change them relative to how they're imported.
