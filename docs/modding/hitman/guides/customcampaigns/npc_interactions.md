---
sidebar_position: 17
description: Dramas with more than one NPC
---

# NPCs Interacting With Each Other

For this tutorial, we will add a second NPC, and make a drama for the two of them: they walk up to each other, wait until both are there, talk, and go back to what they were doing. Then we'll have the second NPC react when something happens to the first.

## Adding a second NPC
Super Targetman needs someone to talk to: his sidekick.

Open the `hitman_campaign_demo.repository.json` file, click on the `New item` button, and replace the contents of the new item with:
```json
{
	"CharacterSetIndex": 0.0,
	"Description": "Super Sidekick",
	"Description_LOC": "actor_description",
	"Image": "images/campaign_demo/modtown/super_targetman.jpg",
	"Name": "Super Sidekick",
	"Outfit": "[SUPER TARGETMAN'S OUTFIT'S REPOSITORY ENTRY UUID]",
	"OutfitVariationIndex": 0.0,
	"Tile": "images/campaign_demo/modtown/super_targetman.jpg"
}
```
Press the save button. To keep this short, he wears the same outfit as Super Targetman. You can give him his own later, the same way as on the [Creating a new NPC](npc_new.md) page.

In the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > NPCs` node and create an entity named `Super Sidekick`. Replace everything after the `parent` field with:
```json
	"name": "Super Sidekick",
	"factory": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entityblueprint",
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
					"x": -8,
					"y": 4,
					"z": 0
				}
			}
		},
		"RepositoryId": {
			"type": "ZGuid",
			"value": "[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]"
		},
		"m_OutfitRepositoryID": {
			"type": "ZGuid",
			"value": "[SUPER TARGETMAN'S OUTFIT'S REPOSITORY ENTRY UUID]"
		},
		"m_nOutfitVariation": {
			"type": "int32",
			"value": 0
		},
		"m_sActorName": {
			"type": "ZString",
			"value": "Super Sidekick"
		},
		"m_nOutfitCharset": {
			"type": "int32",
			"value": 0
		},
		"m_eRequiredVoiceVariation": {
			"type": "EActorVoiceVariation",
			"value": "eAVV_CIVMALE07"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"subsets": {
		"AudioEmitters": ["fffffffffffffffe"],
		"Replicable": ["fffffffffffffffe"]
	}
}
```
Replace `[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]` with the UUID of the new repository entry, and `[SUPER TARGETMAN'S OUTFIT'S REPOSITORY ENTRY UUID]` with the UUID of Super Targetman's outfit, here and in the repository.

## Creating the conversation

### Adding the entities
Right-click on the `NPCs > Dramas` node and create an entity named `Conversation`. In it, create these entities:
* `Targetman Role`
* `Sidekick Role`
* `Conversation Proxy`
* `Targetman Act`
* `Sidekick Act`
* `Targetman Arrived`
* `Sidekick Arrived`
* `Both Arrived`
* `Targetman Line`
* `Sidekick Line`
* `Pause Before Leaving`

### The drama
Click on the `Conversation` node and replace everything after the `parent` field with:
```json
	"name": "Conversation",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Targetman Role]", "[ID OF Sidekick Role]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		},
		"m_nCooldown": {
			"type": "float32",
			"value": 60
		}
	}
}
```
This time there are two roles in `m_aRoles`. The drama needs both NPCs, so it only starts when both of them are available. After the conversation, it takes 60 seconds before they can have it again.

### The roles
Click on the `Targetman Role` node and replace everything after the `parent` field with:
```json
	"name": "Targetman Role",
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
And the `Sidekick Role` node:
```json
	"name": "Sidekick Role",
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

### The proxy
Click on the `Conversation Proxy` node and replace everything after the `parent` field with:
```json
	"name": "Conversation Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Conversation]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Targetman Act]", "[ID OF Sidekick Act]"]
		},
		"OnDone": {
			"SetFalse": ["[ID OF Targetman Arrived]", "[ID OF Sidekick Arrived]"]
		}
	}
}
```
`OnStart` starts the acts of both NPCs at the same time. We'll get to `OnDone` in a moment.

### The acts
Click on the `Targetman Act` node and replace everything after the `parent` field with:
```json
	"name": "Targetman Act",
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
					"x": -4.6,
					"y": 1,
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
			"value": "[ID OF Targetman Role]",
			"postInit": true
		},
		"m_bUseConversationHelper": {
			"type": "bool",
			"value": true
		},
		"m_rConvertionHelperTarget": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Sidekick Role]",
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
			"SetTrue": ["[ID OF Targetman Arrived]"]
		}
	}
}
```
And the `Sidekick Act` node:
```json
	"name": "Sidekick Act",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armsback.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armsback.entitytemplate].pc_entityblueprint",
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
					"x": -3.4,
					"y": 1,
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
			"value": "[ID OF Sidekick Role]",
			"postInit": true
		},
		"m_bUseConversationHelper": {
			"type": "bool",
			"value": true
		},
		"m_rConvertionHelperTarget": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Targetman Role]",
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
			"SetTrue": ["[ID OF Sidekick Arrived]"]
		}
	}
}
```
A few things are different here:
* The acts are a little over a meter apart, and turned towards each other.
* `m_fActTimeout` is `-1`, so they stay for as long as the conversation takes.
* `m_bUseConversationHelper` and `m_rConvertionHelperTarget` tell the NPC who they are talking with. (The typo is in the game, so keep it.)

### Waiting for each other
The two NPCs don't arrive at the same time, so we have to wait for the last one. Each act sets its own value to true when its NPC has arrived.

Click on the `Targetman Arrived` node and replace everything after the `parent` field with:
```json
	"name": "Targetman Arrived",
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
And the `Sidekick Arrived` node:
```json
	"name": "Sidekick Arrived",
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

The `Both Arrived` node combines them. Replace everything after the `parent` field with:
```json
	"name": "Both Arrived",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_operation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_operation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_eEvaluation": {
			"type": "ZValueBool_Operation_Signal.EEvaluationType",
			"value": "ALL"
		},
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Targetman Arrived]", "[ID OF Sidekick Arrived]"],
			"postInit": true
		}
	},
	"events": {
		"OnTrue": {
			"Start": ["[ID OF Targetman Line]"]
		}
	}
}
```
With `ALL`, it fires `OnTrue` once both of the values are true.

That's also why the proxy sets both values back to false in `OnDone`. Otherwise they would still be true the next time, and the conversation would never start.

### Taking turns
Click on the `Targetman Line` node and replace everything after the `parent` field with:
```json
	"name": "Targetman Line",
	"factory": "[modules:/zspeakentity_sounddef.class].pc_entitytype",
	"blueprint": "[modules:/zspeakentity_sounddef.class].pc_entityblueprint",
	"properties": {
		"m_eSoundDef": {
			"type": "EActorSoundDefs",
			"value": "Gen_NoWay2Kidding"
		},
		"m_rActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Targetman Role]",
			"postInit": true
		}
	},
	"events": {
		"Completed": {
			"Start": ["[ID OF Sidekick Line]"]
		}
	}
}
```
When Super Targetman is done speaking, `Completed` starts the answer. Click on the `Sidekick Line` node and replace everything after the `parent` field with:
```json
	"name": "Sidekick Line",
	"factory": "[modules:/zspeakentity_sounddef.class].pc_entitytype",
	"blueprint": "[modules:/zspeakentity_sounddef.class].pc_entityblueprint",
	"properties": {
		"m_eSoundDef": {
			"type": "EActorSoundDefs",
			"value": "Gen_Amused"
		},
		"m_rActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Sidekick Role]",
			"postInit": true
		}
	},
	"events": {
		"Completed": {
			"In": ["[ID OF Pause Before Leaving]"]
		}
	}
}
```
You can make the conversation longer by adding more lines in between, each one starting the next.

Then click on the `Pause Before Leaving` node and replace everything after the `parent` field with:
```json
	"name": "Pause Before Leaving",
	"factory": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entityblueprint",
	"properties": {
		"Delay time (ms)": {
			"type": "int32",
			"value": 3000
		}
	},
	"events": {
		"Out": {
			"Done": ["[ID OF Conversation Proxy]"]
		}
	}
}
```
They stand there for 3 more seconds, and then the drama is done.

### Making room for it
Super Targetman still has his loop, so tell the loop that the conversation goes first. Click on the `Super Targetman Loop` node, and add the conversation to `m_aHigherPriority`:
```json
"m_aHigherPriority": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Super Targetman Nervous]", "[ID OF Conversation]"],
	"postInit": true
}
```
Super Sidekick doesn't have a loop yet. Until he does, he just stands around when they aren't talking. Give him one the same way as on the [Creating Dramas](dramas.md) page, and add `Conversation` to its `m_aHigherPriority` as well.

Press the save button, redeploy, relaunch, and start the mission. The two should meet, exchange a few words, and then Super Targetman should go back to his loop.

## Using a real conversation from the game
The game has complete conversations, with every line and gesture in it, and each one is an entity of its own. In GlacierKit, search for `.sweetdialog` in the `Game content` tab with the dropdown set to `Templates`, or look for one in the scenario of a mission.

Such an entity has a property for each character. This is one from New York, between two people named `FABIANMANN` and `MATEOPEREZ`:
```json
	"name": "dr33084_perezmannsync1",
	"factory": "[assembly:/localization/hitman6/conversations/greedy/33000_raccoon/33000_story/dr33084_perezmannsync1.sweetdialog].pc_entitytype",
	"blueprint": "[assembly:/localization/hitman6/conversations/greedy/33000_raccoon/33000_story/dr33084_perezmannsync1.sweetdialog].pc_entityblueprint",
	"properties": {
		"FABIANMANN": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Targetman Role]",
			"postInit": true
		},
		"MATEOPEREZ": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Sidekick Role]",
			"postInit": true
		}
	},
	"events": {
		"OnDone": {
			"Done": ["[ID OF Conversation Proxy]"]
		}
	}
}
```
To use it, point each character to one of the roles, and signal its `Start` from `Both Arrived` instead of the first line. Its `OnDone` ends the drama, so you don't need the lines and the pause.

## Letting any NPC play a role
So far, each role was for one specific NPC. A role can also take whoever is at the right place. For that, point `m_rActorProvider` to a `zactorproviderapproach` entity instead of to an NPC:
```json
	"name": "Whoever Is Texting",
	"factory": "[modules:/zactorproviderapproach.class].pc_entitytype",
	"blueprint": "[modules:/zactorproviderapproach.class].pc_entityblueprint",
	"properties": {
		"m_fMaxApproachDistance": {
			"type": "float32",
			"value": 2
		},
		"m_aWaypoints": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Loop Act 1]"],
			"postInit": true
		}
	}
}
```
`m_aWaypoints` is a list of acts from other dramas, and the role goes to an NPC who is at one of them. In this example, the conversation can only start while Super Targetman is at the first act of his loop. The game does this a lot, to make a conversation start at a natural moment, or to let any of the guards at a post answer.

## Reacting to another NPC
On the [last page](npc_pins.md), we made `Super Targetman Is Dead`. Let's have Super Sidekick be shocked when that becomes true.

This is a drama that plays once, like `Super Targetman Nervous`. Right-click on the `Dramas` node and create an entity named `Sidekick Shocked`, and in it, create `Shocked Role`, `Shocked Proxy`, `Shocked Conditions`, and `Shocked Act`.

`Sidekick Shocked`:
```json
	"name": "Sidekick Shocked",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Shocked Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Shocked Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": true
		}
	}
}
```
`Shocked Role`:
```json
	"name": "Shocked Role",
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
`Shocked Proxy`:
```json
	"name": "Shocked Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Sidekick Shocked]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Shocked Act]"]
		}
	}
}
```
`Shocked Conditions`:
```json
	"name": "Shocked Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Super Targetman Is Dead]"],
			"postInit": true
		}
	}
}
```
`Shocked Act`:
```json
	"name": "Shocked Act",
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
					"x": 0,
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
			"value": 15
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Shocked Role]",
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
			"Done": ["[ID OF Shocked Proxy]"]
		}
	}
}
```
With `MT_IGNORE_POSITION` and `RA_NONE`, he does this wherever he happens to be.

Also add `Sidekick Shocked` to the `m_aHigherPriority` of the `Conversation` node.

> Dramas are for when things are calm. If Super Sidekick sees the body, or sees 47 do it, the game's AI takes over and he panics like any other NPC, whatever drama he's in. This drama is for when he doesn't see it.

## Next Steps
Until now, the NPCs do everything by themselves. On the next page, we'll have the mission react to where 47 goes, using trigger volumes.
