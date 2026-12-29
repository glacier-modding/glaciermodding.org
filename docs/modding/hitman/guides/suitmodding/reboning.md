---
sidebar_position: 5
description: Using Rebone to change rigs for weighted meshes
---

# Changing Mesh Bonerig

If you use a body part model from season 1 in an outfit that is rigged for season 2/3, or vice versa, the result will look crazy. This is because IOI altered the rig over the years.

Thankfully this is easy to fix if you absolutely must use this mesh. You will need the [Rebone](/rebone) tool for this. So download it first and extract it somewhere you can find it.

![47 attempting to imitate his favorite brand of noodles](/img/suitmodding/reboning/noodly.jpg)

## Preparation

First we need 3 things:

- The mesh we want to convert
- The meshes original skeleton bonerig
- The new skeleton bonerig to use

### The mesh

In this example we will be using a Season 1 model, Ezra Berg's shirt. Open GlacierKit and search the game files for `[assembly:/_pro/characters/assets/individuals/colorado/ezraberg/geometry/male_reg_ezraberg.wl2?/shirt.weightedprim](bodypart).pc_weightedprim` to find it. Extract the weightedprim with **Extract as file** somewhere you can find it, ideally in the same folder as Rebone. GlacierKit also saves a `.metadata.json` file next to it, which we will need later.

### The original bonerig

Next we need the shirt's rig. You can easily find that in the shirt meshes references, called `[assembly:/_pro/characters/assets/individuals/colorado/ezraberg/geometry/male_reg_ezraberg.wl2?/shirt.weightedprim](bodypart).pc_bonerig`. Click it and extract it as well, right next to the shirt mesh in the Rebone folder.

### The new bonerig

Now we need the rig to convert to. You can get this information from your work in progress outfit, click the parent `OUTFIT` entity and find the property called `m_pBonesAndCollisionResource`.

In my case this points to `[assembly:/_pro/characters/assets/hero/agent47/geometry/agent47_s3_head.wl2?/bones.weightedprim](bodypart).pc_bonerig`. So let's extract this as well to the Rebone folder.

Make a note of the original and the new bonerig's hashes to make sure you choose the correct files in Rebone.

## Conversion

Now, run `rebone.exe` and choose the input PRIM as the shirt, the from BORG as the shirt's original rig, and to BORG as the new rig.

Select output PRIM file. Enter `ezraberg_shirt_s3.PRIM` in the file save dialog. Now click the **Rebone!** button.

In the Rebone folder you have your new `PRIM` file. A mesh also needs a `.metadata.json` file, which tells the game which rig and materials it uses. We can make it from the original shirt:

1. Copy `00B618F2DCD237B2.PRIM.metadata.json` and call the copy `ezraberg_shirt_s3.PRIM.metadata.json`.
2. Open the copy in a text editor. Change the `id` at the top to a new path, we will simply add `_s3` to `shirt` to make it distinct: `[assembly:/_pro/characters/assets/individuals/colorado/ezraberg/geometry/male_reg_ezraberg.wl2?/shirt_s3.weightedprim](bodypart).pc_weightedprim`.
3. Under `references`, find the original bonerig, which ends in `.pc_bonerig`, and replace it with the path of the new bonerig. Keep the order of the references, as the mesh refers to them by number.

Rebone may also make a `.meta` file. That is for older tools, so you can delete it. Now copy `ezraberg_shirt_s3.PRIM` and `ezraberg_shirt_s3.PRIM.metadata.json` over to your mod content folder to use them.

![47 modeling his beautiful new flannel shirt](/img/suitmodding/reboning/pretty.jpg)

In your outfit, use the new path in the `m_pMeshResource` of the shirt.
