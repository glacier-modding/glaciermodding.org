---
sidebar_position: 19
description: Making things happen when 47 or an NPC enters an area
---

# Trigger Volumes

A trigger volume is an invisible area that notices when someone enters or leaves it. For this tutorial, we will use one to have Super Targetman respond when 47 comes close. Then we'll go over the other things that you can do with them.

## Creating the trigger
A trigger consists of two parts: the volumes, which say where the area is, and the trigger itself, which says who it is for.

In GlacierKit, open the `scenario_modtown.entity.json` file. Right-click on the `Scenario_Modtown > Gameplay` node and create an entity named `Triggers`, to keep them all in one place. Right-click on the `Triggers` node and create an entity named `47 Nearby`, and in that one, create an entity named `47 Nearby Box`.

### The box
Click on the `47 Nearby Box` node and replace everything after the `parent` field with:
```json
	"name": "47 Nearby Box",
	"factory": "[modules:/zboxvolumeentity.class].pc_entitytype",
	"blueprint": "[modules:/zboxvolumeentity.class].pc_entityblueprint",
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
					"y": -12,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 6,
				"y": 4,
				"z": 3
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
`m_vGlobalSize` is the full size of the box in meters, and `m_mTransform` is the position of its **center**. This box is 3 meters high, so with its center at 1.5 meters it stands right on the floor.

> Put the box where 47 can walk. You can move it with the gizmo in the ZHMModSDK Editor like any other entity.

### The trigger
Click on the `47 Nearby` node and replace everything after the `parent` field with:
```json
	"name": "47 Nearby",
	"factory": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF 47 Nearby Box]"],
			"postInit": true
		}
	}
}
```
If you don't tell it otherwise, a trigger only reacts to 47. It has two output pins: `OnTrue` fires when he enters, and `OnFalse` fires when he leaves.

`m_Boxes` is a list, so an area with an odd shape can be made of several boxes. They work together as one area.

## Starting a drama with a trigger
There are two ways to use a trigger: connect its pins to something, or use it as a condition. A trigger is true for as long as someone is in it, so a drama can use it directly.

Right-click on the `NPCs > Dramas` node and create an entity named `Notice 47`. In it, create these entities:
* `Notice Role`
* `Notice Proxy`
* `Notice Conditions`
* `Notice Act`
* `Notice Speak`

`Notice 47`:
```json
	"name": "Notice 47",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Notice Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Notice Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		},
		"m_nCooldown": {
			"type": "float32",
			"value": 30
		}
	}
}
```
`Notice Role`:
```json
	"name": "Notice Role",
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
`Notice Proxy`:
```json
	"name": "Notice Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Notice 47]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Notice Act]"]
		}
	}
}
```
`Notice Conditions`, which is where the trigger comes in:
```json
	"name": "Notice Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF 47 Nearby]"],
			"postInit": true
		}
	}
}
```
`Notice Act`:
```json
	"name": "Notice Act",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armscrossed.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armscrossed.entitytemplate].pc_entityblueprint",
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
					"x": 18.5,
					"y": -12,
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
			"value": 6
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Notice Role]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"events": {
		"OnReached": {
			"Start": ["[ID OF Notice Speak]"]
		},
		"OnActTimeout": {
			"Done": ["[ID OF Notice Proxy]"]
		}
	}
}
```
`Notice Speak`:
```json
	"name": "Notice Speak",
	"factory": "[modules:/zspeakentity_sounddef.class].pc_entitytype",
	"blueprint": "[modules:/zspeakentity_sounddef.class].pc_entityblueprint",
	"properties": {
		"m_eSoundDef": {
			"type": "EActorSoundDefs",
			"value": "Gen_ThumbsUp"
		},
		"m_rActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Notice Role]",
			"postInit": true
		}
	}
}
```
Replace all the ids, and add `Notice 47` to the `m_aHigherPriority` list of the `Super Targetman Loop` node.

Press the save button, redeploy, relaunch, and start the mission. Walk 47 into the area. Super Targetman should come over, say something, and go back to his loop. After 30 seconds, he can do it again.

![trigger_volumes_notice.jpg](/img/customcampaigns/trigger_volumes_notice.jpg)

> The trigger is a **start** condition here, so the drama keeps going when 47 leaves. If 47 has to stay for it, put it in `m_aEnableConditions` instead.

## Remembering that 47 was there
Sometimes it matters that 47 has been somewhere, even after he has left. For that, connect `OnTrue` to a `ValueBool_Basic`, and never set it back:
```json
"events": {
	"OnTrue": {
		"SetTrue": ["[ID OF 47 Has Been Here]"]
	}
}
```
```json
	"name": "47 Has Been Here",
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
Then use `47 Has Been Here` in the conditions, instead of the trigger. If you do want it to become false when he leaves, you don't need this, as that's what the trigger itself already does.

## Triggering only once
To use a trigger only the first time, let it turn itself off. A trigger has the input pins `Enable` and `Disable`:
```json
"events": {
	"OnTrue": {
		"SetTrue": ["[ID OF 47 Has Been Here]"],
		"Disable": ["[ID OF 47 Nearby]"]
	}
}
```
Don't do this with a trigger that you use as a condition, as it doesn't notice 47 anymore once it's off.

You can use the same pins from somewhere else. For a trigger that only matters after Super Targetman is dead, signal `Disable` at the start, and `Enable` from `OnDead` of the `Super Targetman Death` entity.

## Reacting to an NPC
To notice one or more specific NPCs, list them in `m_TriggerEntities`, turn 47 off, and turn living NPCs on:
```json
	"name": "Super Targetman Outside",
	"factory": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Super Targetman Outside Box]"],
			"postInit": true
		},
		"m_TriggerEntities": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Super Targetman]"],
			"postInit": true
		},
		"m_TriggerOnHitman": {
			"type": "bool",
			"value": false
		},
		"m_TriggerOnActorAlive": {
			"type": "bool",
			"value": true
		}
	},
	"events": {
		"OnTrue": {
			"SetTrue": ["[ID OF He Is Outside]"]
		},
		"OnFalse": {
			"SetFalse": ["[ID OF He Is Outside]"]
		}
	}
}
```
Leave `m_TriggerEntities` out, and it reacts to every living NPC.

These are the properties that say who the trigger is for:

| Property | Default | What it does |
|---|---|---|
| `m_TriggerOnHitman` | `true` | Reacts to 47. |
| `m_TriggerOnActorAlive` | `false` | Reacts to NPCs that are alive. |
| `m_TriggerOnActorDead` | `false` | Reacts to dead NPCs. |
| `m_TriggerOnActorPacified` | `false` | Reacts to NPCs that are knocked out. |
| `m_TriggerOnThrownItem` | `false` | Reacts to items that are thrown into the area. |
| `m_TriggerEntities` | empty | The specific NPCs to react to. |
| `m_ExclusionList` | empty | Never reacts to these. |

With `m_TriggerOnActorDead`, for instance, a mission can notice that 47 has dragged a body to a certain place.

## Using a sphere
If you need a single round area, the sphere trigger is quicker, as it's only one entity:
```json
	"name": "47 Near The Exit",
	"factory": "[assembly:/templates/markup/volumetrigger.template?/triggersphere.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/volumetrigger.template?/triggersphere.entitytemplate].pc_entityblueprint",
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
					"x": 5,
					"y": 5,
					"z": 0
				}
			}
		},
		"m_fRadius": {
			"type": "float32",
			"value": 3
		},
		"m_bTestActors": {
			"type": "bool",
			"value": false
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"events": {
		"OnEnter": {
			"SetTrue": ["[ID OF 47 Has Been Here]"]
		}
	}
}
```
It's a little different from the other one:
* The output pins are `OnEnter` and `OnLeave`, instead of `OnTrue` and `OnFalse`.
* It reacts to both 47 and living NPCs, unless you set `m_bTestHitman` or `m_bTestActors` to `false`.

To combine a sphere with boxes, use `volumetriggercharacter` instead, and list `[modules:/zspherevolumeentity.class]` entities in its `m_Spheres`. They have an `m_fRadius` in place of `m_vGlobalSize`.

## If the trigger doesn't work
* Check that the id of the box is in `m_Boxes` of the trigger.
* Check the height of the box. The position is its center, so a box with a `z` position of `0` is half under the floor.
* If the trigger is for an NPC, check that `m_TriggerOnActorAlive` is `true`.
* With GlacierKit connected to the game, open the trigger, right-click on `OnTrue` in its `events`, and click `Signal pin in-game`. If that works, the problem is the area. If it doesn't, it's what comes after.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Our mission now has NPCs with something to do, who react to each other and to 47. On the next page, we'll give 47 something to use against them, by adding items and a place to hide bodies.
