---
sidebar_position: 3
title: Animations
description: Importing, editing, making and exporting MJBA animations
---

Animations (`.mjba`) can be imported onto a character mesh, edited, and exported back. This works for character meshes
from all three games in Hitman: World of Assassination (Hitman 2016, Hitman 2 and Hitman 3).

The example below uses Agent 47's suit and the idle he plays while standing still in it, but the steps are the same for any
character.

| File                                         | Hash               | Path in GlacierKit                        |
| -------------------------------------------- | ------------------ | ----------------------------------------- |
| Mesh (`.prim`)                               | `007749C5E756ACF0` | `.../agent47_s2_suit.weightedprim](bodypart).pc_weightedprim` |
| Mesh skeleton (`.borg`)                      | `00015C2AAD155541` | `.../agent47_s2_suit.weightedprim](bodypart).pc_bonerig`      |
| Animation rig (`.mrtr`)                      | `00E71E841B0C2B05` | `[assembly:/geometry/characters/_export_rigs/biped~~.xml].pc_rtr` |
| Animation (`.mjba`)                          | `00908BF8682B6AB3` | `.../hm_stand_idle_suit_relaxed.xmdtake](assembly:/geometry/characters/_export_rigs/biped~~.xml).pc_animation` |

## 1. Find and extract the files
Use [GlacierKit](https://github.com/atampy25/glacierkit/releases/latest), with the game selected in its settings.
Its *Game content* view shows every file of the game in a tree, sorted by path.

 * **Search.** Type a hash or part of a path in the search box above the tree, and press <kbd>Enter</kbd>. Click a
   file to open its *Resource overview*: its full path, *Hash*, *Type* and *Partition*, an *Extract file* button, and
   two lists: *References* (the files it uses) and *Reverse references* (the files that use it). Click a file in
   either list to open it.
 * **The mesh and its skeleton.** A character mesh is a *weighted* prim (type `PRIM`, path ending in
   `.pc_weightedprim`). Its skeleton is the `BORG` in the mesh's *References*.
 * **Animations that fit the mesh.** Human characters (47, NPCs, guards) from all three games share the same
   skeleton, so animations made for one can be played on any of them. Every animation lists the `MRTR` (rig) it was
   made for in its *References*, and the *Reverse references* of a rig list every animation made for it. Most
   animations use the `biped` rig, `[assembly:/geometry/characters/_export_rigs/biped~~.xml].pc_rtr`
   (`00E71E841B0C2B05`), and have `biped~~.xml` in their path, like
   `[hm_stand_idle.xmdtake](assembly:/geometry/characters/_export_rigs/biped~~.xml).animation`. Crowd animations use
   the smaller `crowdrig` (`00F4856AB12C44F5`), and a few cutscene animations use a character's own rig, like
   `male_reg` or Diana's. These work on human meshes too.
 * Animals and props have their own rigs. A human animation can't be used on them.

To extract the example files:

 1. Search for `007749C5E756ACF0` and click `[agent47_s2_suit.weightedprim](bodypart)`.
 2. Click *Extract file*, and save it in an empty folder, like `C:\workspace\output\007749C5E756ACF0.PRIM`.
 3. In *References*, click `00015C2AAD155541.BORG`, then *Extract file* and save it in the same folder.
 4. Search for `hm_stand_idle_suit_relaxed.xmd` and click
    `[hm_stand_idle_suit_relaxed.xmdtake](assembly:/geometry/characters/_export_rigs/biped~~.xml).animation`, under
    `animations > hitman01 > movement > 004_idles_fidgets > stand > disguises`. It's `00908BF8682B6AB3`. Extract it to
    the same folder.
 5. In its *References*, click `00E71E841B0C2B05.MRTR`, and extract it to the same folder.

Keep the file names that GlacierKit suggests (`HASH.TYPE`). Each file is saved with a `.meta` file next to it. Because
the `.mrtr` is in the same folder as the `.mjba`, the add-on finds it on its own in step 4.

:::tip
47 has more than one standing idle. When he stops he plays `hm_stand_idle` (`00F837DF464B2072`) for a moment, then
after about 10 seconds he moves into `hm_stand_idle_suit_relaxed`, which plays for most of the time he stands still.
That's why the example edits the relaxed one: the change is easy to see in game.
:::

## 2. Start with an empty scene
 1. Open Blender and make sure this add-on is enabled (*Edit > Preferences > Add-ons*, search for "Glacier").
 2. In the 3D viewport, press <kbd>A</kbd> to select everything and <kbd>X</kbd> > *Delete* to remove the default
    cube, camera, and light.

## 3. Import the mesh with its skeleton
 1. *File > Import > Glacier RenderPrimitive (.prim)*, and select `007749C5E756ACF0.PRIM`.
 2. In the options on the right of the file browser, *Use BoneRig* is ticked, and it shows
    *Using 00015C2AAD155541.BORG*: the add-on finds the `.borg` that the prim's `.meta` names, in the same folder. If
    the `.borg` is somewhere else, set *BoneRig Path* to its full path. If it says *The selected prim does not support
    a rig*, the prim isn't a weighted (character) prim.
 3. Click *Import PRIM Mesh*. This creates an armature named after the `.borg` (`00015C2AAD155541`), with the mesh
    pieces attached to it.
 4. All levels of detail are imported on top of each other. To only see the most detailed one, open the sidebar
    (<kbd>N</kbd>), go to the *Glacier* tab, and in *Settings > show LOD* click the first box only.

## 4. Import the animation
 1. Select the armature: click `00015C2AAD155541` in the Outliner. Selecting one of its mesh pieces works too.
 2. *File > Import > Glacier Animation (.mjba)*, and select `00908BF8682B6AB3.MJBA`. The options on the right are:
    * *Keep Bone Lengths* (on): keep the proportions of the mesh skeleton. Turn it off to use the rig's proportions.
    * *Root Motion* (on): move the armature object along the path that the character walks. The mesh pieces are
      parented to the armature so they follow it.
 3. Click *Import MJBA Animation*.

If it says it found no `.mrtr` (or more than one), set *Rig (MRTR)* in the *Glacier* tab of the sidebar
(*Animation* panel) to `00E71E841B0C2B05.MRTR`, and import again.

The import sets the scene's frame range and frame rate to the animation's, and adds a key on every frame for every
bone. Press <kbd>Space</kbd> to play it. A warning about bones whose rest pose doesn't fit the rig means the mesh
skeleton doesn't match the animation's rig (an animal skeleton with a human animation, for example).

Some bones of a character mesh, like the arm and leg twist bones, aren't in any animation: the game moves them
itself. The add-on poses them from the arms and legs so the mesh looks right, and doesn't export them.

## 5. Edit the animation
 1. With the armature selected, switch to *Pose Mode* (<kbd>Ctrl</kbd> + <kbd>Tab</kbd>).
 2. Go to the frame to change, click a bone, and move it: <kbd>R</kbd> to rotate, <kbd>G</kbd> to move.
 3. Press <kbd>I</kbd> to key the bone on that frame (pick *Location & Rotation* if a menu shows up).

Every frame has a key, so a change only affects the frame you're on. To change a bone over many frames, open the
*Dope Sheet*, select that bone's keys between two frames, delete them (<kbd>X</kbd>), and key the new pose at the
first and last frame of that range: Blender blends in between.

### Animate with an edit rig
The game's skeleton is hard to pose by hand: its bones point wherever the game's axes point, and the arms, legs and spine
are hidden between face, twist, muscle and attachment bones. The *Edit Rig* panel (under *Animation* in the *Glacier*
tab) adds a temporary, simple rig to animate with instead:

 1. Select the armature (or one of its meshes) and click *Add Edit Rig*. This makes a new armature with only the main
    bones, each pointing at the next one, and keys it with the current animation. The game armature follows it, and
    is hidden.
 2. Animate the edit rig in *Pose Mode* as above. The meshes move with it.
 3. Export the `.mjba` as usual, with the edit rig or the game armature selected: the export saves what the edit rig
    shows.
 4. When you're done, click *Apply* to key the game armature with the edit rig's animation and remove the edit rig.
    *Discard* removes it and goes back to the game armature's own animation.

Bones whose names contain a word of *Leave Out* get no bone in the edit rig and keep following their parent. The
default leaves out the face, twist, muscle, attachment and end bones. Clear it to get every bone.

![The game's bones (left) and the edit rig (right) on Agent 47's suit](/img/blender/tutorials/editing_animations/edit_rig.jpg)

To make the animation longer or shorter, change *End* in the timeline.
Everything between the *Start* and *End* frame is exported, at the scene's frame rate. Bone rotations and locations
are exported, and bone scale too, for the few bones that the game scales (keys of a bone's scale in *Pose Mode*).

### Facial animation
Animations of talking characters also move the face. The face isn't animated bone by bone, but by mixing face poses
(`Jaw_Open`, `Smile_L`, `Eye_L_Blink`, ...) that the character's `.borg` stores. Each pose has a weight per frame,
mostly between 0 and 1.

The *Facial Animation* panel (under *Animation* in the *Glacier* tab) has a slider for every pose the animation uses.
Each one is keyed on every frame: change a slider and key it (<kbd>I</kbd> over it), or edit the keys in the *Graph
Editor*. *Add Face Pose* adds a pose that the animation doesn't use yet.

To see the face move, import a head mesh with its `.borg`, like `00DF2AB1D3CC2BE0` (47's cinematic head, with
`00C21B89428DDB37.BORG`), and click *Preview Face*. This keys the face bones from the weights. Click it again after
changing a weight. The face bones are only for the preview: the weights are what gets exported.

The game plays face weights in cutscene animations. When the example idle was given a smile and blinks, 47's face
didn't change during gameplay, while the rest of the animation played. The game's own gameplay idles have no face
weights.

### Events
An animation can have an events file (`.atmd`): footsteps, sounds, hand poses, props to pick up, and so on. It's
imported with the animation when it's next to it, and its events show in the *Events (ATMD)* panel. They also show as
markers in the *Action Editor* (*View > Show Pose Markers*), where you can move them. Select an event in the list to
change its values. *+* and *-* add and remove events. Export them with the *Export* button of the panel, named after the
original `.atmd`.

## 6. Export to `.mjba`
 1. Select the armature (in *Object Mode* or *Pose Mode*).
 2. *File > Export > Glacier Animation (.mjba)*.
 3. Name the file after the animation it replaces, so the game loads it instead, here `00908BF8682B6AB3.MJBA`.
    *Keep Bone Lengths* and *Root Motion* are set to what was used on import; leave them that way.
 4. Click *Export MJBA Animation*.

The export starts from the original game animation: bones that the armature doesn't have are copied from it. This is the last imported `.mjba`, unless you set
*Original MJBA* in the *Glacier* tab of the sidebar. Turning *Root Motion* off keeps the original's path instead of
the armature object's movement.

To use the animation in the game, put it in the `content\chunk0` folder of a
[Simple Mod Framework](https://github.com/atampy25/simple-mod-framework) mod, and deploy the mod. Put the original's
`.meta` next to it (GlacierKit saves it with the `.mjba`): it links the animation to its rig.

![A walk animation on a Hitman 3 suit](/img/blender/tutorials/editing_animations/mjba_animation.jpg)

## Make a new animation
An animation doesn't have to start from a game animation. This example replaces the same idle with a wave made from
scratch:

 1. Import the mesh with its skeleton, as in step 3. Don't import an animation.
 2. In the *Glacier* tab, set *Rig (MRTR)* to the character's animation rig (`00E71E841B0C2B05.MRTR`) and leave
    *Original MJBA* empty. The panel shows *None: a new animation for the rig*.
 3. Animate the armature (an [edit rig](#animate-with-an-edit-rig) makes this easier). Set the frame range in the
    timeline. Here: 180 frames at 30 fps. The arm comes up, waves, and goes back down, so the loop starts and ends in
    the idle pose.
 4. *File > Export > Glacier Animation (.mjba)* as `00908BF8682B6AB3.MJBA`. Untick *Root Motion*, since an idle
    doesn't move 47. A new animation gets a new `.meta.json` that links it to the rig, so no `.meta` needs to be
    copied.

Bones the armature doesn't have keep the rig's rest pose. Face weights and bone scale keys are exported too.

![A new wave animation playing as 47's idle in the game](/img/blender/tutorials/editing_animations/new_animation_ingame.jpg)

### Blend file download

[puffy_cape_thumbs_up.blend](/files/blender/tutorials/animation_weightedprim_cloth/puffy_cape_thumbs_up.blend)