---
sidebar_position: 32
description: A phone that lures an NPC to a meeting
---

# Luring an NPC with a Phone

For this tutorial, we will put a phone in the house. When 47 uses it, he calls Super Targetman, who comes to the house for a meeting, and leaves Super Sidekick outside.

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

And one named `Phone`:
```json
	"name": "Phone",
	"factory": "[assembly:/_pro/environment/templates/props/electronics/mobile_phones_a.template?/phone_stationary_a_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/electronics/mobile_phones_a.template?/phone_stationary_a_00.entitytemplate].pc_entityblueprint",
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
					"x": -1,
					"y": 2.8,
					"z": 1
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

## Adding the prompt
Right-click on the `Phone` node and create an entity named `Phone Interaction`:
```json
	"name": "Phone Interaction",
	"factory": "[assembly:/_pro/design/gamecore/setpiecehelpers.template?/setpiecehelpers_activator_singlepress.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/gamecore/setpiecehelpers.template?/setpiecehelpers_activator_singlepress.entitytemplate].pc_entityblueprint",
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
					"y": 0,
					"z": 0.1
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "ffaf8e4f-7aba-4d78-a09b-9727a1a4c490"
		},
		"name_metricvalue": {
			"type": "ZString",
			"value": "CallSuperTargetman"
		},
		"m_rPromptTextResource": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/localization/hitman_campaign_demo/modtown.sweetmenutext?/prompt_call_super_targetman.sweetline].pc_sweetline",
				"type": "normal"
			}
		},
		"m_bRequiresHitmanFacing": {
			"type": "bool",
			"value": true
		},
		"m_bValueuseonce": {
			"type": "bool",
			"value": false
		},
		"m_bIsIllegal": {
			"type": "bool",
			"value": false
		},
		"m_fOverrideInteractionRangeValue": {
			"type": "float32",
			"value": 2
		},
		"m_bOverrideInteractionRange": {
			"type": "bool",
			"value": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Phone]",
			"postInit": true
		}
	},
	"events": {
		"Completed": {
			"SetTrue": ["[ID OF Super Targetman Was Called]"]
		}
	}
}
```

| Property | What it does |
|---|---|
| `m_rPromptTextResource` | The text of the prompt. We'll make our own. |
| `m_bValueuseonce` | Whether it only works once. |
| `m_bIsIllegal` | Whether NPCs get suspicious when they see 47 do it. |
| `m_fOverrideInteractionRangeValue` | From how far away he can use it, in meters. |
| `m_sId` | A new UUID, for each interaction. |

The `Completed` pin fires when 47 has done it. Here, it sets a value, that the drama waits for:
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

### The text
The text is a `sweetline` that doesn't exist in the game, so we have to say what's in it. In the `manifest.json` file, add the text to the `localisation` section:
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

You can choose the path yourself, as long as it's the same in both places.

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
			"Start": ["[ID OF Meeting Act 1]"]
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

When Super Targetman arrives, `Phone Meeting Started` sends an event. We'll use that later, on the [Challenges](challenges.md) page. When he's done, the proxy sets `Super Targetman Was Called` back to `false`, so that 47 can call him again.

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
Redeploy, and start the mission. Go into the house, and use the phone. Super Targetman should come in, wait for a while, and check his own phone. Super Sidekick should stay outside.

![phone_meeting.jpg](/img/customcampaigns/phone_meeting.jpg)

If he doesn't come, signal `SetTrue` of `Super Targetman Was Called` from GlacierKit. If that works, the problem is the prompt. If it doesn't, check the priorities.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
There are several ways to get to Super Targetman now. On the next page, we'll add more places to start the mission, and another way to leave.
