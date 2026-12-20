---
sidebar_position: 1
title: Glacier 2 Blender Add-on
description: Details about the Glacier 2 Blender Add-on
---

The Glacier 2 [Blender](https://www.blender.org/) Add-on allows importing and exporting various Glacier 2 file formats.

![lod_slider](/img/blender/lod_slider.gif)

### [Installation](/docs/modding/hitman/tools/blender/installation)

### Supported Titles and Features

The following games are supported by this addon:

-   Hitman 2016
-   Hitman 2
-   Hitman 3
-   007 First Light (`.prim` and `.borg`, see [Linked Meshes, Vertex Paint and 007 First Light](/docs/modding/hitman/tools/blender/tutorials/linked_meshes_vertex_paint/index.md#007-first-light))

The addon supports the following formats:

| Extension     | Description                    | Can import | Can export |
| ------------- | ------------------------------ |:----------:|:----------:|
| .prim         | Standard RenderPrimitive       |    Yes     |    Yes     |
| .weightedprim | Weighted RenderPrimitive       |    Yes     |    Yes     |
| .linkedprim   | Linked RenderPrimitive         |    Yes     |    Yes     |
| .borg         | AnimationBoneData              |    Yes     |    Yes     |
| .aloc         | Physics                        |     No     |    Yes     |
| .mjba         | MorphemeJointBoneAnimationData |    Yes     |    Yes     |
| .mrtr         | MorphemeRuntimeRig             |    Yes     |    Yes     |
| .atmd         | Animation events               |    Yes     |    Yes     |
| .vtxd         | VertexData                     |    Yes     |    Yes     |

_Support for more formats or titles may be added in the future_

### Requirements

-   Blender **3.0.0** or above

### Credits

-   [PawREP](https://github.com/pawREP)

    -   For making the original `.prim` editing tool known as PrimIO that was used as a reference.

-   [Khronos Group](https://github.com/KhronosGroup)
    -   For making glTF-Blender-IO that was used as a reference addon.
