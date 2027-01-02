---
sidebar_position: 33
description: Locked doors and lockers, keys, and disguises to find
---

# Locked Doors, Lockers and Disguises

The reception has a back door that is locked. For this tutorial, we will let 47 find the key for it, and give him a reason to go in: a locker with a disguise, and a locked one with poison.

## How keys work
A key doesn't belong to a door directly. In between, there is a **keyword**:

| Entity | What it does |
|---|---|
| Item | The key that 47 carries, with its repository entry. The entry has a keyword in it, such as `KEY_GECKO_LOCKER`. |
| Keyword | An entity with the same keyword. It lists everything that opens with it. |
| Door or locker | Is locked, until 47 has an item with the right keyword. |

So one key can open several things, and several keys can open the same thing.

## The door
A door has these properties. This is the back door, in the `200_Reception` node:
```json
"m_bIsLocked": {
	"type": "bool",
	"value": true
},
"m_bValueOpenFromInside": {
	"type": "bool",
	"value": false
},
"m_bValueOpenFromOutside": {
	"type": "bool",
	"value": true
},
"m_bValueUnlockIfOpened": {
	"type": "bool",
	"value": false
}
```

| Property | What it does |
|---|---|
| `m_bIsLocked` | Whether the door is locked. |
| `m_bValueOpenFromInside`, `m_bValueOpenFromOutside` | Whether it opens without a key on that side. The back door is locked from the outside. 47 can always leave through it, but he can't come in. |
| `m_bValueUnlockIfOpened` | Whether it stays unlocked after it has been opened. |

A locked door can also be picked with a lockpick or opened with a crowbar, if 47 has one.

## The key
In the `Gameplay > Items > Keys and Keycards` node, create an entity named `Staff Key Item`:
```json
	"name": "Staff Key Item",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "b9523cda-afc4-4be5-af46-de5e49e61ebf"
		}
	}
}
```

That's the staff key from the game. In the `Gameplay > Keywords` node, create an entity named `Staff Key Keyword`:
```json
	"name": "Staff Key Keyword",
	"factory": "[assembly:/_pro/design/gamecore/keywords/keywordkeys.template?/keyword_key_gecko_locker.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/gamecore/keywords/keywordkeys.template?/keyword_key_gecko_locker.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aHolders": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				{
					"ref": "[ID OF Reception Back Door]",
					"externalScene": null,
					"exposedEntity": "KeyWord_Key"
				},
				{
					"ref": "[ID OF Locked Locker]",
					"externalScene": null,
					"exposedEntity": "RequiredKey"
				}
			],
			"postInit": true
		}
	}
}
```

`m_aHolders` lists the door and the locker that we'll add in a moment. The `exposedEntity` is the part of them that wants a key.

Now someone has to have it. `Staff 01` has it in their pocket. Add this to the `properties` of the `Staff 01` node, in the same way as Super Targetman's USB stick on the [Adding Items and Hiding Places](items_hiding_places.md) page:
```json
"m_InventoryItemKeys": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Staff Key Item]"],
	"postInit": true
}
```

## A locker with a disguise
The lockers of the game are all locked, so for the first one we need a template that isn't. Download [item_locker_unlocked.entity.json](/files/customcampaigns/item_locker_unlocked.entity.json), and save it as `modland/Setpieces/item_locker_unlocked.entity.json`. It's a copy of the game's locker, with `StartUnlocked` set to `true`, and a prompt to open it.

In the `Gameplay > Setpieces` node, create an entity named `Unlocked Locker`:
```json
	"name": "Unlocked Locker",
	"factory": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/item_locker_unlocked.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/item_locker_unlocked.entitytemplate].pc_entityblueprint",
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
					"x": 13.8,
					"y": 28,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "aaad9763-dc4c-4e6a-8bef-5d4870be7ff1"
		},
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"subsets": {
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```

Then put the disguise in it. In the `Gameplay > Items` node, create an entity named `Staff Disguise`:
```json
	"name": "Staff Disguise",
	"factory": "[modules:/zclothbundlespawnentity.class].pc_entitytype",
	"blueprint": "[modules:/zclothbundlespawnentity.class].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": -94.6
				},
				"position": {
					"x": -0.219,
					"y": 0.366,
					"z": 0.108
				}
			}
		},
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "a745ca17-3a7e-4c15-8219-6a5d6245ac7f"
		},
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Unlocked Locker]",
			"postInit": true
		}
	}
}
```

`ZClothBundleSpawnEntity` is a pile of clothes that 47 can put on. The `m_RepositoryId` is the outfit, which is the one of the staff here. As its `m_eidParent` is the locker, the position is inside of that. To put a disguise somewhere else, such as on a table or a chair, use the position in the scene, and the scene as the `m_eidParent`.

> The outfit must be in the `outfits_modtown.entity.json` file. Otherwise, 47 becomes invisible.

![locker_disguise.jpg](/img/customcampaigns/locker_disguise.jpg)

## A locked locker with an item
This one opens with the same key as the back door. Create an entity named `Lethal Poison Key` in the `Keys and Keycards` node. It's the vial of lethal poison from the game:
```json
	"name": "Lethal Poison Key",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "7d668011-77f9-4cae-97f1-e3eda5e0c8b2"
		}
	}
}
```

And one named `Locked Locker` in the `Setpieces` node:
```json
	"name": "Locked Locker",
	"factory": "[assembly:/_pro/design/setpieces/unique/setpiece_stingray_unique.template?/setpiece_opulent_container_item_locker.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/unique/setpiece_stingray_unique.template?/setpiece_opulent_container_item_locker.entitytemplate].pc_entityblueprint",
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
					"x": 15.8,
					"y": 28,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "f638c340-a1ca-469a-b078-47eb5214bcd3"
		},
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"m_rMainItemKey": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Lethal Poison Key]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"subsets": {
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```

`m_rMainItemKey` is the item that is in it.
![locked_door.jpg](/img/customcampaigns/locked_door.jpg)

## Testing
Redeploy, and start the mission. Go to the back door without the key first: the prompt should be gray. Then knock out `Staff 01`, take their key, and try again. The key should open the second locker, too.

If the key doesn't work, check that the keyword of the item in the repository is the same as the one in the name of the `keyword_key` template.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
47 has poison in his pocket now. On the next page, we'll make use of it.
