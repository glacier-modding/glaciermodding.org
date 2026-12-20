---
sidebar_position: 5
title: Editing Cloth
description: Editing and creating cloth on character meshes, like jacket tails, ties and capes
---

Some parts of character meshes are simulated as cloth by the game: jacket tails, ties, coats, skirts, scarves. The
add-on imports and exports cloth with the mesh, so you can edit the cloth parts of a mesh, change the cloth itself, or
add new cloth, like a cape. This works for character meshes from all three games in Hitman: World of Assassination.

This page builds on [Editing Character Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes/index.md),
which shows how to extract, import and export a character mesh. The example is the same: 47's signature suit,
`00C32AB85F240E67`.

## How cloth works in a prim
Cloth lives inside the `.prim`, in two kinds of mesh:

 * **Cloth cages.** Low-detail grids of quads that the game simulates. They aren't drawn in the game. In the signature
   suit these are the first three meshes: `00C32AB85F240E67_0` is the tie, and `_1` and `_2` are the jacket. Each cage
   has a number, and a *Cloth ID* of 192 + that number (or 128 + that number in some older meshes): the tie's Cloth ID
   is 193, so it is cage 1.
 * **Meshes that follow the cloth.** The detailed meshes you see. Each of their vertices is attached to a quad of a
   cage, and moves with it. In the signature suit these are `_5`, `_6`, and `_7` (parts of the jacket) and `_8`
   (the tie).

The vertex color's **blue** channel means something different in each:

 * On a cage, it is how far a vertex may swing away from where the bones put it. Blue 0 holds the vertex to the
   bones: these are the vertices that hold the cloth to the body, like the top of the jacket tails. Further from those,
   blue gets higher.
 * On a mesh that follows the cloth, it is how much each vertex follows it: 0 means not at all (it only follows the
   bones), 255 means fully, and values in between blend the two.

## 1. Import
Import the mesh as in [Editing Character Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes/index.md#2-import-the-mesh-with-its-skeleton).
Cloth needs nothing extra. Select a mesh and look at *Prim Properties* in the *Object* tab:

 * *Cloth ID*: for a cage, 192 + its number. Meshes that follow cloth get theirs on export.
 * *Cloth Cages* (meshes that aren't cages): the numbers of the cages the mesh follows. The jacket `_6` shows `2,3`.
   Empty means the mesh doesn't follow cloth.

Imported meshes are made of triangles. To see a cage as the quads the game uses, select it, go to *Edit Mode*, select
everything and press <kbd>Alt</kbd> + <kbd>J</kbd> (*Face > Triangles to Quads*).

## 2. Edit the meshes that follow the cloth
Change the jacket, the tie or any other mesh that follows cloth as you would any character mesh: move, add and delete
vertices, and paint weights. On export, the add-on attaches every vertex you moved or added to the nearest quad of the
mesh's cages. Vertices you didn't move keep exactly the attachment they had in the game.

 * **What follows the cloth.** Paint the vertex color's blue channel in *Vertex Paint Mode*, on the `Col` attribute
   (*Object Data* tab > *Color Attributes*). The brush paints every channel, and the game uses the others too, so
   sample the mesh's color first (<kbd>S</kbd> over the mesh) and change only *B* in the brush color.
 * **Keep close to the cage.** A vertex more than 10 cm from its cages can't be attached, and follows the bones only.
   The export prints how many vertices it attached, and how many were too far, to Blender's system console
   (*Window > Toggle System Console*).
 * **Change which cages a mesh follows** by editing *Cloth Cages*, like `4` or `2,3`.

## 3. Edit the cages
Cages can be edited like any mesh. Keep in mind:

 * **Moving vertices** (to make the cloth longer, or fit a bigger mesh) keeps everything else about the cage as it was.
 * **Adding or deleting vertices or faces** makes the export rebuild how the cage's vertices hold together, from its
   quads. The cage has to be a grid of quads: the console warns about triangles that aren't part of a quad, and
   about vertices that aren't surrounded by 4 quads (other than at the edges), where the grid can't hold together as
   well.
 * **Paint blue** to change which vertices are held to the body (0) and how far the others swing.
 * Don't leave two vertices at the same spot: the cloth tears there. The console warns about it; merge them with
   *Mesh > Clean Up > Merge by Distance*.
 * Every cage needs its own number. If you duplicate a cage, give the copy a new *Cloth ID*.

The meshes that follow a cage keep following it after the cage changes: their vertices are attached again where
needed.

## 4. Make new cloth: a cape
A new piece of cloth needs a cage, and a mesh that follows it. As an example, this adds a cape to the signature suit.

![The cape on 47's signature suit, swinging out as he walks](/img/blender/tutorials/editing_cloth/cape_walking.jpg)

**The cage**

 1. *Add > Mesh > Grid*. In the *Adjust Last Operation* panel set *X Subdivisions* to 6 and *Y Subdivisions* to 8 (7 by 9 vertices),
    and *Size* to 1 m. Rotate it upright (<kbd>R</kbd> <kbd>X</kbd> `90`), scale it to the size of the cape (about 45 cm
    wide and 85 cm long) and move it so that it hangs 3 to 5 cm behind 47's back, its top at his shoulders. Keep the
    squares around 5 to 10 cm: the cage doesn't need detail.
 2. Hold it to the upper back: select the armature, then the cage, and in *Edit Mode* select all vertices. In the
    *Object Data* tab, add a vertex group named after the bone (`spine2` is the upper back), and click *Assign* with
    *Weight* 1. Add an *Armature* modifier with the armature as its *Object*.
 3. Paint how the cape moves: in the *Object Data* tab, add a color attribute (*Color Attributes > +*,
    *Face Corner*, *Color*) and set its color to blue `0, 0, 1, 1`. In *Vertex Paint Mode*, turn on vertex selection
    masking (the vertex icon at the top of the 3D view), select the top row of vertices, set the brush color to black
    and press <kbd>Shift</kbd> + <kbd>K</kbd> (or <kbd>Ctrl</kbd> + <kbd>X</kbd> in Blender 4.3.2) (*Paint > Set Vertex Colors*). The top row is now held to the back and
    the rest swings freely. Lower blue on the rows just below the top (like 0.25 and 0.5) for a stiffer start.
 4. In *Prim Properties*, set *Cloth ID* to 196 (cage 4, a number no other cage of the suit uses), and copy
    *Material ID* from one of the suit's cages (`_1` has 7). Tick all the LOD boxes.

New cages get the simulation settings of the signature suit's jacket. To use the settings of another game cage, start
from a copy of that cage instead (and give the copy a new *Cloth ID*).

**The cape you see**

 1. Duplicate the cage (<kbd>Shift</kbd> + <kbd>D</kbd>, then right-click to leave it in place) and subdivide it
    (*Edit Mode*, select all, right-click > *Subdivide*, a few times) for a smoother cape. Add a *Solidify* modifier
    of about 5 mm and apply it, so both sides of the cape are drawn.
 2. Set its color attribute to `0, 0, 1, 1` everywhere: the whole cape follows the cloth.
 3. In *Prim Properties*, set *Cloth ID* to 0, *Cloth Cages* to `4`, and *Material ID* to the material it should use
    (the jacket `_6` has 5). Unwrap it (*UV > Unwrap*) onto the part of that material's texture it should show.

**Export** as in [Editing Character Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes/index.md#4-export-to-prim).
The console shows `Cloth cage 4: built its constraints from its 48 quads` and how many vertices of the cape it bound
to the cage.

![The cape hanging behind 47 as he stands](/img/blender/tutorials/editing_cloth/cape_standing.jpg)

## 5. Export
Export the collection as in [Editing Character Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes/index.md#4-export-to-prim).
Nothing extra is needed for cloth: cages that didn't change, and meshes that follow cloth and didn't move, are
written back exactly as they were in the game.

![47's signature suit, made bulkier in Blender: the jacket tails still swing as he runs](/img/blender/tutorials/editing_cloth/cloth_running.jpg)

### Blend file download

[puffy_cape_thumbs_up.blend](/files/blender/tutorials/animation_weightedprim_cloth/puffy_cape_thumbs_up.blend)