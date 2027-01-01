---
sidebar_position: 34
description: Poisoning food, and a bathroom for the victim
---

# Poison

For this tutorial, we will have Super Targetman eat lunch, and let 47 poison it. With rat poison, he gets sick, and runs to the bathroom, where he's alone. With the lethal poison from the locker, he doesn't get that far.

There are three parts to it: the food that can be poisoned, someone who eats it, and a place to throw up.

## Adding the bathroom
Copy the `Bathroom` node from the [modtown_buildings.entity.json](/files/customcampaigns/modtown_buildings.entity.json) file, if you haven't already. In the `Gameplay > Setpieces` node, create an entity named `Toilet`:
```json
	"name": "Toilet",
	"factory": "[assembly:/_pro/environment/templates/props/toilets/toilet_modern_props_a.template?/toilet_modern_a_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/toilets/toilet_modern_props_a.template?/toilet_modern_a_00.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 90
				},
				"position": {
					"x": -13.85,
					"y": 24,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "1593bf20-f596-4d91-8d25-bdd09b0c379c"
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

The template has everything that a sick NPC needs. They find the nearest one by themselves, so you don't have to connect it to anything. While they kneel in front of it, 47 can stand behind them and drown them.

A bathroom should have a sink. That one is only a prop, in the `300_Bathroom` node:
```json
	"name": "Sink",
	"factory": "[assembly:/_pro/environment/templates/props/toilets/toilet_modern_props_a.template?/sink_wall_simple_a_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/toilets/toilet_modern_props_a.template?/sink_wall_simple_a_00.entitytemplate].pc_entityblueprint",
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
					"x": -0.6,
					"y": 1.72,
					"z": 0
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 300_Bathroom]",
			"postInit": true
		}
	}
}
```

![poison_bathroom.jpg](/img/customcampaigns/poison_bathroom.jpg)

## Adding the plate
He eats at the desk below his mirror, from the [NPC Interactions](npc_interactions.md) page. In the `Props` node, create an entity named `Lunch Plate`:
```json
	"name": "Lunch Plate",
	"factory": "[assembly:/_pro/environment/templates/props/food/food_props_a.template?/food_plate_b_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/food/food_props_a.template?/food_plate_b_00.entitytemplate].pc_entityblueprint",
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
					"y": -5.55,
					"z": 1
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

## Adding the drama
Super Targetman has lunch after he has checked on his duck. So we need another drama, with a condition that becomes true when the last one ends. In the `NPCs > Dramas` node, create an entity named `Lunch`, and in that, create the others.

`Lunch`:
```json
	"name": "Lunch",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Lunch Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Lunch Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		},
		"m_aHigherPriority": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Phone Meeting]",
				"[ID OF Duck Check]",
				"[ID OF Crying]"
			],
			"postInit": true
		}
	}
}
```
`Lunch Role`:
```json
	"name": "Lunch Role",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActorProvider": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman]",
			"postInit": true
		}
	}
}
```
`Lunch Proxy`:
```json
	"name": "Lunch Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Lunch]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Lunch Act]"]
		},
		"OnDone": {
			"SetFalse": ["[ID OF Lunch Ready]"]
		}
	}
}
```
`Lunch Ready`:
```json
	"name": "Lunch Ready",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_bValue": {
			"type": "bool",
			"value": false
		}
	}
}
```
`Lunch Conditions`:
```json
	"name": "Lunch Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Lunch Ready]"],
			"postInit": true
		}
	}
}
```
`Lunch Act`:
```json
	"name": "Lunch Act",
	"factory": "[assembly:/_pro/design/actor/acts/mr_iteminteraction.template?/act_mr_stand_eat_100cm.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr_iteminteraction.template?/act_mr_stand_eat_100cm.entitytemplate].pc_entityblueprint",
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
					"y": -6.2,
					"z": 0
				}
			}
		},
		"m_MovementType": {
			"type": "ZActBehaviorEntity.EMovementType",
			"value": "MT_WALK"
		},
		"m_AlignRotation": {
			"type": "ZActBehaviorEntity.ERotationAlignment",
			"value": "RA_EXACT"
		},
		"m_fActTimeout": {
			"type": "float32",
			"value": 40
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Lunch Role]",
			"postInit": true
		},
		"m_rSetPiece": {
			"type": "SEntityTemplateReference",
			"value": {
				"ref": "[ID OF Poison Trap]",
				"externalScene": null,
				"exposedEntity": "SetPieceHelpers_PoisonSource"
			},
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"events": {
		"OnActTimeout": {
			"Done": ["[ID OF Lunch Proxy]"]
		}
	}
}
```

Add `Lunch` to the `m_aHigherPriority` lists of the `Super Targetman Loop`, `Super Targetman Nervous`, and `Conversation` nodes. To start it, connect the end of the `Duck Check` drama to it. In the `events` of the `Duck Check Proxy` node, add this to `OnDone`:
```json
"SetTrue": ["[ID OF Lunch Ready]"]
```


The act is one that eats. What makes the food dangerous is its `m_rSetPiece`, which points to the poison trap.

### Not into the trash can
Most trash cans of the game are also a place to throw up, like the one from the [Containers](containers.md) page. That one is closer to him than the bathroom, so he'd run there, in front of everyone. In the `Gameplay > Setpieces` node, create these two:

`Sick at the Bin`:
```json
	"name": "Sick at the Bin",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_bValue": {
			"type": "bool",
			"value": false
		}
	}
}
```
`Sick at the Bin Conditions`:
```json
	"name": "Sick at the Bin Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Sick at the Bin]"],
			"postInit": true
		}
	}
}
```

And in the `Street Bin`, add this to the `properties`:
```json
"m_EnableSickSpotConditions": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Sick at the Bin Conditions]"]
}
```

As the value is `false`, nobody uses it for that anymore. 47 can still hide items in it.

## Adding the poison trap
In the `Setpieces` node, create an entity named `Poison Trap`:
```json
	"name": "Poison Trap",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_traps.template?/setpiece_trap_poison_100cm.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_traps.template?/setpiece_trap_poison_100cm.entitytemplate].pc_entityblueprint",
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
					"x": 0,
					"y": -0.65,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "368d2b8c-9790-4b04-8122-28dc22c54967"
		},
		"m_aConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Lunch Is Not Poisoned Yet]"],
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Lunch Act]",
			"postInit": true
		}
	},
	"subsets": {
		"AudioEmitters": ["fffffffffffffffe"]
	},
	"events": {
		"HasBeenPoisoned": {
			"SetFalse": ["[ID OF Lunch Is Not Poisoned Yet]"]
		}
	}
}
```

The act is its `m_eidParent`, so it's right in front of him, on the plate. It gives 47 the prompt to poison the food, when he has some poison. What happens next depends on what kind it is:

| Poison | What it does |
|---|---|
| Emetic, such as rat poison | He gets sick, and runs to the nearest toilet or bin. |
| Lethal | He dies. The guards treat the body as an accident. |
| Sedative | He falls asleep. |

Once Super Targetman has eaten, the trap is clean again, and the prompt would come back. Poisoning him once is enough, so we turn it off. `m_aConditions` is a list of values that all have to be `true` for the prompt to show. Next to the trap, create `Lunch Is Not Poisoned Yet`:
```json
	"name": "Lunch Is Not Poisoned Yet",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_bValue": {
			"type": "bool",
			"value": true
		}
	}
}
```

The `HasBeenPoisoned` pin of the trap sets it to `false`. To set off something else when the food is poisoned, connect it to the same pin.

### Rat poison
The lethal poison is in the locker. For the other kind, we'll put a can of rat poison on the ground next to the [cleaning cart](hide_in_plain_sight.md), where the staff would keep it. In the `Gameplay > Items > Keys and Keycards` node, create an entity named `Rat Poison Key`:
```json
	"name": "Rat Poison Key",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "8b37a3a8-8a20-4262-81c5-0fcd15f4bba9"
		}
	}
}
```

And in the `Gameplay > Items` node, one named `Rat Poison`:
```json
	"name": "Rat Poison",
	"factory": "[modules:/zitemspawner.class].pc_entitytype",
	"blueprint": "[modules:/zitemspawner.class].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 20
				},
				"position": {
					"x": 17.5,
					"y": 4.75,
					"z": 0.02
				}
			}
		},
		"m_rMainItemKey": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Rat Poison Key]",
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

![rat_poison.jpg](/img/customcampaigns/rat_poison.jpg)


## Testing
Make a new NAVP and AIRG. Redeploy, and start the mission. Get the rat poison next to the cart, and put it in the food before Super Targetman comes for lunch.

![poison_food.jpg](/img/customcampaigns/poison_food.jpg)

After the first bites, he should hold his stomach, and go to the bathroom. The prompt shouldn't come back, even if 47 finds more poison. If he throws up on the spot instead, he can't get to the toilet. Check the NAVP, and that the door of the bathroom isn't locked.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Now 47 can make Super Targetman go to the bathroom. On the next page, we'll give him something to drink, too.
