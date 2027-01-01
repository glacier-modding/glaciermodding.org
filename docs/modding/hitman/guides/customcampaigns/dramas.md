---
sidebar_position: 15
description: Creating dramas with multiple acts, looping and not looping
---

# Creating Dramas

So far, Super Targetman just stands where we placed him. For this tutorial, we will give him something to do, using dramas.

First we'll make a drama that loops through three acts forever. Then we'll make one that plays two acts once, and goes back to the loop.

## What is a drama?

An act is one thing that an NPC does at one place, for instance looking in a mirror. A drama puts acts together, and says who does them and when. It is made of these entities:

| Entity | What it does |
|---|---|
| `DramaSituation` | The drama. It has the settings: the roles, the conditions, the priority, and whether it can play again. |
| `Role` | A part in the drama. It points to the NPC that plays it. |
| `DramaSituationProxy` | The start and the end of the drama. Its `OnStart` pin fires when the drama starts, and signalling its `Done` pin ends the drama. |
| Acts | What the role does, and where. The `Start` pin starts an act, and its `OnActTimeout` pin fires when the time is up. |

The entities are connected with pins. In QuickEntity JSON, the pins are in the `events` field of the entity that sends the signal:
```json
"events": {
	"OnActTimeout": {
		"Start": ["[ENTITY ID OF THE NEXT ACT]"]
	}
}
```
Read this as: when `OnActTimeout` fires on this entity, signal `Start` on the next act.

> NPCs need a NAVP and an AIRG to walk to their acts, so make sure that the mission has them before you start. We made them on the [Creating a New Mission](scene_new.md) page.

## Creating a looping drama

### Adding the entities
Open the `scenario_modtown.entity.json` file in GlacierKit and switch to the `Tree` tab. Right-click on the `Scenario_Modtown > NPCs` node and click `Create Entity` and set the name to `Dramas`. It's just a folder to keep things organized, so we can leave it as it is.

Right-click on the `Dramas` node and click `Create Entity` and set the name to `Super Targetman Loop`. Then right-click on the `Super Targetman Loop` node and create five entities in it, with these names:
* `Super Targetman Role`
* `Loop Proxy`
* `Loop Act 1`
* `Loop Act 2`
* `Loop Act 3`

We create them all first because they refer to each other. You can copy the entity id of any of them by right-clicking on it in the tree and clicking `Copy ID`.

### The drama
Click on the `Super Targetman Loop` node and in the contents, replace everything after the `parent` field with:
```json
	"name": "Super Targetman Loop",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Super Targetman Role]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		}
	}
}
```
Replace `[ID OF Super Targetman Role]` with the entity id of the `Super Targetman Role` entity.

### The role
Click on the `Super Targetman Role` node and replace everything after the `parent` field with:
```json
	"name": "Super Targetman Role",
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
Replace `[ID OF Super Targetman]` with the entity id of the `NPCs > Super Targetman` entity.

### The proxy
Click on the `Loop Proxy` node and replace everything after the `parent` field with:
```json
	"name": "Loop Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman Loop]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Loop Act 1]"]
		}
	}
}
```
Replace `[ID OF Super Targetman Loop]` and `[ID OF Loop Act 1]` with the ids of those entities. When the drama starts, the proxy starts the first act.

### The acts
Click on the `Loop Act 1` node and replace everything after the `parent` field with:
```json
	"name": "Loop Act 1",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_mirror_macho.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_mirror_macho.entitytemplate].pc_entityblueprint",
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
					"y": -6.1,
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
			"value": 10
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman Role]",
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
			"Start": ["[ID OF Loop Act 2]"]
		}
	}
}
```
Super Targetman will walk to this place, admire himself in the mirror for 10 seconds, and then start the second act.

Click on the `Loop Act 2` node and replace everything after the `parent` field with:
```json
	"name": "Loop Act 2",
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
					"x": 19.4,
					"y": -16,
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
			"value": 8
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman Role]",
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
			"Start": ["[ID OF Loop Act 3]"]
		}
	}
}
```

Click on the `Loop Act 3` node and replace everything after the `parent` field with:
```json
	"name": "Loop Act 3",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_tablet_work.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_tablet_work.entitytemplate].pc_entityblueprint",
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
					"x": 25,
					"y": -31.6,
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
			"value": 12
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman Role]",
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
			"Start": ["[ID OF Loop Act 1]"]
		}
	}
}
```
The last act starts the first act again. That's all that makes the drama loop, and since nothing signals `Done`, it never ends.

Replace the ids in all three acts with the ids of your entities.

These are the important properties of an act:

| Property | What it does |
|---|---|
| `m_pActor` | The role that does the act. Point it to the role, not to the NPC. |
| `m_mTransform` | Where the NPC stands, and which way they face. With a `z` rotation of `0` they face towards negative Y, with `180` towards positive Y, with `90` towards negative X and with `-90` towards positive X. |
| `m_fActTimeout` | How many seconds the act lasts. With `-1` it has no time limit, so `OnActTimeout` never fires. |
| `m_MovementType` | `MT_WALK` walks to the act. `MT_IGNORE_POSITION` does the act wherever the NPC is. |
| `m_AlignRotation` | `RA_EXACT` faces exactly the way that the act does, `RA_LOOSE` roughly, and `RA_NONE` ignores the rotation. |

> The positions in this guide are for the Modtown geometry from the [last page](geometry_new.md): from the building, along the big box wall, and around its corner. If you've made something else, the acts need to be on your own walkable area. While the mission is running with the ZHMModSDK Editor, move 47 to a good place, then in GlacierKit right-click on the act and click `Editor > Move to Player Position` and `Editor > Adjust Rotation to Player`.

Press the save button, redeploy, relaunch, and start the mission. Super Targetman should walk between his three acts.

![dramas_loop_desk.jpg](/img/customcampaigns/dramas_loop_desk.jpg)

![dramas_loop_wall.jpg](/img/customcampaigns/dramas_loop_wall.jpg)

## Finding more acts
In GlacierKit, on the `Game content` tab, set the dropdown to `Templates` and search for `act_mr_stand`. The names tell what they are: `mr` acts are for male NPCs and `fr` acts are for female NPCs, and then `stand` or `sit`, and what the NPC does.

To use one, copy its `Factory` and `Blueprint` into the act entity. Acts that need something, like a chair or a cigarette, may not work without it, so start with the simple standing ones.

## Creating a drama that plays once
Now let's make Super Targetman get nervous once, after he has done the second act of his loop. This drama has two acts and an end.

Right-click on the `Dramas` node and create an entity named `Super Targetman Nervous`. In it, create these entities:
* `Nervous Role`
* `Nervous Proxy`
* `Nervous Act 1`
* `Nervous Act 2`
* `Nervous Ready`
* `Nervous Conditions`

### The condition
Without a condition, a drama can start right away. We want this one to wait, so we need something that is false at first, and becomes true later. The game uses `ValueBool_Basic` entities for that.

Click on the `Nervous Ready` node and replace everything after the `parent` field with:
```json
	"name": "Nervous Ready",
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
Click on the `Nervous Conditions` node and replace everything after the `parent` field with:
```json
	"name": "Nervous Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Nervous Ready]"],
			"postInit": true
		}
	}
}
```
`Nervous Conditions` can hold a list of conditions, for when you need more than one.

### The drama, role, and proxy
Click on the `Super Targetman Nervous` node and replace everything after the `parent` field with:
```json
	"name": "Super Targetman Nervous",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Nervous Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Nervous Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": true
		}
	}
}
```
`m_bTerminateOnDone` is `true` here, so once the drama is done it doesn't play again.

Each drama has its own role, even when the same NPC plays it. Click on the `Nervous Role` node and replace everything after the `parent` field with:
```json
	"name": "Nervous Role",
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

Click on the `Nervous Proxy` node and replace everything after the `parent` field with:
```json
	"name": "Nervous Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman Nervous]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Nervous Act 1]"]
		}
	}
}
```

### The acts
Click on the `Nervous Act 1` node and replace everything after the `parent` field with:
```json
	"name": "Nervous Act 1",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_anxious_looking_around.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_anxious_looking_around.entitytemplate].pc_entityblueprint",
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
					"x": 17,
					"y": -21,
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
			"value": 8
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Nervous Role]",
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
			"Start": ["[ID OF Nervous Act 2]"]
		}
	}
}
```
Click on the `Nervous Act 2` node and replace everything after the `parent` field with:
```json
	"name": "Nervous Act 2",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_phone_text.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_phone_text.entitytemplate].pc_entityblueprint",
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
					"x": 17,
					"y": -26,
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
			"value": "[ID OF Nervous Role]",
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
			"Done": ["[ID OF Nervous Proxy]"]
		}
	}
}
```
This is the difference with the looping drama: the last act signals `Done` on the proxy, which ends the drama. If you forget this, the NPC never goes back to what they were doing.

Replace all the ids with the ids of your entities.

### Starting it from the loop
Two things are left to do in the loop drama.

First, Super Targetman is always busy with his loop, so the nervous drama has to go before it. Click on the `Super Targetman Loop` node, and add this to its `properties`:
```json
"m_aHigherPriority": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Super Targetman Nervous]"],
	"postInit": true
}
```
This is the list of dramas that have a higher priority **than this one**. When one of them can start, it interrupts this drama, and when it's done, this drama continues.

Second, something has to make `Nervous Ready` true. Click on the `Loop Act 2` node and change its `events` to:
```json
"events": {
	"OnActTimeout": {
		"Start": ["[ID OF Loop Act 3]"],
		"SetTrue": ["[ID OF Nervous Ready]"]
	}
}
```
A pin can signal as many entities as you'd like.

Press the save button, redeploy, relaunch, and start the mission. After crossing his arms, Super Targetman should do his two nervous acts, and then go back to his loop. He won't get nervous again.

![dramas_nervous.jpg](/img/customcampaigns/dramas_nervous.jpg)

## Playing it again after a while
To play a drama more than once, set `m_bTerminateOnDone` to `false`, and use `m_nCooldown` to set how many seconds it has to wait before it can start again:
```json
"m_bTerminateOnDone": {
	"type": "bool",
	"value": false
},
"m_nCooldown": {
	"type": "float32",
	"value": 60
}
```
The conditions still count. In our example `Nervous Ready` stays true, so he would get nervous again every time that the cooldown is over. To wait for the second act of the loop again, set it back to false when the drama ends, by adding this to the `events` of the `Nervous Proxy` entity:
```json
"OnDone": {
	"SetFalse": ["[ID OF Nervous Ready]"]
}
```

## Drama settings

| Property | What it does |
|---|---|
| `m_aRoles` | The roles of the drama. Every role has to be in here. |
| `m_aStartConditions` | Conditions that have to be true for the drama to start. |
| `m_aEnableConditions` | Conditions for the drama to be allowed at all, for things that shouldn't change halfway through. |
| `m_aHigherPriority` | The dramas that go before this one. |
| `m_nBasePriority` | A number for the priority. Most of the game's dramas leave it at `0` or set it to `10`, and use `m_aHigherPriority` for the order. |
| `m_bTerminateOnDone` | `true` to never play again after it's done. |
| `m_nCooldown` | How many seconds to wait before it can play again. |

A drama is also a condition itself: it has the exposed entities `Playing`, `Paused` and `Stopped`. To use one in a list of conditions, write it like this:
```json
{
	"ref": "[ID OF THE DRAMA]",
	"externalScene": null,
	"exposedEntity": "Playing"
}
```

## If the drama doesn't play
* If the NPC doesn't move at all, check that the role is in the `m_aRoles` of the drama, that the `m_rOriginalDrama` of the proxy is the drama, and that `OnStart` of the proxy starts the first act.
* If the NPC stops after an act, check the `OnActTimeout` of that act, and that `m_fActTimeout` isn't `-1`. Some acts, such as `act_mr_stand_look_left_right`, are over after one animation, and then `OnActTimeout` doesn't fire either. Use one that repeats, such as `act_mr_stand_armscrossed`.
* If the NPC doesn't walk to an act, check in NavKit that the act is on the NAVP, and that the NAVP is connected from there to where the NPC is.
* With GlacierKit connected to the game, you can right-click on the name of a pin in the contents of an entity, for instance `OnStart`, and click `Signal pin in-game`. That way you can try each step without waiting for the one before it.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Super Targetman now has a routine. On the next page, we'll use the same thing to fill the town with civilians.
