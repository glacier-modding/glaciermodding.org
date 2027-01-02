---
sidebar_position: 22
description: Required and optional objectives, and the events behind them
---

# Creating Objectives

Our mission has one objective: eliminating Super Targetman. For this tutorial, we will add three more, each of a different kind:

| Objective | Kind | Required |
|---|---|---|
| Eliminate Super Targetman | Kill | Yes |
| Get the kill list | Collect an item | Yes |
| Eliminate Super Sidekick | Kill | No |
| Destroy the rubber duck | Something that we made ourselves | No |

## How objectives work
The objectives are in the mission contract, and not in the scene. While the mission is running, the game sends events to the server for everything that happens: `Kill` when an NPC dies, `ItemPickedUp` when 47 picks something up, and many more. Each objective waits for its own event, and checks whether it is about the right thing.

These are the most important fields of an objective:

| Field | What it does |
|---|---|
| `Id` | A UUID of its own. Generate a new one for each objective in the `Text tools` of GlacierKit. |
| `Category` | `primary` for a required objective, and `secondary` for an optional one. The exit only appears once all the required ones are done. |
| `ObjectiveType` | `kill`, `setpiece`, or `custom`. This is for how it is shown. |
| `BriefingName`, `BriefingText`, `Image` | What the mission menu shows. |
| `HUDTemplate` | `display` is the text in the mission. `optional` marks it as optional there. |
| `Definition` | The states of the objective, and the events that move it from one to the next. |

`Definition` is a state machine. The objective begins in the `Start` state, and it's done when it gets to the `Success` state. There is also a `Failure` state, for objectives that can fail.

## With the Campaign Editor
Open the Modtown mission. For each of the three, click `New objective`, choose what has to happen, and click `Next`:

| Objective | `What to do` | Then |
|---|---|---|
| Get the kill list | `Pick up an item` | For `Item`, choose the UUID of the kill list. The editor shows it instead of the name, as our item has no `Name`. |
| Eliminate Super Sidekick | `Eliminate someone (state machine, for optional targets)` | For `Who`, choose `Super Sidekick`. |
| Destroy the rubber duck | `An event from the scene` | For the name of the event, enter `RubberDuckDestroyed`. |

Then click on each of them, and fill in the rest:

1. For the kill list and the duck, change the name, the `Briefing text`, and the `Text during the mission`. You can take the texts from the JSON below.
2. For Super Sidekick and the duck, tick `Optional`. The mission menu doesn't say that an objective is optional, so start the name of the duck's objective with `(Optional)`.
3. Give the duck's objective an image. The others have one already. If the tile is still empty after that, choose the image once more.

`On the loading screen` is already ticked, so they also show while the mission is loading. For Super Sidekick, `Shown as a target` is ticked as well.

> Don't change the name of Super Sidekick's objective on its tile. It's the name of the character, so that would rename him everywhere. To add `(Optional)` to it, go to `Play`, open `Contract as JSON`, and change the `BriefingName` of his objective to `(Optional) Super Sidekick`. Add the `LongBriefingText` there too, which you can find [below](#an-optional-kill).

![editor_objectives.jpg](/img/customcampaigns/editor_objectives.jpg)

`How it gets completed` is the logic. To see it as JSON, click `Show the JSON`. You can also change it there, for anything that the list doesn't have.

The editor puts the objectives in the mission contract and in the Peacock plugin. The duck itself, and the event that it sends, are in the scene. So you still need the steps under [The rubber duck](#the-rubber-duck) and [Sending the event](#sending-the-event).

:::info Under the hood
The JSON of the objectives below is what the editor makes, and the explanations are about how it works. To write it by hand instead, follow these steps.
:::

## The required kill
Open the `shared/Mission Contracts/mission_modtown.contract.json` file. We made this objective on the [Creating a New Mission](scene_new.md) page already:
```json
{
	"Id": "[NEW GENERATED UUID]",
	"Category": "primary",
	"ObjectiveType": "setpiece",
	"DisplayAsKillObjective": true,
	"ForceShowOnLoadingScreen": true,
	"IsHidden": false,
	"BriefingName": "$($repository [SUPER TARGETMAN'S REPOSITORY ENTRY UUID]).Name",
	"Image": "images/campaign_demo/modtown/super_targetman.jpg",
	"HUDTemplate": {
		"display": "Eliminate Super Targetman"
	},
	"BriefingText": "Eliminate Super Targetman",
	"SuccessEvent": {
		"EventName": "Kill",
		"EventValues": {
			"RepositoryId": "[SUPER TARGETMAN'S REPOSITORY ENTRY UUID]"
		}
	}
}
```
With `SuccessEvent`, it waits for a single event. That is the short way to write an objective, and it's enough for a kill.

## Collecting an item
On the [Adding Items and Hiding Places](items_hiding_places.md) page, we gave Super Targetman a USB stick. Add this to the `Objectives` array:
```json
{
	"Id": "[NEW GENERATED UUID]",
	"Category": "primary",
	"ObjectiveType": "custom",
	"ForceShowOnLoadingScreen": true,
	"Image": "images/unlockables/item_perspective_c50f7a57-9e72-4029-b6f5-5ca125ee44ed_0.jpg",
	"BriefingName": "Get the Kill List",
	"BriefingText": "Super Targetman carries a USB stick with a kill list on it. Take it from him.",
	"HUDTemplate": {
		"display": "Get the kill list from Super Targetman",
		"iconType": 17
	},
	"Type": "statemachine",
	"Definition": {
		"Scope": "session",
		"Context": {
			"Targets": [
				"[KILL LIST'S REPOSITORY ENTRY UUID]"
			]
		},
		"States": {
			"Start": {
				"ItemPickedUp": {
					"Condition": {
						"$inarray": {
							"in": "$.Targets",
							"?": {
								"$eq": [
									"$.#",
									"$Value.RepositoryId"
								]
							}
						}
					},
					"Transition": "Success"
				}
			}
		}
	}
}
```
Replace `[KILL LIST'S REPOSITORY ENTRY UUID]` with the UUID of its repository entry.

Here is what happens in the `Definition`:
* `Context` has our own values. `Targets` is a list with the repository id of the USB stick.
* In the `Start` state, the objective waits for the `ItemPickedUp` event.
* `Condition` checks whether the `RepositoryId` of the item that was picked up is in the list. `$Value` is what came with the event.
* If it is, `Transition` goes to `Success`.

There can be more than one id in `Targets`, for instance when there are two copies of a document, and one of them is enough.

## An optional kill
The one for Super Sidekick is `secondary`, so the mission can be finished without it:
```json
{
	"Id": "[NEW GENERATED UUID]",
	"Category": "secondary",
	"ObjectiveType": "custom",
	"DisplayAsKillObjective": true,
	"ForceShowOnLoadingScreen": true,
	"ExcludeFromScoring": true,
	"Image": "images/campaign_demo/modtown/super_sidekick.jpg",
	"BriefingName": "(Optional) Super Sidekick",
	"BriefingText": "Eliminate Super Sidekick",
	"LongBriefingText": "$loc NPC_SUPER_SIDEKICK_DESC",
	"HUDTemplate": {
		"optional": true,
		"display": "Eliminate Super Sidekick"
	},
	"Type": "statemachine",
	"Definition": {
		"Scope": "session",
		"Context": {
			"Targets": [
				"[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]"
			]
		},
		"States": {
			"Start": {
				"Kill": {
					"Condition": {
						"$inarray": {
							"in": "$.Targets",
							"?": {
								"$eq": [
									"$.#",
									"$Value.RepositoryId"
								]
							}
						}
					},
					"Transition": "Success"
				}
			}
		}
	}
}
```
Replace `[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]` with the UUID of his repository entry.

* `"optional": true` in the `HUDTemplate` shows it as optional.
* `ObjectiveType` is `custom`, and not `kill`. Peacock lists everything with `kill` as a target, which hides that it's optional. `DisplayAsKillObjective` still shows it like a kill.
* `ForceShowOnLoadingScreen` also shows it while the mission is loading. Otherwise, only the kills are there.
* The mission menu doesn't say that an objective is optional, so we write it in the `BriefingName`. It comes first, because long names are cut off.
* `LongBriefingText` is what the menu shows when the player opens the objective. `$loc` takes a text from our manifest, and this one is his description from the repository, `NPC_SUPER_SIDEKICK_DESC`. Without it, the `BriefingText` is repeated there.
* `ExcludeFromScoring` keeps it out of the rating.

If NPCs are not a target, killing them costs points. Because he is listed in an objective, he doesn't count as a non-target.

## An objective for anything else
The game doesn't have an event for every prop. For those, the scene can send an event of its own.

### The rubber duck
The duck will be in the guardhouse, in the hostile area of the [last page](zones.md). First it needs a desk, in the `400_Guardhouse` node:
```json
	"name": "Duck Desk",
	"factory": "[assembly:/_pro/environment/templates/props/furniture/antique_furniture_a.template?/medieval_oak_desk_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/furniture/antique_furniture_a.template?/medieval_oak_desk_a.entitytemplate].pc_entityblueprint",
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
					"x": 3.05,
					"y": 0,
					"z": 0
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 400_Guardhouse]",
			"postInit": true
		}
	}
}
```

In the `scenario_modtown.entity.json` file, right-click on the `Gameplay > Setpieces` node and create an entity named `Rubber Duck`:
```json
	"name": "Rubber Duck",
	"factory": "[assembly:/_pro/design/setpieces/unique/setpiece_sniperchallenge_unique.template?/sc_rubber_duck.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/unique/setpiece_sniperchallenge_unique.template?/sc_rubber_duck.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 70
				},
				"position": {
					"x": 56.9,
					"y": -29.6,
					"z": 1
				}
			}
		},
		"Texture2D_01": {
			"type": "ZRuntimeResourceID",
			"value": "[assembly:/_pro/environment/textures/constants/color_yellow.texture?/diffuse_b.tex](ascolormap).pc_tex"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"events": {
		"OnHit": {
			"Send": ["[ID OF Rubber Duck Destroyed]"]
		}
	}
}
```
This duck is from the sniper missions. It bursts when it is shot, and its `OnHit` pin fires. Hitting it with something doesn't work, so 47 needs a gun for this one. `Texture2D_01` is its color.

![objectives_duck.jpg](/img/customcampaigns/objectives_duck.jpg)

### Sending the event
In the same place, create an entity named `Rubber Duck Destroyed`:
```json
	"name": "Rubber Duck Destroyed",
	"factory": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entityblueprint",
	"properties": {
		"Name": {
			"type": "ZString",
			"value": "RubberDuckDestroyed"
		}
	}
}
```
When it gets the `Send` signal, it sends an event with the name in `Name`. You can choose that name yourself, as long as the objective uses the same one.

`Send` can come from any pin. Connect it to `OnTrue` of a [trigger volume](trigger_volumes.md) and you have an objective to go somewhere, or to `EndDumpingBody` of the chest for an objective to hide a body.

### The objective
```json
{
	"Id": "[NEW GENERATED UUID]",
	"Category": "secondary",
	"ObjectiveType": "custom",
	"ForceShowOnLoadingScreen": true,
	"ExcludeFromScoring": true,
	"Image": "images/campaign_demo/modtown/rubber_duck.jpg",
	"BriefingName": "(Optional) Destroy the Rubber Duck",
	"BriefingText": "Super Targetman loves the rubber duck on the desk. Destroy it.",
	"HUDTemplate": {
		"optional": true,
		"display": "Destroy the rubber duck",
		"iconType": 17
	},
	"Type": "statemachine",
	"Definition": {
		"Scope": "session",
		"States": {
			"Start": {
				"RubberDuckDestroyed": {
					"Transition": "Success"
				}
			}
		}
	}
}
```
This one doesn't need a condition, since nothing else sends that event.

It also needs a picture for the mission menu. Save one as `blobs/images/campaign_demo/modtown/rubber_duck.jpg`, with 693 x 517 pixels like the others.

### Checking on the duck
Super Targetman loves his duck, so he should look after it now and then. That also gives 47 a reason to wait for him there. In the `NPCs > Dramas` node, create an entity named `Duck Check`, and in that, create the others.

`Duck Check`:
```json
	"name": "Duck Check",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Duck Check Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Duck Check Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		},
		"m_aHigherPriority": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Phone Meeting]"],
			"postInit": true
		}
	}
}
```
`Duck Check Role`:
```json
	"name": "Duck Check Role",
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
`Duck Check Proxy`:
```json
	"name": "Duck Check Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Duck Check]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Duck Check Act]"]
		},
		"OnDone": {
			"SetFalse": ["[ID OF Duck Check Ready]"],
			"Done": ["[ID OF Sidekick Waits Outside Proxy]"]
		}
	}
}
```
`Duck Check Ready`:
```json
	"name": "Duck Check Ready",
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
`Duck Check Conditions`:
```json
	"name": "Duck Check Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Duck Check Ready]"],
			"postInit": true
		}
	}
}
```
`Duck Check Act`:
```json
	"name": "Duck Check Act",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_inspect_100cm.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_inspect_100cm.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": -90
				},
				"position": {
					"x": 55.9,
					"y": -30,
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
			"value": 30
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Duck Check Role]",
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
			"Done": ["[ID OF Duck Check Proxy]"]
		}
	}
}
```

To start it, connect the end of his loop to `Duck Check Ready`. In the `events` of `Loop Act 3`, add this to `OnActTimeout`:
```json
"SetTrue": ["[ID OF Duck Check Ready]"]
```

Super Sidekick isn't allowed to see the duck, and waits outside:

`Sidekick Waits Outside`:
```json
	"name": "Sidekick Waits Outside",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Sidekick Waits Outside Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Duck Check Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		},
		"m_aHigherPriority": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Sidekick Search]",
				"[ID OF Sidekick Waits]"
			],
			"postInit": true
		}
	}
}
```
`Sidekick Waits Outside Role`:
```json
	"name": "Sidekick Waits Outside Role",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActorProvider": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Sidekick]",
			"postInit": true
		}
	}
}
```
`Sidekick Waits Outside Proxy`:
```json
	"name": "Sidekick Waits Outside Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Sidekick Waits Outside]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Waiting Outside Act]"]
		}
	}
}
```
`Waiting Outside Act`:
```json
	"name": "Waiting Outside Act",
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
					"x": 48.6,
					"y": -33,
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
			"value": -1
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Sidekick Waits Outside Role]",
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

Both dramas have to interrupt the others, so add `Duck Check` to the `m_aHigherPriority` lists of `Super Targetman Loop`, `Super Targetman Nervous` and `Conversation`, and `Sidekick Waits Outside` to the one of `Follow Targetman`.

### When the duck is gone
If Super Targetman finds his duck destroyed, he can't just look at it as if nothing has happened. He should cry. For that, we need to know two things: that the duck is gone, and that he is there to see it.

The second one is a trigger volume, like on the [last page about them](trigger_volumes.md). In the `Gameplay > Triggers` node, create an entity named `Target in the Duck Room`, and its box in that:

`Target in the Duck Room`:
```json
	"name": "Target in the Duck Room",
	"factory": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Duck Room Box]"],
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
		},
		"m_TriggerOnActorPacified": {
			"type": "bool",
			"value": true
		},
		"m_TriggerOnActorDead": {
			"type": "bool",
			"value": true
		}
	},
	"events": {
		"OnTrue": {
			"SetTrue": ["[ID OF Target Is at the Duck]"]
		},
		"OnFalse": {
			"SetFalse": ["[ID OF Target Is at the Duck]"]
		}
	}
}
```
`Duck Room Box`:
```json
	"name": "Duck Room Box",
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
					"x": 54,
					"y": -30,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 7.6,
				"y": 7.6,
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

Then the drama. In the `NPCs > Dramas` node, create an entity named `Crying`, and in that, create the others.

`Crying`:
```json
	"name": "Crying",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Crying Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Crying Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		},
		"m_aHigherPriority": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Phone Meeting]"],
			"postInit": true
		}
	}
}
```
`Crying Role`:
```json
	"name": "Crying Role",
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
`Crying Proxy`:
```json
	"name": "Crying Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Crying]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Crying Act]"]
		},
		"OnDone": {
			"SetFalse": ["[ID OF Duck Is Destroyed]"]
		}
	}
}
```
`Duck Is Destroyed`:
```json
	"name": "Duck Is Destroyed",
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
`Target Is at the Duck`:
```json
	"name": "Target Is at the Duck",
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
`Crying Conditions`:
```json
	"name": "Crying Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Duck Is Destroyed]",
				"[ID OF Target Is at the Duck]"
			],
			"postInit": true
		}
	}
}
```
`Crying Act`:
```json
	"name": "Crying Act",
	"factory": "[assembly:/_pro/design/actor/acts/levels/italy.template?/act_mr_silvio_kneel_crying.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/levels/italy.template?/act_mr_silvio_kneel_crying.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": -90
				},
				"position": {
					"x": 55.7,
					"y": -29.4,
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
			"value": 20
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Crying Role]",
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
			"Done": ["[ID OF Crying Proxy]"]
		}
	}
}
```

The drama starts once both values are `true`. As his act is done, `OnDone` sets the first one back to `false`, so he only cries once.

Connect the duck to it, by adding this to the `OnHit` event of the `Rubber Duck`:
```json
"SetTrue": ["[ID OF Duck Is Destroyed]"]
```

And add `Crying` to the `m_aHigherPriority` lists of `Super Targetman Loop`, `Super Targetman Nervous`, `Conversation`, `Notice 47` and `Duck Check`, and later to the one of every other drama of his.

![objectives_crying.jpg](/img/customcampaigns/objectives_crying.jpg)

### A duck that explodes
47 can destroy this duck, but he can't pick it up, as it's only a prop. Let's put one next to it that he can take, and that isn't as harmless. In `Gameplay > Items`, create an entity named `Explosive Duck Key`:
```json
	"name": "Explosive Duck Key",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "356b016c-fdb3-47d3-913c-3973e6a5a8cf"
		}
	}
}
```

The `m_RepositoryId` is the one of the item. This is the `Remote Explosive Duck` of the game. And then `Explosive Duck`, which puts it on the desk:
```json
	"name": "Explosive Duck",
	"factory": "[modules:/zitemspawner.class].pc_entitytype",
	"blueprint": "[modules:/zitemspawner.class].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 70
				},
				"position": {
					"x": 56.9,
					"y": -30.15,
					"z": 1.02
				}
			}
		},
		"m_rMainItemKey": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Explosive Duck Key]",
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

![objectives_explosive_duck.jpg](/img/customcampaigns/objectives_explosive_duck.jpg)

Now 47 can leave it on the desk, wait for Super Targetman to check on his duck, and detonate it from a distance.

> Super Targetman and Super Sidekick must be allowed in the hostile area. NPCs who aren't guards ignore the zones, so there's nothing to do for that.

## More that objectives can do
| To do this | Use this |
|---|---|
| Only show an objective when another one is done | `"Activation": { "$eq": ["$[ID OF THE OTHER OBJECTIVE]", "Completed"] }` |
| Fail an objective | `"Transition": "Failure"` |
| Do something several times | `"Actions": { "$inc": "Count" }` with a `Count` in the `Context`, and a second state with a `Condition` on it |
| Give the player limited time | `"$timer": { "Condition": { "$after": 30 }, "Transition": "Failure" }` in a state |

The best examples are the contracts of the game itself. [Peacock](https://github.com/thepeacockproject/Peacock/tree/master/contractdata) has all of them as JSON files, sorted by location.

## Testing
Objectives only work when the mission is started from the menu, as that's what loads the contract. Press the save button, redeploy, relaunch, and start the mission.

* The mission menu should list all four objectives, with two of them marked as optional.
* In the mission, each objective should be checked off when you've done it.
* Once Super Targetman is dead and 47 has the kill list, the exit should open, even with the optional ones still left.

### Offline, Peacock, and the official server
Our own objectives and events don't work everywhere:

| Mode | What happens |
|---|---|
| Offline | Everything works, including our own events. |
| [Peacock](https://thepeacockproject.org/) | Everything works, once the campaign has a [plugin](peacock_plugin.md). Restart the Peacock server after deploying, as it only loads the contracts when it starts. |
| Official server | Our campaign isn't in the menu. In a mission of the game that you've changed, the new props and NPCs are there, but the objectives are the ones of the official contract. It ignores our own events. |

So test your objectives in offline mode or with Peacock.

![objectives_briefing.jpg](/img/customcampaigns/objectives_briefing.jpg)

If an objective isn't checked off, check that the name of the event is exactly the same in the scene and in the contract.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) and [mission_modtown.contract.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/content/Mission%20Contracts/mission_modtown.contract.json) in the Hitman Campaign Demo mod.

## Next Steps
There is something worth protecting in the guardhouse now, and only one way in. On the next page, we'll give 47 another one: over the fence.
