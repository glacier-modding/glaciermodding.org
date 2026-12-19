---
sidebar_position: 6
title: Editing Camera Sequences
description: Importing, framing, editing and exporting cutscenes and camera sequences
---

Sequences are the cutscenes and scripted camera moments of the game: an intro, a kill, a mission failure. A sequence
is an entity (`ZSequenceEntity`) in a brick. It has a track for every entity it moves. Each track holds animations
(`.mjba`) for characters and cameras, curves, and camera cuts that pick which camera is shown.

The add-on loads a whole sequence from a [QuickEntity](https://github.com/atampy25/quickentity-rs) `.entity.json`. You
can then change the camera work, the timing and the actors' animations, and write the changes back to the same file.

The example below uses `SEQ_Fail_SUV` from Hawke's Bay, the shot of a target escaping in an SUV. It has three actors (the
target, a dock worker and the SUV), a camera with three shots, and a cut to that camera.

## 1. Get the sequence and its files
 1. Get the brick that holds the sequence as a `.entity.json`. For a [Simple Mod Framework](https://github.com/atampy25/simple-mod-framework)
    mod it's usually already in the mod's `content` folder. For a game brick, open it in
    [GlacierKit](https://github.com/atampy25/glacierkit/releases/latest) and save it as a QuickEntity entity.
 2. Make a folder for the sequence's game files, like `C:\workspace\sequence`.
 3. Every animation in the sequence is named in the `.entity.json` by its hash. Its `m_animationResourceID` is in a
    `ZMorphemeBoneSource`, `ZMorphemeTrajectorySource` or `ZMorphemeFovSource` item. In GlacierKit, search for each
    hash and extract the `.mjba` into the folder. Then extract the `.mrtr` (rig) and the `.atmd` (events, if there
    is one) from its *References*. Keep the names GlacierKit suggests (`HASH.TYPE`) and the `.meta` files. Subfolders
    are fine: the add-on searches the whole folder.

:::tip
A camera animation is an `.mjba` like any other. Its rig has two bones: `CharacterWorldSpaceTM` and a camera bone
named `CAM_...`. Its path usually ends in `cam010.xmdtake`, `cam020.xmdtake` and so on, one per shot.
:::

## 2. Import the sequence
 1. Open Blender, enable the add-on, and delete the default cube, camera and light.
 2. *File > Import > Glacier Sequence (.entity.json)*, and select the `.entity.json`.
 3. On the right of the file browser:
    * *Sequence*: pick the sequence. Every sequence of the file is listed by name.
    * *Resources (MJBA, MRTR)*: the folder from step 1.
    * *Keep Bone Lengths*: as for single animations.
 4. Click *Import Glacier Sequence*.

The import sets the scene's frame rate and frame range to the sequence's, and makes:

 * a collection named after the sequence, with an empty named `... Origin`. That is the place in the level where the
   sequence plays, and everything that plays relative to it is parented to it.
 * an armature for every actor and camera that plays an animation, named after its track. A camera armature also has a
   Blender camera, `... Camera`, parented to its `CAM_...` bone.
 * a Blender camera for every camera moved by curves instead of an animation, and an empty for every other moved entity.
 * a strip in the *NLA Editor* for every animation or curve of a track, at the time it plays in the sequence.
 * a timeline marker for every camera cut, bound to the camera it cuts to, and a marker for every sequence event.

Press <kbd>Numpad 0</kbd> in the 3D viewport to look through the active camera, and <kbd>Space</kbd> to play. The
cut markers switch the camera, as in the game.

If an animation is missing from the folder, the import lists it in a warning and skips that track.

## 3. Show the actors with their meshes
Actors are imported as skeletons. To see a character in the shot, add its mesh and make it follow the actor:

 1. Import the character's mesh with its skeleton (*File > Import > Glacier RenderPrimitive (.prim)* with *Use BoneRig*),
    as in [Editing Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md).
 2. Click the mesh's armature, then <kbd>Shift</kbd>-click the actor's armature, so the actor is active.
 3. In the sidebar (<kbd>N</kbd>), *Glacier* tab, *Sequence* panel, click *Dress Actor*.

Every bone of the mesh's armature that the actor also has now copies the actor's bone. Repeat this for every actor you
want to see. It's only for viewing, and nothing about it is exported. To undo it, delete the *Glacier Actor*
constraints, or the mesh's armature.

## 4. Edit the cameras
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

## 5. Change the timing and the cuts
 * **Timing.** Move a strip in the *NLA Editor* (<kbd>G</kbd>) to start an animation or curve earlier or later, or
   change *Frame Start* and *Frame End* in the strip's sidebar (<kbd>N</kbd>) to cut it short. The sequence's length is
   the scene's *End* frame.
 * **Camera cuts.** A cut is a timeline marker with a camera. To add one, go to the frame, press <kbd>M</kbd> in the
   timeline to add a marker, select the camera, and use *Marker > Bind Camera to Markers* (<kbd>Ctrl</kbd> +
   <kbd>B</kbd>). Move a cut by moving its marker, and delete it by deleting the marker.
 * **Sequence events** are the markers named `Event ...`. They can be moved too.

## 6. Edit the actors
Each actor's animation is edited like a single animation, with its strip in tweak mode (<kbd>Tab</kbd> in the *NLA
Editor*). That includes its facial animation and its events. See
[Editing Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md).

## 7. Export
 1. *File > Export > Glacier Sequence (.entity.json)*. The file name is the one that was imported. Click *Export
    Glacier Sequence*. This writes the timing of every strip, the curves you changed, the camera cuts and the event
    markers back to the `.entity.json`. Everything else in the file stays as it was.
 2. For every animation you changed (a camera shot, its field of view, an actor):
    1. In the *NLA Editor*, click its strip and press <kbd>Tab</kbd>.
    2. Select its armature, and *File > Export > Glacier Animation (.mjba)*.
    3. Tick *Action Frame Range*, so the frames of that strip are exported and not the whole sequence.
    4. Name the file after the animation's hash, like `00AD6FA50F1A0579.MJBA`, and click *Export MJBA Animation*.
    5. Press <kbd>Tab</kbd> again.

To play it in the game, put the `.entity.json` in your Simple Mod Framework mod's `content` folder (in the chunk of the
brick), and the `.mjba` files with their original `.meta` files in `content\chunk0`. Then deploy the mod.

## Make a new sequence
A sequence can also show things the game doesn't have. This example walks the robot dog from [Making New
Rigs](/docs/modding/hitman/tools/blender/tutorials/making_rigs/index.md) across the floor while a new camera shot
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
Put the `.prim`, `.borg`, `.mrtr` and `.mjba` files with their `.meta.json` files in `content\chunk0`, deploy the mod,
and start the sequence by signalling its `Start` input pin. For a test, use the
[ZHMModSDK](https://github.com/OrfeasZ/ZHMModSDK) Editor. In a mission, connect `Start` to whatever should trigger it,
like an area trigger. The sequence takes over the camera, letterboxes the screen, and plays the dog's walk and the
camera shot together.

Once the sequence is in the `.entity.json`, it can be imported into Blender and edited like any other.

## Limits
 * You can change, move, shorten and remove what a sequence has, but not add new actors or tracks. Add those to the
   `.entity.json` with GlacierKit or QuickEntity, then import it again.
 * Actors placed relative to a character (`CSPACE_CHARACTER_RELATIVE`) are shown relative to the sequence's origin.
 * A few camera animations store their starting orientation differently. They can show up pointing away from the
   actors in Blender. They still export correctly, as long as you change them relative to how they're imported.
