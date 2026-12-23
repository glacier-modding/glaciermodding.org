---
sidebar_position: 2
title: The Editor Mod
description: Selecting, moving and changing the entities of the running game, outfit parts, and syncing with GlacierKit
---

The Editor shows every entity in the running level, and lets you select, move and change them while you play. With
[GlacierKit](/docs/modding/hitman/tools/glacierkit) connected, your changes end up in your mod's files.

![The Editor's windows, with a guard's jacket selected](/img/zhmmodsdk/editor.jpg)

:::note
The Editor changes the running game only. Restarting the mission or closing the game undoes everything, unless you
[save the changes with GlacierKit](#syncing-with-glacierkit) or copy them into your mod.
:::

## Setting it up
 1. [Install ZHMModSDK](/docs/modding/hitman/tools/zhmmodsdk/overview) and tick *Editor* in its list of mods. Tick
    *FreeCam* too, to fly around while you edit.
 2. The Editor has some content of its own that needs the
    [Simple Mod Framework](https://github.com/atampy25/simple-mod-framework): copy the
    [`Mods/Editor/Smf`](https://github.com/OrfeasZ/ZHMModSDK/tree/master/Mods/Editor/Smf) folder from the source code
    into the framework's `Mods` folder, rename it to `Editor`, enable it, and apply your mods.
 3. Load a level, open the SDK's menu with <kbd>~</kbd>, click **EDITOR**, and tick *Show editor windows*.
 4. Click the hammer button (*Build entity tree*) at the top of the *Entities* window.

The **EDITOR** window also sets the size of the Editor's text and buttons, how the selected entity is highlighted, and
how many changes can be undone. *Reset layout* puts its windows back in their places.

## The windows

### Entities
The tree of every entity in the level, under its parent. Click one to select it. At the top, choose to see everything,
only scenes and bricks, or only entities made while the game runs, and filter by type, name or ID.

The buttons next to the filters go through the matches, clear the filters, rebuild the tree, collapse it, save it to
`Retail\entity_tree.txt`, and show or hide IDs. Rebuild the tree when something new isn't in it, for example after
loading another level.

You can also click something in the game, with the menu open, to select it.

### Entity properties
Everything about the selected entity:

 * the **buttons** at the top select its logical parent or the brick that owns it, find it in the *Actors* window when
   it's a character, and deselect it,
 * **Details** has its type, IDs and the paths of its files, with buttons to copy them,
 * **Transform** is where it is. Click *World* to switch between its place in the world and relative to its parent.
   *Matrix*, *RT* and *QN* copy it: **QN** is the format of GlacierKit's `m_mTransform`,
 * **Pins** sends a signal to one of its input pins, or from an output pin: type the pin's name, choose an argument if
   it needs one, and click *Fire*. It's a quick way to test a mod's logic,
 * **Properties** are its values. Change one and you see it in the game right away.

### Asset browser
The game's templates and meshes, by folder. Drag one into the game to put it in the level. What you add this way is
gone when the level restarts. To keep it, add the same template to your mod's entity in GlacierKit.

### The other windows
These have their own buttons in the bar at the top:

| Button | Shows |
| ------ | ----- |
| **ITEMS** | Every item in the level. Go to one, bring it to you, or select it or its owner. |
| **ACTORS** | Every character, with filters for guards, civilians, targets, enforcers and more. Go to one or bring them to you, change their outfit, kill or revive them, or follow them with the camera. |
| **DEBUG CHANNELS** | Things that are normally invisible, drawn in the level: covers, guides, triggers, sound and so on. |
| **ROOMS** | The level's rooms and gates, and which are visible. |
| **BOX REFLECTIONS** | The level's reflections. Renders them again and exports them. |

## Moving things
The selected entity has a gizmo in the game: drag its handles.

| Key | Does |
| --- | ---- |
| <kbd>Tab</kbd> | Switches between moving, rotating and scaling |
| <kbd>Space</kbd> | Switches between the world's axes and the entity's own |
| <kbd>Escape</kbd> while dragging | Puts it back where it was |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd>, <kbd>Ctrl</kbd> + <kbd>Y</kbd> | Undo and redo |
| <kbd>Backspace</kbd> | Deselects it |
| <kbd>Delete</kbd> | Deletes it, if you added it with the Asset browser |

The toolbar at the top of the game view has undo and redo, and the steps to snap to: *Snap* for moving, *Angle* for
rotating, *Scale* for scaling. Untick one to move freely. *QNE* shows transforms as a position and a rotation, like
GlacierKit does.

If something doesn't move, it may be static. In your mod's file, set its `m_eRoomBehaviour` property to `ROOM_DYNAMIC`.

## Outfit parts
A character's outfit is made of parts, like a head, a jacket and a pair of shoes. In the tree they're under the
character, in `CharacterTemplate`, in the entity whose name starts with `OUTFIT_`. Select one to change its properties,
such as its textures and colours, or to move, rotate and scale it with the gizmo.

![Rotating a guard's jacket](/img/zhmmodsdk/outfit_part.jpg)

 * A change applies to **everyone** who wears that outfit.
 * The gizmo starts at the character you selected the part from. The part keeps moving with their bones.
 * Restarting the mission puts the part back.

How to keep the change in your mod depends on the part:

 * **Attached parts**, such as hats, badges, radios and glasses, are under a bone, in an entity like `Head_Attacher`.
   [Save them with GlacierKit](#syncing-with-glacierkit). The mesh stays the same, so other outfits can use it in another
   place.
 * **Parts that bend with the body**, such as jackets, trousers and shoes, are in the outfit's `m_aBodyParts`. The game
   ignores a position, rotation or scale that is saved on them, so change the mesh. You can move and reshape them from
   Blender while you play: see
   [Fitting Outfits in the Running Game](/docs/modding/hitman/tools/blender/tutorials/editor_connection).

Textures, colours and the other properties can be saved for both.

:::note
This needs a version of ZHMModSDK newer than v4.2.1. In older ones, moving an outfit part does nothing.
:::

## Syncing with GlacierKit
[GlacierKit](/docs/modding/hitman/tools/glacierkit) can connect to the Editor, so a change in one shows up in the other:

 1. In the game, click **EDITOR** and check that *Enable editor server* is ticked.
 2. In GlacierKit, open *Settings* and tick *Enable editor connection*.
 3. Open the entity file that has what you want to change, such as your mod's scenario.
 4. Select an entity in the game, and GlacierKit goes to it. Move it, or change a property, and its JSON changes too.
 5. Press <kbd>Ctrl</kbd> + <kbd>S</kbd> in GlacierKit to save the change to your mod.

It works the other way as well: right-click an entity in GlacierKit and use its *Editor* menu to select it in the game,
or to put it where 47 or the camera is. See
[The Editor connection](/docs/modding/hitman/tools/glacierkit/tutorials/entities#the-editor-connection).

Outfit parts sync too. Open the outfit's entity in GlacierKit, and the part gets an `m_mTransform` with its position and
rotation, and an `m_PrimitiveScale` with its scale. Change the numbers in GlacierKit and the part changes in the game.
Save and deploy, and [attached parts](#outfit-parts) are in their new place for everyone who uses the mod. On parts that
bend with the body, delete both before you release it, since the game doesn't use them there.

![An outfit part's transform and scale in GlacierKit](/img/zhmmodsdk/glacierkit_outfit_part.jpg)

If they get out of sync, rebuild the entity tree in the game. If that doesn't help, save your work and restart
GlacierKit.

### Other programs
Blender can connect to the Editor with the Glacier add-on: see
[Fitting Outfits in the Running Game](/docs/modding/hitman/tools/blender/tutorials/editor_connection).

Other programs can use the same connection: it's a WebSocket server on port `46735`, which only accepts connections from
your own computer. The messages are described in
[`editor.d.ts`](https://github.com/OrfeasZ/ZHMModSDK/blob/master/Mods/Editor/editor.d.ts), and there's an
[example client](https://github.com/OrfeasZ/ZHMModSDK/blob/master/Mods/Editor/editor-client.ts).
