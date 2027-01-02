---
sidebar_position: 20
description: Placing items, and containers to hide bodies in
---

# Adding Items and Hiding Places

For this tutorial, we will put a desk in the mission with a hammer on it, give Super Targetman an item to carry around, and add a chest that 47 can hide bodies in.

## Placing an item
Items are listed in the repository of the game. An item in a mission is made of two entities:

| Entity | What it does |
|---|---|
| `ZItemRepositoryKeyEntity` | Says which item it is, with the UUID of its repository entry. |
| `ZItemSpawner` | Puts the item in the mission. It has the position. |

### Finding an item
In GlacierKit, open the repository (`00204D1AFD76AB13.REPO`) from the `Game content` tab, and search for the item. We'll use the hammer, which is `3c24c96a-557c-472a-9d71-1a235d7383a7`.

### Adding a desk
The hammer needs something to lie on. In the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > Environment > 000_Outside > Geometry > Props` node, create an entity named `Desk`, and replace everything after the `parent` field with:
```json
	"name": "Desk",
	"factory": "[assembly:/_pro/environment/templates/props/furniture/antique_furniture_a.template?/medieval_oak_desk_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/furniture/antique_furniture_a.template?/medieval_oak_desk_a.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 0
				},
				"position": {
					"x": 15,
					"y": -5.1,
					"z": 0
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 000_Outside]",
			"postInit": true
		}
	}
}
```
Replace `[ID OF 000_Outside]` with the id of the `Scenario_Modtown > Environment > 000_Outside` node.

> Fixed props have to be in a room. If the `m_eidParent` isn't a room, or something in a room, the prop is there and 47 bumps into it, but you can't see it.

> The desk is in the way now, so make a new NAVP like on the [Creating a New Mission](scene_new.md) page. Otherwise, NPCs walk right through it.

### Adding the hammer
Right-click on the `Gameplay > Items` node and create an entity named `Hammer Key`:
```json
	"name": "Hammer Key",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "3c24c96a-557c-472a-9d71-1a235d7383a7"
		}
	}
}
```
And one named `Hammer`:
```json
	"name": "Hammer",
	"factory": "[modules:/zitemspawner.class].pc_entitytype",
	"blueprint": "[modules:/zitemspawner.class].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 60
				},
				"position": {
					"x": 15.6,
					"y": -5.2,
					"z": 1.03
				}
			}
		},
		"m_rMainItemKey": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Hammer Key]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```
Replace `[ID OF Hammer Key]` with the id of that entity. The hammer already lies flat without a rotation in `x` or `y`, so we only turn it around `z`. The `z` position is just above the top of the desk, which is 1 meter high.

![items_desk.jpg](/img/customcampaigns/items_desk.jpg)

If you don't want the item to be there from the start, set `m_bSpawnOnStart` to `false`, and signal `SpawnItem` when it should appear.

## Giving an item to an NPC
An NPC can carry items in their pockets, and drops them when knocked out or killed. Super Targetman will carry a USB stick with a kill list on it. On the [Creating Objectives](objectives.md) page, we'll make it an objective to get it.

### Making our own item
The game has several USB sticks, but each of them has a name that belongs to a mission. So let's copy one and give it our own name.

Open the repository file of our mod, like on the [Creating a New NPC](npc_new.md) page, click on `Add new item`, and set the contents of the new entry to:
```json
{
	"CarryAnimSetType": "EAST_SMALLOBJ",
	"CommonName": "Kill List",
	"Description": "UI_MODTOWN_KILL_LIST_DESC",
	"EnablePickUpOnRelease": true,
	"EquipAbility": "EA_CANNOT_BE_EQUIPPED",
	"HolsterAbility": "eHolsterQuestStorage",
	"HudIcon": "30672555722460639",
	"Image": "images/unlockables/item_perspective_c50f7a57-9e72-4029-b6f5-5ca125ee44ed_0.jpg",
	"InventoryCategoryIcon": "QuestItem",
	"InventoryCategoryName": "USBStick",
	"IsCheckedWhenFrisked": true,
	"ItemHandsCoverAnimLayer": "IH_ONEHANDED",
	"ItemHandsIdle": "IH_ONEHANDED",
	"ItemHandsUse": "IH_ONEHANDED",
	"ItemType": "eOther_GenericPickup",
	"Name_LOC": "UI_MODTOWN_KILL_LIST_NAME",
	"OnlineTraits": [
		"NONE"
	],
	"Runtime": "9110179256062930",
	"Title": "Kill List"
}
```
This is a copy of the entry with the UUID `c50f7a57-9e72-4029-b6f5-5ca125ee44ed`, and only the names are different. `Runtime` is the model of the item, and `HudIcon` and `Image` are its pictures. You can copy any other item of the game in the same way.

`Name_LOC` and `Description` are keys for the texts. Add them under the `data > localisation` section of the `manifest.json` file:
```json
    "UI_MODTOWN_KILL_LIST_NAME": { "english": "Kill List" },
    "UI_MODTOWN_KILL_LIST_DESC": { "english": "A USB stick with the names of everybody that Super Targetman wants gone." }
```

> The Campaign Editor can't make new items yet, but it knows the ones in your repository. After you've added it, `Kill List` is on the `Items` page, where you can change its name, description and image, and copy its UUID. If the editor was already open, close the mod there and open it again.

### Putting it in his pocket
Right-click on the `NPCs > Super Targetman` node and create an entity named `Kill List Key`:
```json
	"name": "Kill List Key",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "[KILL LIST'S REPOSITORY ENTRY UUID]"
		}
	}
}
```
Replace `[KILL LIST'S REPOSITORY ENTRY UUID]` with the UUID of the new repository entry.

Then add it to the `properties` of the `Super Targetman` node:
```json
"m_InventoryItemKeys": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Kill List Key]"],
	"postInit": true
}
```
This works for any item. The keys and keycards that guards have in the game are done the same way.

## Adding a place to hide a body
The game has ready-made containers for bodies. In GlacierKit, set the dropdown on the `Game content` tab to `Templates` and search for `setpiece_container_body`. There are chests, closets, freezers, dumpsters, and laundry carts. These are some of them:

| Template | What it is |
|---|---|
| `setpiece_container_body_chest_wooden_a` | A wooden chest |
| `setpiece_container_body_chest_wicker_a` | A wicker chest |
| `setpiece_container_body_crate_hightech_a` | A modern crate |
| `setpiece_container_body_freezer_a` | A chest freezer |
| `setpiece_container_body_closet_locker_a` | A tall locker |
| `setpiece_container_body_dumpster_wicker` | A big laundry basket |

We'll use the wooden chest. Right-click on the `Gameplay > Setpieces` node, create an entity named `Body Chest`, and replace everything after the `parent` field with:
```json
	"name": "Body Chest",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_containers.template?/setpiece_container_body_chest_wooden_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_containers.template?/setpiece_container_body_chest_wooden_a.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 180
				},
				"position": {
					"x": 46.4,
					"y": -41.7,
					"z": 0
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 000_Outside]",
			"postInit": true
		}
	}
}
```
This one needs the room as its `m_eidParent` as well. Otherwise, only the lid shows up, floating in the air.

That's all. The template already has the prompts, the animations, the lid, and the sounds. The chest has room for two bodies, and 47 can hide in it as well, as long as it isn't full.

It only opens from the front, so its back has to be against the wall. Here, that takes a `z` rotation of `180`. Leave some room in front of it for 47 to stand, and make a new NAVP here, too.

![items_chest.jpg](/img/customcampaigns/items_chest.jpg)

> Placing `[modules:/zhm5bodycontainer.class]` by itself doesn't work, as it is only one of the parts. Use one of the complete templates.

### Knowing that a body is hidden
The chest has these output pins:

| Pin | When it fires |
|---|---|
| `StartDumpingBody` | 47 starts to put a body in it. |
| `EndDumpingBody` | The body is in it. |
| `LidOpen` | The lid opens. |

You can connect them to the `SetTrue` pin of a `ValueBool_Basic`, for instance, and use that as a condition.

## Testing
Press the save button, redeploy, relaunch, and start the mission. Pick up the hammer from the desk, knock out Super Targetman, take the USB stick, and drag him to the chest.

Super Sidekick should start to search for him, as we made on the [NPCs Interacting With Each Other](npc_interactions.md) page. As long as the body is in the chest, he can't find it.

If an item isn't there, check that the UUID in the key is right, and that the item isn't inside of the desk or under the floor.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Now there is something to collect, and a reason to be careful. On the next page, we'll add more buildings, and guards who don't let just anyone in.
