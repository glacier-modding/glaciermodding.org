---
sidebar_position: 7
title: Making New Rigs
description: Making new skeletons, meshes and animations, or adding bones to the game's
---

Characters, animals and animated props have two skeletons:

| File                  | What it's for                                                                       |
| --------------------- | ----------------------------------------------------------------------------------- |
| Animation rig (`.mrtr`) | The bones that animations (`.mjba`) move. An animation refers to its rig's bones by their order. |
| Bone rig (`.borg`)      | The bones that a weighted mesh (`.prim`) is skinned to. A mesh refers to its bones by their order. |

The game moves the bone rig with the animation rig, matching bones by name. Both have the same bone axes.

The add-on can import and export both, so you can look at the game's skeletons, add bones to them, or make a new
skeleton with its own meshes and animations, like a creature. The buttons are in the *Glacier* tab of the 3D
viewport's sidebar, under *Animation > Rig (MRTR, BORG)*, and in *File > Import* and *File > Export*.

## Look at a skeleton
 * *File > Import > Glacier Rig (.mrtr)* makes an armature with the bones of an animation rig.
 * *File > Import > Glacier Bone Rig (.borg)* makes an armature with the bones of a bone rig, without a mesh.

Importing an animation with nothing selected also makes the armature from the animation's rig.

## Make a new creature
This makes a robot dog from cubes, but the steps are the same for any skeleton.

### 1. The skeleton
 1. Start with an empty scene. Make an armature (*Add > Armature*) and give it the bones you want in *Edit Mode*,
    with every bone parented to the one it hangs from. The add-on adds the bone that the game expects first
    (`CharacterWorldSpaceTM`) on its own.
 2. Use meters, with Z up. Choose names that are shorter than 34 characters.
 3. The first bone (`Root` in this example) is the bone the root motion belongs to.

### 2. The meshes
 1. Model the meshes in the armature's rest pose.
 2. Bind them to the armature (select the meshes, then the armature, <kbd>Ctrl</kbd>+<kbd>P</kbd> > *With
    Automatic Weights*, or *With Empty Groups* and paint the weights yourself). Every mesh needs a UV map and a
    material.
 3. Put the meshes in their own collection, like `robot_dog`.

### 3. Export the skeletons
Name every new file after a hash, like `006E93E9FFB7E0F1.MRTR`. Make the hash from a path of your own, like
`[assembly:/_mymod/robotdog/robotdog.mrtr].pc_rtr`, so it doesn't clash with a game file: it's the first 16 hex digits
of the MD5 of the lowercase path, with the first two set to `00`. The add-on writes a `.meta.json` next to every file
that is named after a hash.

 1. Select the armature. *File > Export > Glacier Rig (.mrtr)*. *Start From the Rig* is greyed out for a new
    armature. Click *Export MRTR Rig*.
 2. *File > Export > Glacier Bone Rig (.borg)*, and click *Export BORG Bone Rig*. The armature remembers the order of
    the bones in it, which the mesh export uses.

### 4. Export the meshes
*File > Export > Glacier RenderPrimitive (.prim)* and choose the collection. The mesh is saved in the rest pose,
whatever pose the armature is in.

The `.prim` refers to its bone rig and its materials through its `.meta.json`. Each mesh's *Material ID* (in its
*Object Data* properties) is its material's place in the list, counting the bone rig first, so the first material is 1.
For the robot dog, with one game material:

```json
{
    "hash_value": "00EBF335BF89083C",
    "hash_offset": 0,
    "hash_size": 0,
    "hash_resource_type": "PRIM",
    "hash_reference_table_size": 22,
    "hash_reference_table_dummy": 0,
    "hash_size_final": 18544,
    "hash_size_in_memory": 4294967295,
    "hash_size_in_video_memory": 4294967295,
    "hash_reference_data": [
        { "hash": "00A711DC3DA23A01", "flag": "1F" },
        { "hash": "[assembly:/_pro/characters/assets/hero/agent47/materials/agent47_accessories_02.mi].pc_mi", "flag": "5F" }
    ]
}
```

The first reference is the dog's `.borg`, the second is the material. `hash_reference_table_size` is 4 plus 9 per
reference, and `hash_size_final` is the size of the `.prim` file in bytes.

### 5. Animate
 1. Animate the armature as usual, with the bones and with the armature object for root motion.
 2. Select the armature. The *Animation* panel shows *None: a new animation for the rig* under *Original MJBA*,
    because the animation doesn't come from the game.
 3. *File > Export > Glacier Animation (.mjba)*, named after a new hash. The add-on finds the rig the armature was
    exported as. Its `.meta.json` refers to that rig.

### 6. Check the files
Open a new scene and import what you made, the same way as a game character:
 1. *File > Import > Glacier RenderPrimitive (.prim)* with *Use BoneRig* and your `.borg` in *BoneRig Path*.
 2. Select the armature, put your `.mrtr` in *Rig (MRTR)* of the *Animation* panel, and import the `.mjba`.

The meshes should move exactly as they did when you animated them.

![The robot dog in Blender, walking](/img/blender/tutorials/making_rigs/robot_dog_blender.jpg)

### 7. Put it in the game
Put all the files and their `.meta.json` files in the `content\chunk0` folder of a
[Simple Mod Framework](https://github.com/atampy25/simple-mod-framework) mod. A new creature isn't used by anything in
the game yet: an entity has to show its mesh and play its animations. A sequence can do both. See [Make a new
sequence](/docs/modding/hitman/tools/blender/tutorials/editing_sequences/index.md#make-a-new-sequence-with-a-new-rig), which walks the
robot dog across the floor with a new camera shot.

## Add bones to a game skeleton
For example, to give a character an antenna that a new animation can move:
 1. Import the character mesh with its bone rig, as in [Editing Character
    Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes/index.md).
 2. In *Edit Mode*, add the new bone and parent it to a bone of the character (`head`). Model the antenna and weight it
    to the new bone.
 3. *File > Export > Glacier Bone Rig (.borg)* with *Start From the BORG*. The game's bones keep their order, their
    face poses and their constraints, and the new bone goes before the bones that the game places with constraints.
 4. Put the character's animation rig (`00E71E841B0C2B05` for humans) in *Rig (MRTR)* of the *Animation* panel, and
    *File > Export > Glacier Rig (.mrtr)* with *Start From the Rig*. The rig keeps its bones in their order, so the
    game's animations still fit, and gets the bones you added. The mesh skeleton's own extra bones (face bones, twist
    bones) aren't added to it.
 5. Export the mesh, and make animations for the new rig like above.

To see it in the game, replace the character's mesh: export it named after the `.prim` the character wears (for the
example, the outfit `00C32AB85F240E67.PRIM`). Copy that mesh's `.meta.json` and change the `BORG` in its references
(the first one, flag `1F`) to the hash of the new `.borg`. The animations that the character already plays move the new
bone with its parent, so the antenna follows the head.

![47 with an antenna in the game](/img/blender/tutorials/making_rigs/antenna_ingame.jpg)

Without *Use Armature Rest Pose*, the bones that the rig already has keep the rig's rest pose. Tick it to move them to
where the armature has them.

## Limits
 * Bones can be added, but not removed: bones that the armature doesn't have are kept, because the game's files refer
   to bones by their order.
 * A new skeleton gets no face poses or constraints.
 * The game only uses the files when something refers to them: a mesh or animation that replaces a game file of the
   same hash, or an entity (like a sequence) that you point at the new files.
