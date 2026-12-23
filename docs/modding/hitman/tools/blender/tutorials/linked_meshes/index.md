---
sidebar_position: 8
title: Linked Meshes
description: Importing, editing and exporting linked PRIMs, and making new ones with their own bone rig
---

A linked mesh (`.linkedprim`) is a prop whose parts each follow one bone, like a soda can, the moving parts of a gun, or a
chair that breaks into pieces.

Use [GlacierKit](/glacierkit) to find and extract the files (see
[Finding and Extracting Files](/docs/modding/hitman/tools/glacierkit/tutorials/finding_files)
for how to search and extract).

## Edit a linked mesh
A linked mesh is split into parts, and every part follows one bone of its bone rig (`.borg`) as a whole, without
bending. The example is the soda can:

| File                 | Hash               | Path in GlacierKit                                          |
| -------------------- | ------------------ | ----------------------------------------------------------- |
| Mesh (`.prim`)       | `008A3AAABEE74797` | `.../props/food/can_soda_a.wl2?/can_soda_a.linkedprim].pc_linkedprim` |
| Bone rig (`.borg`)   | `009ADEC9F79B7B8A` | `.../props/food/can_soda_a.wl2?/can_soda_a.linkedprim].pc_bonerig`    |

### 1. Import
 1. Extract both files to the same folder.
 2. *File > Import > Glacier RenderPrimitive (.prim)*, select `008A3AAABEE74797.PRIM`, tick *Use BoneRig*, and pick
    `009ADEC9F79B7B8A.BORG` as the *BoneRig Path* (a BORG next to the PRIM is found by itself).

Every mesh gets an Armature modifier, and each vertex is in **one** vertex group: the bone its part follows. The
collection's *Global Prim Properties* show *Linked*.

You can also import without the bone rig. The add-on then keeps each vertex's bone, and exports it back unchanged.

### 2. Edit
Edit the meshes like any other PRIM. To make a part follow another bone, select its vertices in Edit Mode, remove them
from their vertex group, and assign them to the other bone's group (*Object Data Properties > Vertex Groups >
Assign*). New vertices need a vertex group too; vertices without one follow the root bone.

:::caution
Every triangle has to follow one bone: all three of its vertices must be in the same vertex group. The export stops
with an error otherwise. Linked meshes can follow the first 96 bones of a rig.
:::

### 3. Export
*File > Export > Glacier RenderPrimitive (.prim)*, and pick the collection in the dropdown. The add-on exports
a linked PRIM when the collection was imported from one, or when a mesh's *Sub-Type* (in the mesh's *Prim Properties*) is
*Linked*. It sorts the triangles by bone, and builds the bone table and the collision of each bone the way the game
does.

## Make a new linked mesh from scratch
This example makes a wooden chair that breaks into 36 plank pieces when it's shot or hit by an explosion. Everything
is new: the mesh, its bone rig with a bone for every piece, and the collision of the pieces. Only the game's
destruction system (the effects, sounds and break rules) comes from an existing chair, the antique chair of the game.

A breakable linked mesh is made of four files:

| File | What it is |
| ---- | ---------- |
| `.borg` | the bone rig: a root, a bone that holds the whole object, and a bone at the centre of every piece |
| `.prim` | the linked mesh: the intact object on the holding bone, and every piece on its own bone |
| `.aloc` | the collision: a box around every piece while the object is intact, and a convex hull of every piece once it breaks |
| `.temp` | the entity that puts the mesh and the collision together |

### 1. Pick the paths and hashes
Give the files paths of your own, which all share a base like:

```
[assembly:/_pro/mymod/props/wooden_chair.wl2?/wooden_chair_destructible.linkedprim]
```

with `.pc_linkedprim` (the PRIM), `.pc_bonerig` (the BORG), `.pc_coll` (the ALOC) and `.pc_entitytype` (the TEMP) at the
end. Every file is named by the hash of its path: the MD5 of the path in lower case, with the first byte set to `00`.
The hash calculator of [RPKG Tool](https://github.com/glacier-modding/RPKG-Tool) makes them, or this Python line does:

```python
import hashlib
path = "[assembly:/_pro/mymod/props/wooden_chair.wl2?/wooden_chair_destructible.linkedprim].pc_linkedprim"
print("00" + hashlib.md5(path.lower().encode()).hexdigest().upper()[2:16])
```

### 2. Model the pieces
Model the object in meters, Z up, standing on the origin, as the pieces it breaks into: here, every plank is a box, and
the long planks are cut in two to four pieces. Give it a UV map. Keep the pieces as separate parts, because each one
falls on its own.

When it's done, make two meshes:

 * **Pieces**: all the pieces in one mesh.
 * **Intact**: a copy of it. This is what the game shows before the object breaks, so it can be simpler or have
   fewer gaps, but it can also be the same.

### 3. Make the skeleton
 1. *Add > Armature*, at the origin. Name its bone `GROUND`. It is the root of the BORG.
 2. In Edit Mode, add a bone named `main_root` at the origin, and parent it to `GROUND` (*Bone Properties >
    Relations > Parent*). It holds the whole object while it's intact.
 3. Add a bone for every piece, with its head at the centre of the piece, parented to `main_root`. Name it after the
    piece, like `seat_1_1` or `leg_back_l_3`. Names can be 33 bytes long at most.

The bones don't need any particular direction or length: the pieces follow their bone's position and rotation, and
the BORG export gives each bone the box of the vertices it moves. `GROUND` has to be the first bone and `main_root` the
second (bone indices 0 and 1). Make them first, then the piece bones.

:::tip
To put a bone at the centre of a piece: in Edit Mode of the Pieces mesh, hover over the piece and press <kbd>L</kbd>,
then <kbd>Shift</kbd> + <kbd>S</kbd>, *Cursor to Selected*. In Edit Mode of the armature, *Add > Single Bone* adds it
at the cursor.
:::

### 4. Bind the meshes to the skeleton
 1. Select both meshes, then the armature, press <kbd>Ctrl</kbd> + <kbd>P</kbd> and choose *With Empty Groups*. Each
    mesh gets an Armature modifier and an empty vertex group for every bone.
 2. In the **Intact** mesh, select every vertex and assign it to `main_root` (*Object Data Properties > Vertex
    Groups*, select `main_root`, *Assign*).
 3. In the **Pieces** mesh, select each piece (<kbd>L</kbd> over it) and assign it to its bone's group. Every vertex
    needs exactly one group, and every triangle has to be in one piece.
 4. In each mesh's *Prim Properties*:
    * set *Sub-Type* to *Linked*,
    * give the **Intact** mesh the LODs it shows in (the game's chairs use the first two),
    * give the **Pieces** mesh every LOD,
    * set *Material ID* to `1`: the material's place in the PRIM's references, after the BORG at `0`.

### 5. Export the BORG
Select the armature, and choose *File > Export > Glacier BORG (.borg)*. Name the file by the hash of the `.pc_bonerig`
path. Export the BORG first: it remembers the bone order, which the PRIM and the collision use.

### 6. Export the PRIM
Choose *File > Export > Glacier RenderPrimitive (.prim)*, pick the meshes' collection, and name the file by the hash
of the `.pc_linkedprim` path. The add-on sees that the meshes are linked, sorts the triangles by bone, and writes the
bone table of each piece.

Write its `.meta.json` next to it, with the BORG first and then the material:

```json
{
    "hash_value": "00203A4E2C4BB6C4",
    "hash_offset": 0,
    "hash_size": 0,
    "hash_resource_type": "PRIM",
    "hash_reference_table_size": 22,
    "hash_reference_table_dummy": 0,
    "hash_size_final": 46176,
    "hash_size_in_memory": 4294967295,
    "hash_size_in_video_memory": 4294967295,
    "hash_reference_data": [
        { "hash": "0037FD13B66BD9DD", "flag": "1F" },
        { "hash": "[assembly:/_pro/environment/materials/generic/wood/wood_beam_rough_b.mi].pc_mi", "flag": "5F" }
    ]
}
```

`hash_reference_table_size` is 4 + 9 for every reference, and `hash_size_final` is the size of the `.prim` file.

### 7. Export the collision
Select the armature, and choose *File > Export > Glacier Linked Collision (.aloc)*. Name the file by the hash of the
`.pc_coll` path. For every bone with vertices, the add-on cooks a convex hull of them with PhysX, and works out which
pieces touch and each piece's share of the mass. The *Intact Bone* (`main_root`, index 1) gets a box around every
piece, which is the collision of the whole object until it breaks. The add-on writes the `.meta.json` too.

:::note
A convex hull can't have holes or dents. Cut a piece that needs them, like an L-shaped bracket, into convex parts, each
with its own bone.
:::

To see or change the collision of an object the game already has, import its ALOC with *File > Import > Glacier
Collision Mesh (.aloc)*. Every piece is an empty named after its bone, with the piece's boxes, capsules, spheres and
convex hulls as its children. The empty's custom properties hold what else the game knows of the piece, such as its share
of the mass, the pieces it touches and whether it stays in place when the object breaks. Change the shapes, then export
the collection with *File > Export > Glacier Collision Mesh (.aloc)*.

### 8. Make the TEMP
The TEMP of a breakable linked mesh only names its mesh and its collision, so copy the game's and change those two.
Extract `00EAF87AFFF77180.TEMP`
(`[assembly:/_pro/environment/geometry/props/furniture/chair_antique_a.wl2?/chair_antique_a_destructible.linkedprim].pc_entitytype`)
with RPKG Tool, with its meta as JSON. Rename both to the hash of your `.pc_entitytype` path, and in the meta set
`hash_value` to that hash, the second reference to your PRIM, and the third to your ALOC. Leave the first (the
destructible aspects) and the fourth (the destruction system) as they are.

### 9. Put it in the game
In your mod's brick, add the chair like the game's antique chair
(`[assembly:/_pro/environment/templates/props/furniture/antique_furniture_a.template?/chair_antique_a_destructible.entitytemplate]`):
an entity whose factory is your TEMP and whose blueprint is
`[assembly:/templates/linkedtemplatedestruction.template?/destructionsystem01.entitytemplate].pc_entityblueprint`, with
the properties of the game's chair (its effects, *m_fMass* and so on), and a `zdestructiblematerialentity` that its
*m_pDestructibleMaterial* points to. The easiest way is to open the antique chair's template in GlacierKit, copy both
entities into your brick, and change the factory.

Put the PRIM, BORG, ALOC and TEMP with their `.meta.json` files in your mod's `content` folder, and add the antique
chair's template to the manifest's `dependencies`, so its destruction system and effects come along:

```json
"dependencies": [
    { "runtimeID": "0033A0B9F0CF4144", "toChunk": 2 },
    { "runtimeID": "003527260F10DC07", "toChunk": 2 }
]
```

Deploy the mod and shoot the chair: it falls apart into its planks.
