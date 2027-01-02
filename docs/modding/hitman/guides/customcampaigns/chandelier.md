---
sidebar_position: 36
description: A chandelier that 47 can drop on someone, and a winch to do it with
---

# Dropping a Chandelier

An accident is the best kind of kill, as nobody suspects anyone. For this tutorial, we will hang a chandelier above the phone, and connect it to a winch on the wall. When Super Targetman comes for the meeting, 47 can drop it on him.

Create a node named `Chandelier Trap` in `Gameplay > Setpieces`, for all of this.

## Adding the chandelier
The game's chandelier traps are made for big halls, and hang far below their ceiling. Our house is only 6 meters high, so we use a version with a shorter chain. Download [chandelier_trap_low.entity.json](/files/customcampaigns/chandelier_trap_low.entity.json), and save it as `modland/Setpieces/chandelier_trap_low.entity.json`.

In the `Chandelier Trap` node, create an entity named `Chandelier`:
```json
	"name": "Chandelier",
	"factory": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/chandelier_trap_low.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/chandelier_trap_low.entitytemplate].pc_entityblueprint",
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
					"x": -1,
					"y": 1.8,
					"z": 6
				}
			}
		},
		"On": {
			"type": "bool",
			"value": true
		},
		"DiffusePower": {
			"type": "float32",
			"value": 30
		},
		"GlowPower": {
			"type": "float32",
			"value": 30
		},
		"DiffuseColor": {
			"type": "SColorRGB",
			"value": "#ffcb87"
		},
		"m_vFarAttenuation": {
			"type": "SVector2",
			"value": {
				"x": 3.4,
				"y": 15
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 100_Building]",
			"postInit": true
		}
	},
	"subsets": {
		"Activatable_NormalGameplay, IEntity": [
			"fffffffffffffffe"
		],
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```

* The position is where it hangs from the **ceiling**. As its `m_eidParent` is the room, it's relative to the middle of the house.
* `On`, `DiffusePower` and the others are for its light, which makes the room look a lot warmer.
* The `Release` pin drops it. It falls, kills whoever is under it, and breaks.

## Adding the winch
Create an entity named `Winch`:
```json
	"name": "Winch",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_activators.template?/setpiece_activator_winch_manual_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_activators.template?/setpiece_activator_winch_manual_a.entitytemplate].pc_entityblueprint",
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
					"x": 11.85,
					"y": 3.65,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "9ec6edd3-282e-4094-b607-bb6e1ef7d3a9"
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
	"events": {
		"Completed": {
			"Release": ["[ID OF Chandelier]"]
		}
	},
	"subsets": {
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```

`Completed` fires when 47 has released it, and that signals `Release` of the chandelier. That's the whole trap.

| Other ways to set it off | What to connect |
|---|---|
| A lever or a button | The `Completed` pin of another `setpiece_activator` |
| Something that happens by itself | Any other pin, such as `OnTrue` of a [trigger volume](trigger_volumes.md) |

## Adding the rope
Without a rope, nobody knows what the winch is for. We'll make one with two pieces: from the winch up to the ceiling, and from there to the chain. In the `Winch` node, create these entities:

`Rope Top`:
```json
	"name": "Rope Top",
	"factory": "[assembly:/_pro/environment/templates/props/wires/wires.template?/wire_logic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/wires/wires.template?/wire_logic.entitytemplate].pc_entityblueprint",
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
					"x": -0.327,
					"y": 0.146,
					"z": 5.6
				}
			}
		},
		"m_Material": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/_pro/environment/materials/props/wires/rope_a.mi].pc_mi",
				"type": "normal"
			}
		},
		"m_nNumWires": {
			"type": "uint32",
			"value": 1
		},
		"m_nNumSimSegments": {
			"type": "uint32",
			"value": 1
		},
		"m_nNumRenderSegments": {
			"type": "uint32",
			"value": 1
		},
		"m_bUseWireMaterialLength": {
			"type": "bool",
			"value": true
		},
		"m_fWireMaterialLength": {
			"type": "float32",
			"value": 0.04
		},
		"m_fWireWidth": {
			"type": "float32",
			"value": 0.012
		},
		"m_fWireLength": {
			"type": "float32",
			"value": 2
		},
		"m_bSimulationEnabled": {
			"type": "bool",
			"value": false
		},
		"m_bUseTransformYAsTangents": {
			"type": "bool",
			"value": false
		},
		"m_eBendConstrainType": {
			"type": "EClothBendConstrainType",
			"value": "eClothBendConstrainType_Stick"
		},
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"m_bCalculateRestPose": {
			"type": "bool",
			"value": false
		},
		"m_bVisible": {
			"type": "bool",
			"value": true
		},
		"m_rAnchorTransform": {
			"type": "SEntityTemplateReference",
			"value": {
				"ref": "[ID OF Chandelier]",
				"externalScene": null,
				"exposedEntity": "Chandelier_Chain_A_250cm"
			},
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Winch]",
			"postInit": true
		}
	}
}
```
`Rope Winch`:
```json
	"name": "Rope Winch",
	"factory": "[assembly:/_pro/environment/templates/props/wires/wires.template?/wire_logic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/wires/wires.template?/wire_logic.entitytemplate].pc_entityblueprint",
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
					"x": -0.431,
					"y": 0.102,
					"z": 1.038
				}
			}
		},
		"m_Material": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/_pro/environment/materials/props/wires/rope_a.mi].pc_mi",
				"type": "normal"
			}
		},
		"m_nNumWires": {
			"type": "uint32",
			"value": 1
		},
		"m_nNumSimSegments": {
			"type": "uint32",
			"value": 1
		},
		"m_nNumRenderSegments": {
			"type": "uint32",
			"value": 1
		},
		"m_bUseWireMaterialLength": {
			"type": "bool",
			"value": true
		},
		"m_fWireMaterialLength": {
			"type": "float32",
			"value": 0.04
		},
		"m_fWireWidth": {
			"type": "float32",
			"value": 0.012
		},
		"m_fWireLength": {
			"type": "float32",
			"value": 2
		},
		"m_bSimulationEnabled": {
			"type": "bool",
			"value": false
		},
		"m_bUseTransformYAsTangents": {
			"type": "bool",
			"value": false
		},
		"m_eBendConstrainType": {
			"type": "EClothBendConstrainType",
			"value": "eClothBendConstrainType_Stick"
		},
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"m_bCalculateRestPose": {
			"type": "bool",
			"value": false
		},
		"m_bVisible": {
			"type": "bool",
			"value": true
		},
		"m_rAnchorTransform": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Rope Top]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Winch]",
			"postInit": true
		}
	}
}
```

A wire goes from its own position to the `m_rAnchorTransform`. For the first one, that's a part of the chandelier, so it's given with an `exposedEntity`.

| Property | What it does |
|---|---|
| `m_fWireWidth` | How thick it is, in meters. |
| `m_Material` | What it looks like. This one is a rope. |
| `m_bSimulationEnabled` | Whether it swings. A rope that's under tension doesn't. |

![chandelier.jpg](/img/customcampaigns/chandelier.jpg)

## Getting him to stand there
A trap is only as good as its place. On the [last page](phone_meeting.md), Super Targetman went to the middle of the house for the meeting, and waited there. Then, in `Meeting Act 2`, he went up to the phone, and checked his own. That act is at `14, 1.8, 0`, which is exactly below the chandelier. It kills whoever is less than a meter away from the middle.

To use it with another act, use the position of the chandelier in the scene, with `0` as the `z`.

## Testing
Redeploy, and start the mission. Call Super Targetman, and wait at the winch. He waits in the middle of the room first, so don't drop it too early.

![winch.jpg](/img/customcampaigns/winch.jpg)

It should kill him, and the guards should treat it as an accident. We'll make a challenge for it on the [Challenges](challenges.md) page.

* **It misses him.** Move the acts, or the chandelier. Look at it from above in the free camera to see how far it is.
* **It falls through the floor.** The ground below it has no collision.
* **Nothing happens.** Signal `Release` of the chandelier from GlacierKit. If that works, the problem is the event of the winch.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
There are many ways to do it now, but 47 always arrives at the same place. On the next page, we'll add more places to start the mission, and another way to leave.
