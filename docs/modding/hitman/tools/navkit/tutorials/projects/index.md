---
sidebar_position: 4
title: Projects
description: Keeping the files of a map together in a NavKit project
---

# Projects

A NavKit **project** (`.nvproj.json`) remembers every file you have open, where each came from, and your generation settings (Recast, Scene Mesh, Airg, Crmd, Gfxf and Scda settings). Opening the project loads them all again, so it is the easiest way to come back to a map.

## Starting a project

**File > New > Project** closes every open file and resets the generation settings to their defaults.

![File > New menu](/img/navkit/tutorials/file_new_menu.jpg)

The other commands in **File > New** clear one kind of file: the scene, the scene mesh, the navmesh, the AIRG, the crowd maps, the map or the voxel spaces.

## Saving a project

1. Open or build the files you are working on: a scene, its GLB, navmesh, AIRG and so on.
2. Choose **File > Save Project**. The first time, NavKit asks where to save the `.nvproj.json` file.
3. **File > Save Project As** saves the project under a new name.

The project records, for each file, whether it is on disk, in the game's resource packages, or built by NavKit and not saved yet. A file opened from the game (with one of the **from Rpkg** commands) is saved as a reference to the game's resource, so it is loaded from the game again next time.

## Exporting a project

**File > Export > Project** writes every built or edited file next to the project file, named after the project: the scene, GLB, Blend, Navp, Airg, Crmds, Voxls and Gfxf. It then saves the project so that it points at the exported files. Use it to keep everything for one map in one folder.

![File > Export menu](/img/navkit/tutorials/file_export_menu.jpg)

A project folder after exporting looks like this:

```
hantu.nvproj.json
hantu.nav.json
hantu.glb
hantu.NAVP
hantu.AIRG
hantu.GFXF
```

and the project file lists them:

```json
{
    "version": 1,
    "files": {
        "scene": { "source": "disk", "path": "hantu.nav.json" },
        "sceneMesh": { "source": "disk", "path": "hantu.glb" },
        "navp": { "source": "disk", "path": "hantu.NAVP" },
        "airg": { "source": "disk", "path": "hantu.AIRG" },
        "gfxf": { "source": "disk", "path": "hantu.GFXF" }
    },
    "settings": {}
}
```

## Opening a project

Choose **File > Open > Project** and pick the `.nvproj.json` file. NavKit restores the project's settings, then loads each file. Files that come from the game's resource packages need the Hitman Directory set in NavKit Settings.

![A project opened in NavKit](/img/navkit/tutorials/project_opened.jpg)

## Opening recent files

**File > Open Recent** has a list for each type of file, with the last nine of that type you opened, newest first. Press the number of a file to open it. Files opened from the game's resource packages or from Absolution are not listed. **Clear Recently Opened** empties every list.
