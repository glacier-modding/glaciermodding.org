---
sidebar_position: 3
title: Editing Entities
description: The entity editor - the tree, the editor pane, property overrides and override deletes, metadata and the Editor connection
---

Entities are how the game puts its levels together: a scene is made of bricks, a brick of entities, and an entity can
be a template made of more entities. GlacierKit opens them in the [QuickEntity](https://github.com/atampy25/quickentity-rs)
format:

 * an **entity** (`.entity.json`) is a whole entity of your own: a new brick, template or scene,
 * an **entity patch** (`.entity.patch.json`) is a list of changes to one of the game's entities.

To change one of the game's entities, open it from *Game content* (right-click it and choose *Open in Editor*, or
click *Open in editor* in its resource overview), change it, and press <kbd>Ctrl</kbd> + <kbd>S</kbd>: GlacierKit
saves your changes as an entity patch in your project. To make a new entity, right-click a folder in *Files*, choose
*New File*, and name it `something.entity.json`. To patch an entity that is already in your project, such as for an option of
your mod, right-click its file in *Files* and choose *Patch This Entity*.

Both open in the entity editor. Its three views are at the top: **Metadata**, **Overrides** and **Tree**.

## The Tree view
The Tree view has three panes: the **tree** at the top left, the **meta pane** below it, and the **editor** on the
right.

![The Tree view, with a chair selected](/img/glacierkit/entity_tree.jpg)

### The tree
The tree shows every entity in the file, under its parent. Each one shows its name and its ID, like
`Agent47_Default (6a561b6be27290db)`. Entities whose factory is a plain `zentity` with children show as folders.
Type in *Filter...* above the tree to show only the entities that match.

Click an entity to show it in the editor pane. Drag an entity onto another to make it that entity's child, and drag a
file from *Game content* onto the tree to add an entity of it.

Right-click an entity for:

![The right-click menu of an entity](/img/glacierkit/entity_tree_menu.jpg)


| Item | Does |
| ---- | ---- |
| *Create Entity* | Adds a child entity. Type its name and press <kbd>Enter</kbd>. It starts as a plain `zentity` with a new random ID: change its factory, blueprint and properties in the editor pane. |
| *Rename* | Renames the entity. |
| *Delete* | Deletes the entity, all of its children, and every reference to them in other entities' properties. |
| *Clipboard > Copy* | Copies the entity and its children. |
| *Clipboard > Paste* | Pastes the copied entities under this one, in this file or another. They get new IDs, references between them are kept, and references to entities that aren't in this file are removed. External scenes they need are added. |
| *Templates* | Adds a ready-made entity, like an NPC or a logic entity, as a child. |
| *Editor* | Works with the running game, when the Editor connection is on. See [The Editor connection](#the-editor-connection). |
| *Copy ID* | Copies the entity's ID. |
| *Help* | Shows the default value of every property of the entity's factory, and the input and output pins it has. |

### Changes in an entity patch
In an entity patch, tick *Highlight changes from original entity* above the views to see what your patch changes:

 * **green**: entities you added,
 * **purple**: entities you changed,
 * **red**: entities you deleted, still shown so you can bring them back.

Right-click a changed entity and choose *Revert to Original* to undo your changes to it, or a deleted one and choose
*Restore to Original* to bring it back. With *Use non-colour contrast* on in *Settings*, they show as bold, italic and
struck-through instead.

### The meta pane
The meta pane lists the selected entity's **reverse references**: the entities whose properties, pins or overrides
point at it. Click one to go to it. Children aren't listed unless *Show reverse parent references* is ticked, since
every child points at its parent.

Below it, **Notes** keeps notes about the entity, for your own reference. They're saved in the file as comments.

### The editor pane
The editor pane shows the selected entity as JSON:

```json
{
    "parent": "fffffffffffffffe",
    "name": "Wooden_Chair_01",
    "factory": "[assembly:/_pro/mymod/props/wooden_chair.wl2?/wooden_chair_destructible.linkedprim].pc_entitytype",
    "blueprint": "[assembly:/templates/linkedtemplatedestruction.template?/destructionsystem01.entitytemplate].pc_entityblueprint",
    "properties": {
        "m_mTransform": {
            "type": "SMatrix43",
            "value": {
                "rotation": { "x": 0, "y": 0, "z": 200 },
                "position": { "x": 1.6, "y": 1.2, "z": 0 }
            }
        },
        "m_eidParent": {
            "type": "SEntityTemplateReference",
            "value": "fffffffffffffffe",
            "postInit": true
        }
    }
}
```

 * `parent`: the entity it's under in the tree.
 * `factory` and `blueprint`: what it is, a module like `[modules:/zspatialentity.class]` or a template of the game.
 * `properties`: the values it has that differ from its factory's defaults, each with its `type` and `value`.
   References to other entities are their IDs. `postInit` sets a value after the entity is made, which references to
   other entities need.
 * `events`, `inputForwardings` and `outputForwardings`: its pin connections. `events` sends an output pin of this entity to
   input pins of others.
 * `propertyAliases`, `exposedEntities` and `exposedInterfaces`: what a template shows to the entities that use it.

Your changes apply as you type, once the JSON is valid. Errors are underlined, and hovering over one says what's wrong.

Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> for suggestions: the properties the factory has, with their types and
default values. Right-click in the editor pane for:

| Item | Does |
| ---- | ---- |
| *Follow reference* (<kbd>F12</kbd>) | Goes to the entity an ID points at. |
| *Open factory in new tab* (<kbd>F12</kbd> on the factory) | Opens the template the entity is made from. |
| *Open resource overview in new tab* | Opens the overview of the resource under the cursor. |
| *Visualise curve* | Draws a `ZCurve` property as a graph. |
| *Signal pin in-game* | Fires a pin of the entity in the running game, with the Editor connection. |

## The Overrides view
A brick or scene can change entities that it doesn't contain, in the other bricks loaded with it. These changes are
its overrides, and they're applied when it loads. The Overrides view has four lists, each edited as JSON:

![The Overrides view](/img/glacierkit/entity_overrides.jpg)

| List | What it does |
| ---- | ------------ |
| **Property overrides** | Sets properties of other entities. |
| **Override deletes** | Removes other entities. |
| **Pin connection overrides** | Adds pin connections between entities. |
| **Pin connection override deletes** | Removes pin connections. |

An entity in another brick is referred to by its ID and the brick it's in (`externalScene`). That brick has to be in
the entity's **External scenes**, in the Metadata view.

### Property overrides
Each property override is a list of entities, and the properties to set on all of them:

```json
[
    {
        "entities": [
            {
                "ref": "abcdef0123456789",
                "externalScene": "[assembly:/_pro/scenes/missions/thefacility/location_interior.brick].pc_entitytype"
            }
        ],
        "properties": {
            "m_bVisible": {
                "type": "bool",
                "value": false
            }
        }
    }
]
```

This hides the entity `abcdef0123456789` of the Final Test's `location_interior.brick`. An entity of the same file is
just its ID: `"entities": ["0123456789abcdef"]`.

### Override deletes
Override deletes is a list of the entities to remove, written the same way:

```json
[
    {
        "ref": "abcdef0123456789",
        "externalScene": "[assembly:/_pro/scenes/missions/thefacility/location_interior.brick].pc_entitytype"
    }
]
```

### Pin connection overrides and their deletes
Each one names an output pin of one entity and an input pin of another:

```json
[
    {
        "fromEntity": "0123456789abcdef",
        "fromPin": "EventOccurred",
        "toEntity": {
            "ref": "abcdef0123456789",
            "externalScene": "[assembly:/_pro/scenes/missions/thefacility/location_interior.brick].pc_entitytype"
        },
        "toPin": "Start"
    }
]
```

:::tip
Overrides or a patch? To change one of the game's entities, a patch (open the entity and save your changes) is
simpler, but keep in mind that it affects all instances of the entity, which may cause it to conflict with other mods.
When using a patch, it shows exactly what changed. Overrides are for a brick of your own that changes others, so your mod
keeps its changes in one place, and works with other mods that patch the same brick.
:::

## The Metadata view
![The Metadata view](/img/glacierkit/entity_metadata.jpg)

 * **Factory** and **Blueprint**: the paths of the entity's TEMP and TBLU, the files it becomes. Type a path, which is kept
   in the file as you typed it, or a hash. Once an entity patch is saved, they can't be changed.
 * **Root entity**: the entity at the top of the tree.
 * **Entity type**: *Template*, *Brick* or *Scene*.
 * **External scenes**: the other bricks this one refers to, in references and overrides.

## The Editor connection
With [ZHMModSDK](/docs/modding/hitman/tools/zhmmodsdk) and its [Editor mod](/docs/modding/hitman/tools/zhmmodsdk/editor) installed, and *Enable editor connection*
ticked in *Settings*, GlacierKit works with the running game. Right-click an entity in the tree and use the *Editor*
menu:

 * *Select in Editor*: selects the entity in the game's Editor.
 * *Move to Player Position* and *Adjust Rotation to Player*: puts the entity where 47 stands, facing where he faces.
 * *Move to Camera Position* and *Adjust Rotation to Camera*: puts it where the camera is.

Entities you move or change in the game's Editor update in GlacierKit, so you can lay out a level in the game and save
it from GlacierKit.
