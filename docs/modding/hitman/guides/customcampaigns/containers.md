---
sidebar_position: 29
description: Trash cans and closets where 47 can hide a gun or a body
---

# Hiding Guns and Bodies

Before 47 is searched, he has to get rid of his gun. If he just drops it, a guard finds it. For this tutorial, we will put a trash can around the corner from the reception, where he can hide it and get it back later. And we'll put a closet for a body next to the desk with the hammer, and one in the reception.

## Adding the trash can
In the `scenario_modtown.entity.json` file, right-click on the `Gameplay > Setpieces` node and create an entity named `Street Bin`:
```json
	"name": "Street Bin",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_containers.template?/setpiece_container_items_street_bin_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_containers.template?/setpiece_container_items_street_bin_a.entitytemplate].pc_entityblueprint",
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
					"x": 11.9,
					"y": 20.3,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "4b097216-9612-4f8f-a302-02073adda323"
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

The guard at the door of the reception doesn't see this corner. That matters, because 47 gets in trouble when someone watches him with a gun in his hand.

* `m_sId` is a new UUID. Generate one for each container, as the game uses it to remember what's in there.
* `m_eRoomBehaviour` is `ROOM_DYNAMIC`, like for all set pieces with a prompt.

To use it, 47 holds the gun, and gets the prompt to conceal it. After that, the prompt offers to take it out again.

![street_bin.jpg](/img/customcampaigns/street_bin.jpg)

## Adding the closet
We've already added a chest for a body on the [Adding Items and Hiding Places](items_hiding_places.md) page. It's a good idea to have another one close to where the player finds a weapon. In the `Setpieces` node, create an entity named `Hammer Desk Body Closet`:
```json
	"name": "Hammer Desk Body Closet",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_containers.template?/setpiece_container_body_closet_antique_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_containers.template?/setpiece_container_body_closet_antique_a.entitytemplate].pc_entityblueprint",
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
					"x": 17.2,
					"y": -4.8,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "e613a568-ceaa-453a-85d7-4e5a17ed71ba"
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

47 can also hide in it himself, until the guards have gone.

> The back of the closet has to be at the wall. The prompt and the animations are at its front, which is on the negative `y` side.

### One for the locker room
In the back of the reception, a closet would look out of place. There's also a metal one, which fits in there. On the [Locked Doors](locked_doors.md) page, we'll put more lockers next to it. Create an entity named `Locker Room Body Closet`:
```json
	"name": "Locker Room Body Closet",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_containers.template?/setpiece_container_body_closet_locker_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_containers.template?/setpiece_container_body_closet_locker_a.entitytemplate].pc_entityblueprint",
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
					"x": 15,
					"y": 21.78,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "35610d9b-af9f-4135-a62e-0999bd086ac7"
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
		"AudioEmitters": ["fffffffffffffffe"]
	}
}
```

![locker_body_closet.jpg](/img/customcampaigns/locker_body_closet.jpg)

## Other containers
Set the dropdown on the `Game content` tab of GlacierKit to `Templates`, and search for `setpiece_container`. These are some of them:

| Name | What it's for |
|---|---|
| `setpiece_container_items_...` | Guns and other items, such as trash cans and safes |
| `setpiece_container_body_...` | Bodies, and 47 himself, such as closets and chests |

## Testing
Both of them are in the way of NPCs, so make a new NAVP and AIRG. Redeploy, and start the mission. Take out a pistol near the trash can, and hide it. Then walk to the door of the reception. The guard should search 47, find nothing, and let him in.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
47 can walk in with empty pockets now, just like everyone else. And there should be more of them: on the next page, we'll add a crowd.
