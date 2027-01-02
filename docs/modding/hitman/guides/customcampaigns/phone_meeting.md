---
sidebar_position: 35
description: A phone that lures an NPC to a meeting
---

# Luring an NPC with a Phone

For this tutorial, we will put a phone in the house. When 47 picks it up, he calls Super Targetman, who takes out his own phone. The two exchange a code word, and Super Targetman comes to the house for a meeting, and leaves Super Sidekick outside.

It's a good example of how to make your own interaction: a prompt that starts a drama.

## Adding the phone
The phone needs a table. In the `100_Building` node, create an entity named `Phone Table`:
```json
	"name": "Phone Table",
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
					"x": -1,
					"y": 2.9,
					"z": 0
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 100_Building]",
			"postInit": true
		}
	}
}
```

The game has a template for a phone that 47 can hold to his ear, but its prompt and its id are fixed. So download [telephone_call.entity.json](/files/customcampaigns/telephone_call.entity.json), which is a copy of it with our own prompt, and save it as `modland/Setpieces/telephone_call.entity.json`.

Then create an entity named `Telephone` in the `100_Building` node:
```json
	"name": "Telephone",
	"factory": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/telephone_call.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/telephone_call.entitytemplate].pc_entityblueprint",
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
					"y": 2.8,
					"z": 0
				}
			}
		},
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 100_Building]",
			"postInit": true
		}
	},
	"events": {
		"Started": {
			"SetTrue": ["[ID OF Super Targetman Was Called]"],
			"In": ["[ID OF Nobody Answers]"]
		}
	},
	"subsets": {
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```

Its position is the one of the whole set piece: the phone is on the table, and 47 stands in front of it. So if the phone is in the wrong place, move this entity, and not the phone in it.

| Pin | What it does |
|---|---|
| `Started` | Fires when 47 has picked up the phone. |
| `ConversationDone` | Makes him put it down again. |

As long as nobody signals `ConversationDone`, 47 stands there with the phone at his ear. Keep that in mind: every way that the call can go has to end with it.

In the `Gameplay > Setpieces` node, create a value that the drama waits for, `Super Targetman Was Called`:
```json
	"name": "Super Targetman Was Called",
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

And next to the `Telephone`, a timer named `Nobody Answers`:
```json
	"name": "Nobody Answers",
	"factory": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entityblueprint",
	"properties": {
		"Delay time (ms)": {
			"type": "int32",
			"value": 20000
		}
	},
	"events": {
		"Out": {
			"ConversationDone": ["[ID OF Telephone]"],
			"SetFalse": ["[ID OF Super Targetman Was Called]"],
			"Done": ["[ID OF Phone Meeting Proxy]", "[ID OF Sidekick Waits Proxy]"]
		}
	}
}
```

If Super Targetman can't come to the phone, because he's dead, for instance, it ends the call after 20 seconds, and the meeting with it. We'll add the `Phone Meeting Proxy` and the `Sidekick Waits Proxy` below.

### The text
The text of the prompt is a `sweetline` that doesn't exist in the game, so we have to say what's in it. In the `manifest.json` file, add the text to the `localisation` section:
```json
"UI_PROMPT_CALL_SUPER_TARGETMAN": {
	"english": "Call Super Targetman"
}
```

And next to `localisation`, add `localisedLines`, which connects the path to that text:
```json
"localisedLines": {
	"[assembly:/localization/hitman_campaign_demo/modtown.sweetmenutext?/prompt_call_super_targetman.sweetline].pc_sweetline": "UI_PROMPT_CALL_SUPER_TARGETMAN"
}
```

To use another path, change it in `telephone_call.entity.json`, too. It's the `m_rPromptTextResourceenter` of the `HeroAccessoryItemAction` entity.

![phone_prompt.jpg](/img/customcampaigns/phone_prompt.jpg)

## Adding the meeting
In the `NPCs > Dramas` node, create an entity named `Phone Meeting`, and in that, create the others.

`Phone Meeting`:
```json
	"name": "Phone Meeting",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Phone Meeting Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Phone Meeting Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		}
	}
}
```
`Phone Meeting Role`:
```json
	"name": "Phone Meeting Role",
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
`Phone Meeting Proxy`:
```json
	"name": "Phone Meeting Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Phone Meeting]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Answer Act]"]
		},
		"OnDone": {
			"SetFalse": ["[ID OF Super Targetman Was Called]"],
			"Done": ["[ID OF Sidekick Waits Proxy]"]
		}
	}
}
```
`Phone Meeting Conditions`:
```json
	"name": "Phone Meeting Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Super Targetman Was Called]"],
			"postInit": true
		}
	}
}
```

When the drama starts, the proxy makes Super Targetman answer his phone.

When he's done, it sets `Super Targetman Was Called` back to `false`, so that 47 can call him again.

### The call
In the first act, he stops where he is, and takes out his phone. With `MT_IGNORE_POSITION` and `RA_NONE`, he does that right where he is, whatever the position of the act says:
`Answer Act`:
```json
	"name": "Answer Act",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_phone_armsside.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_phone_armsside.entitytemplate].pc_entityblueprint",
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
					"y": 0,
					"z": 0
				}
			}
		},
		"m_MovementType": {
			"type": "ZActBehaviorEntity.EMovementType",
			"value": "MT_IGNORE_POSITION"
		},
		"m_AlignRotation": {
			"type": "ZActBehaviorEntity.ERotationAlignment",
			"value": "RA_NONE"
		},
		"m_fActTimeout": {
			"type": "float32",
			"value": -1
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Phone Meeting Role]",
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

He may have to walk down some stairs or put something away before he can do that, so a fixed delay isn't enough: 47 would talk to nobody. The act has a pin that tells us when he's really on the phone, `IsTalking`. So we wait for that one:

`Targetman Is on the Phone`:
```json
	"name": "Targetman Is on the Phone",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_operation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_operation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				{
					"ref": "[ID OF Answer Act]",
					"externalScene": null,
					"exposedEntity": "IsTalking"
				}
			],
			"postInit": true
		}
	},
	"events": {
		"OnTrue": {
			"In": ["[ID OF Pick Up Delay]"],
			"Abort": ["[ID OF Nobody Answers]"]
		}
	}
}
```

It starts a short timer for the first line, and stops `Nobody Answers`.

Then they talk. A **one-liner** plays a single line of a conversation from the game. There is one kind for 47, and one for other NPCs:

`Pick Up Delay`:
```json
	"name": "Pick Up Delay",
	"factory": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entityblueprint",
	"properties": {
		"Delay time (ms)": {
			"type": "int32",
			"value": 800
		}
	},
	"events": {
		"Out": {
			"Start": ["[ID OF 47 Password]"]
		}
	}
}
```
`47 Password`:
```json
	"name": "47 Password",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/herooneliner.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/herooneliner.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rCharacter": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Agent47_Default]",
			"postInit": true
		},
		"m_pAudioEvent": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/localization/hitman6/conversations/marrakech/6000_coup/6000_story/dr6186_47landlineolander.sweetdialog?/dr6186_47landlineolander_47_002.sweetdialogitem].pc_dialogevent",
				"type": "normal"
			}
		}
	},
	"events": {
		"Completed": {
			"Start": ["[ID OF Targetman Answer]"],
			"In": ["[ID OF Answer Time]"]
		},
		"Aborted": {
			"Start": ["[ID OF Targetman Answer]"],
			"In": ["[ID OF Answer Time]"]
		}
	}
}
```
`Answer Time`:
```json
	"name": "Answer Time",
	"factory": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entityblueprint",
	"properties": {
		"Delay time (ms)": {
			"type": "int32",
			"value": 2500
		}
	},
	"events": {
		"Out": {
			"ConversationDone": ["[ID OF Telephone]"],
			"Start": ["[ID OF Meeting Act 1]"]
		}
	}
}
```
`Targetman Answer`:
```json
	"name": "Targetman Answer",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/actoroneliner.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/actoroneliner.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman]",
			"postInit": true
		},
		"m_bEnableDistanceCulling": {
			"type": "bool",
			"value": false
		},
		"m_pAudioEvent": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/localization/hitman6/conversations/golden/gecko/40000_story/dr40470_oppstyvsntmeetphone.sweetdialog?/dr40470_oppstyvsntmeetphone_gecko_marcusstuyvesant_m_004.sweetdialogitem].pc_dialogevent",
				"type": "normal"
			}
		}
	}
}
```

| Entity | What happens |
|---|---|
| `Targetman Is on the Phone` | Waits until Super Targetman has answered his phone. |
| `Pick Up Delay` | Gives him a moment to hold it to his ear. |
| `47 Password` | 47 says the code word. |
| `Targetman Answer` | Super Targetman answers. |
| `Answer Time` | Starts together with the answer, and is as long as that line. After that, 47 puts down the phone, and Super Targetman sets off. |

Both `Completed` and `Aborted` are connected. If a line is interrupted, it still goes on, and 47 doesn't get stuck.

> The `Completed` pin of the answer fires too early, as Super Targetman is far away. 47 would hang up in the middle of it. That's why there is a timer for it. If you use another line, change its `Delay time (ms)` to the length of that one.

To find other lines, search for `dialogevent` in the `Game content` tab of GlacierKit. The name of a line ends with the character who says it, such as `47` or `marcusstuyvesant`. An NPC can say the lines of any character, so choose a voice that fits. `m_bEnableDistanceCulling` is `false`, as 47 is usually too far away to hear him otherwise.

### The meeting
`Meeting Act 1`:
```json
	"name": "Meeting Act 1",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armscrossed.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armscrossed.entitytemplate].pc_entityblueprint",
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
					"y": 0,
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
			"value": "[ID OF Phone Meeting Role]",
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
			"Send": ["[ID OF Phone Meeting Started]"]
		},
		"OnActTimeout": {
			"Start": ["[ID OF Meeting Act 2]"]
		}
	}
}
```
`Meeting Act 2`:
```json
	"name": "Meeting Act 2",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_phone_text.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_phone_text.entitytemplate].pc_entityblueprint",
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
					"x": 14,
					"y": 1.8,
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
			"value": 25
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Phone Meeting Role]",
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
			"Done": ["[ID OF Phone Meeting Proxy]"]
		}
	}
}
```
`Phone Meeting Started`:
```json
	"name": "Phone Meeting Started",
	"factory": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entityblueprint",
	"properties": {
		"Name": {
			"type": "ZString",
			"value": "PhoneMeetingStarted"
		}
	}
}
```

When Super Targetman arrives, `Phone Meeting Started` sends an event. We'll use that later, on the [Challenges](challenges.md) page.

## Leaving Super Sidekick outside
Super Sidekick usually follows him everywhere. So while the meeting goes on, they get a drama of their own: they wait in front of the house.

`Sidekick Waits`:
```json
	"name": "Sidekick Waits",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Sidekick Waits Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Phone Meeting Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		},
		"m_aHigherPriority": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Sidekick Search]"],
			"postInit": true
		}
	}
}
```
`Sidekick Waits Role`:
```json
	"name": "Sidekick Waits Role",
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
`Sidekick Waits Proxy`:
```json
	"name": "Sidekick Waits Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Sidekick Waits]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Waiting Act]"]
		}
	}
}
```
`Waiting Act`:
```json
	"name": "Waiting Act",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armscrossed.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armscrossed.entitytemplate].pc_entityblueprint",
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
					"x": 8.4,
					"y": -3,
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
			"value": "[ID OF Sidekick Waits Role]",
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

The act never ends by itself, as its `m_fActTimeout` is `-1`. The `Phone Meeting Proxy` ends it, when the meeting is over.

## Priorities
Both of them have to drop what they're doing. Add the new dramas to the `m_aHigherPriority` lists of the old ones:

| Drama | Add |
|---|---|
| `Super Targetman Loop` | `Phone Meeting` |
| `Super Targetman Nervous` | `Phone Meeting` |
| `Conversation` | `Phone Meeting`, `Sidekick Waits` |
| `Notice 47` | `Phone Meeting` |
| `Follow Targetman` | `Sidekick Waits` |

## Testing
Redeploy, and start the mission. Go into the house, and use the phone. 47 should pick it up, and say his line as soon as Super Targetman has taken out his phone. Super Targetman should answer, and 47 should put down the phone after that. Then he should come in, wait for a while, and check his own phone. Super Sidekick should stay outside.

![phone_meeting.jpg](/img/customcampaigns/phone_meeting.jpg)

If he doesn't come, signal `SetTrue` of `Super Targetman Was Called` from GlacierKit. If that works, the problem is the phone. If it doesn't, check the priorities.

If 47 doesn't say anything, and hangs up after 20 seconds, check `Targetman Is on the Phone`. If he never puts the phone down, check the events of `Answer Time` and `Nobody Answers`.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Super Targetman always stands in the same place during the meeting. On the next page, we'll hang something heavy above it.
