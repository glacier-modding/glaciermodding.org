---
sidebar_position: 18
description: Dramas with more than one NPC
---

# NPCs Interacting With Each Other

For this tutorial, we will add a second NPC who follows the first one around. Then we'll make a drama for the two of them: they walk up to each other, wait until both are there, talk, and go back to what they were doing. And when the first NPC goes missing, the second one will go and look for him.

## Adding a second NPC
Super Targetman needs someone to talk to: his sidekick.

### With the Campaign Editor
1. Go to `Characters`, and add a `New character` named `Super Sidekick`.
2. Change the description to `Super Sidekick works for Super Targetman, and meets with him in Modtown. The sidekick's outfit makes a good disguise.`
3. Give him an image. The briefing shows it later on.
4. Click `Save`.

His `Repository` and `Outfit` UUIDs are next to him. You'll need them for the NPC [in the scene](#in-the-scene).

:::info Under the hood
This is what the editor has added to the files. To do it by hand instead, follow these steps.
:::

### In the repository
Open the `hitman_campaign_demo.repository.json` file, click on the `New item` button, and replace the contents of the new item with:
```json
{
	"CharacterSetIndex": 0.0,
	"Description": "Super Sidekick",
	"Description_LOC": "NPC_SUPER_SIDEKICK_DESC",
	"Image": "images/campaign_demo/modtown/super_sidekick.jpg",
	"Name": "Super Sidekick",
	"Outfit": "[SUPER SIDEKICK'S OUTFIT'S REPOSITORY ENTRY UUID]",
	"OutfitVariationIndex": 0.0,
	"Tile": "images/campaign_demo/modtown/super_sidekick.jpg"
}
```
His intel goes under the `data > localisation` section of the `manifest.json` file:
```json
"NPC_SUPER_SIDEKICK_DESC": {
	"english": "Super Sidekick works for Super Targetman, and meets with him in Modtown. The sidekick's outfit makes a good disguise."
}
```

In the repository file, add another new item, for his outfit:
```json
{
	"CommonName": "Outfit Super Sidekick",
	"Description": "Outfit Super Sidekick",
	"Name": "Outfit Super Sidekick",
	"Category": "",
	"HeroDisguiseAvailable": false,
	"Image": "",
	"ImageTransparent": "",
	"IsHitmanSuit": false,
	"TokenID": ""
}
```
Press the save button.

The briefing shows the picture from his repository entry, so he needs one as well. Make a picture of him of 693 x 517 pixels, like we did for Super Targetman, and save it as `blobs/images/campaign_demo/modtown/super_sidekick.jpg`.

### In the scene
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
					"x": 12,
					"y": -9,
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
			"value": "[SUPER SIDEKICK'S OUTFIT'S REPOSITORY ENTRY UUID]"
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
Replace `[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]` with the UUID of his repository entry, and `[SUPER SIDEKICK'S OUTFIT'S REPOSITORY ENTRY UUID]` with the UUID of his outfit's entry, here and in the repository.

## Giving him his own look
On the [Creating a new NPC](npc_new.md) page, we made an outfit out of one from the game. We can make another one much faster by copying our own.

### The outfit
In the `Outfits` folder of the Modtown mission, make a copy of the `outfit_super_targetman_v0.entity.json` file and name it `outfit_super_sidekick_v0.entity.json`. Open it in GlacierKit, and on the `Metadata` tab, set the `Factory` to:  
`[assembly:/_pro/characters/templates/hitman_campaign_demo/outfit_super_sidekick_actor_v0.entitytemplate].pc_entitytemplate`  
and set the `Blueprint` to:  
`[assembly:/_pro/characters/templates/hitman_campaign_demo/outfit_super_sidekick_actor_v0.entitytemplate].pc_entityblueprint`

On the `Tree` tab, change these entities:

| Entity | Change |
|---|---|
| `Head_SuperTargetman` | For a different face, set the `factory` to `00AD21AA7BD72907` and the `blueprint` to `0003712173B9C97B`, and remove its `properties`. This is `head_caucasian_50s_03_beard`. |
| `Jacket_Suit_Open` | Set `Diffuse_Color_01_Value` to `#5c1220` for a dark red jacket, and `Diffuse_Color_01_Value_1`, which is for the buttons, to `#1c1c1c`. |
| `Pants_Dress_Loose_HlfBrk_v2` | Set `ConstantColorRGB_02_Value` and `ConstantColorRGB_05_Value` to `#5c1220`. |
| `Tie_Wide` | Set `ConstantColorRGB_02_Value` and `ConstantColorRGB_05_Value` to `#1c1c1c`. |
| `Shoes_Derby_Wing_RoundTip` | Set `Diffuse_Color_01_Value` to `#2b1a12`. |

You can find other heads by searching for `head_` on the `Game content` tab, as we did before.

### The hat
A hat isn't part of the head. It is attached to a bone, so it moves along with it. This outfit already has a `Head_Attacher` for that. Right-click on it and create an entity named `Hat_Bowler`:
```json
	"name": "Hat_Bowler",
	"factory": "00921E778157C7A6",
	"blueprint": "00B41CA9EBCA9B1B",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": -107.2,
					"y": -89.62,
					"z": -85.28
				},
				"position": {
					"x": 0.0754,
					"y": 0.0184,
					"z": 0.0024
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Head_Attacher]",
			"postInit": true
		}
	}
}
```
The position is relative to the bone, which is why the numbers look so odd. The easiest way to get them is to look at an outfit from the game that wears something similar. To move the hat a little, change the `position`: for the head bone, `x` is up, and `y` is forward.

If an outfit doesn't have an attacher for a bone yet, create one with the `[modules:/zcompositeentity.class]` and `[modules:/zboneattachaspect.class]` aspect, like `Head_Attacher`, and set its `m_BoneName`.

### The character set and the outfits brick
Make a copy of the `charset_super_targetman.entity.json` file as well, and name it `charset_super_sidekick.entity.json`. On the `Metadata` tab, set the `Factory` to:  
`[assembly:/_pro/characters/templates/hitman_campaign_demo/charset_super_sidekick.entitytemplate].pc_entitytemplate`  
and set the `Blueprint` to:  
`[assembly:/_pro/characters/templates/hitman_campaign_demo/charset_super_sidekick.entitytemplate].pc_entityblueprint`

On the `Tree` tab, change the `m_Outfit` of each `ZOutfitVariation` entity to:  
`[assembly:/_pro/characters/templates/hitman_campaign_demo/outfit_super_sidekick_actor_v0.entitytemplate].pc_entitytemplate`

Then open the `outfits_modtown.entity.json` file. Create an entity named `Super Sidekick`, and one in it named `CHARSET_SuperSidekick`, with the same contents as the ones of Super Targetman. Only change these:
* In `Super Sidekick`, set the `m_sId` to the UUID of his outfit's repository entry, set `m_sCommonName` and `m_sTitle` to `Super Sidekick`, and set `m_aCharSets` to the id of the `CHARSET_SuperSidekick` entity.
* In `CHARSET_SuperSidekick`, set the `factory` and the `blueprint` to the ones of the new character set.

![npc_interactions_sidekick.jpg](/img/customcampaigns/npc_interactions_sidekick.jpg)

## Following another NPC
What does a sidekick do all day? He follows Super Targetman. The game has a special kind of drama for that, which it uses for bodyguards.

Right-click on the `NPCs > Dramas` node and create an entity named `Follow Targetman`. Replace everything after the `parent` field with:
```json
	"name": "Follow Targetman",
	"factory": "[assembly:/_pro/design/gamecore/escorthelpers.template?/drama2escortsituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/gamecore/escorthelpers.template?/drama2escortsituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rEscortTarget": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman]",
			"postInit": true
		},
		"m_aActors": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Super Sidekick]"],
			"postInit": true
		},
		"m_aTargetOffsets": {
			"type": "TArray<SVector3>",
			"value": [
				{
					"x": -1,
					"y": 1.5,
					"z": 0
				}
			]
		},
		"m_fSpeedUpDistance": {
			"type": "float32",
			"value": 6
		},
		"m_bTargetSlowsDownWhenOutOfRange": {
			"type": "bool",
			"value": false
		}
	}
}
```
That's all there is to it. This one doesn't need roles, a proxy or acts, and it points to the NPCs directly. He walks when Super Targetman walks, stops when he stops, and catches up when he falls behind.

![npc_interactions_follow.jpg](/img/customcampaigns/npc_interactions_follow.jpg)

| Property | What it does |
|---|---|
| `m_rEscortTarget` | The NPC to follow. |
| `m_aActors` | The NPCs who follow. There can be more than one. |
| `m_aTargetOffsets` | Where each of them stays, seen from the one they follow. |
| `m_fSpeedUpDistance` | They walk faster when they are further away than this. |
| `m_bTargetSlowsDownWhenOutOfRange` | With `true`, the one they follow waits for them. |
| `m_ConditionList` | They only follow while these conditions are true. |
| `m_aIntermediateScreenplays` | Things for them to do nearby while the other one stands still. |

To let them follow only for a part of the mission, signal `LeaveTarget` to make them stop, and `PickupOnTarget` to make them start again.

> Use this for an NPC who follows an NPC. For following 47, the game has a `drama2heroescortsituation` template.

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
					"z": 90
				},
				"position": {
					"x": 29.2,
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
					"z": -90
				},
				"position": {
					"x": 28,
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
* The acts are a little over a meter apart, and turned towards each other. Super Targetman's act is the furthest one, so that Super Sidekick, who comes after him, doesn't have to walk around him.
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
Super Sidekick has to stop following for a moment, too, so do the same for the `Follow Targetman` node:
```json
"m_aHigherPriority": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Conversation]"],
	"postInit": true
}
```

Press the save button, redeploy, relaunch, and start the mission. The two should talk to each other, and then Super Targetman should go back to his loop, with Super Sidekick behind him.

![npc_interactions_conversation.jpg](/img/customcampaigns/npc_interactions_conversation.jpg)

> When a drama interrupts another one, the other one goes on with the act that it was at. So after the conversation, Super Targetman goes back to the act where he was, and does it again. That's fine for now, but it matters when a drama always interrupts the same act. The section about [any NPC playing a role](#letting-any-npc-play-a-role) has an example.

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
	"name": "Whoever Is At Act 3",
	"factory": "[modules:/zactorproviderapproach.class].pc_entitytype",
	"blueprint": "[modules:/zactorproviderapproach.class].pc_entityblueprint",
	"properties": {
		"m_fMaxApproachDistance": {
			"type": "float32",
			"value": 2
		},
		"m_aWaypoints": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Loop Act 3]"],
			"postInit": true
		}
	}
}
```
`m_aWaypoints` is a list of acts from other dramas, and the role goes to an NPC who is at one of them. In this example, the conversation can only start while Super Targetman is at the last act of his loop, so it never cuts the loop short. The game does this a lot, to make a conversation start at a natural moment, or to let any of the guards at a post answer.

There is a catch, though. When the conversation starts, it interrupts Act 3, and the game still counts Super Targetman as standing there, no matter where he goes. So as soon as the cooldown is over, the conversation could start again, from anywhere, and he would never get back to the first two acts of his loop. To prevent that, only allow the conversation once he has really walked to Act 3.

In the `Conversation` node, create an entity named `Conversation Ready`:
```json
	"name": "Conversation Ready",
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
And one named `Conversation Conditions`:
```json
	"name": "Conversation Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Conversation Ready]"],
			"postInit": true
		}
	}
}
```
Then:
1. Add this to the `properties` of the `Conversation` node:
```json
"m_aStartConditions": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Conversation Conditions]"],
	"postInit": true
}
```
2. Add this to the `events` of the `Loop Act 3` node:
```json
"OnReached": {
	"SetTrue": ["[ID OF Conversation Ready]"]
}
```
3. In the `Conversation Proxy` node, add `[ID OF Conversation Ready]` to the `SetFalse` list of its `OnDone` event, so that it has to become true again for the next conversation.
4. In the same `OnDone` event, start the first act of the loop:
```json
"Start": ["[ID OF Loop Act 1]"]
```

The last one is important. An interrupted drama goes on with the act that it was at, which is always Act 3 here. Without it, he would return to Act 3, have the same conversation again, and never see the rest of his loop.

## Searching for a missing NPC
What if Super Targetman suddenly isn't there anymore? Super Sidekick should notice, and go to all the places where Super Targetman usually is, to look for him.

On the [last page](npc_pins.md), we made `Super Targetman Is Down`, which becomes true when he is dead or knocked out. Nobody knows about that yet, though. Super Sidekick only starts to wonder after a while, so we'll wait for 15 seconds before he counts as missing.

In the `NPCs > Super Targetman` node, create an entity named `Missing Delay`:
```json
	"name": "Missing Delay",
	"factory": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entityblueprint",
	"properties": {
		"Delay time (ms)": {
			"type": "int32",
			"value": 15000
		}
	},
	"events": {
		"Out": {
			"SetTrue": ["[ID OF Super Targetman Is Missing]"]
		}
	}
}
```
And one named `Super Targetman Is Missing`:
```json
	"name": "Super Targetman Is Missing",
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
Then start the timer from the `Super Targetman Is Down` node, by adding this after its `properties`:
```json
"events": {
	"OnTrue": {
		"In": ["[ID OF Missing Delay]"]
	}
}
```

### The search
The search is a looping drama, like the one of Super Targetman, with a condition. Right-click on the `Dramas` node and create an entity named `Sidekick Search`. In it, create these entities:
* `Search Role`
* `Search Proxy`
* `Search Conditions`
* `Search Look Around`
* `Search Act 1`
* `Search Act 2`
* `Search Act 3`

`Sidekick Search`:
```json
	"name": "Sidekick Search",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Search Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Search Conditions]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		}
	}
}
```
`Search Role`:
```json
	"name": "Search Role",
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
`Search Proxy`:
```json
	"name": "Search Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Sidekick Search]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Search Look Around]"]
		}
	}
}
```
`Search Conditions`:
```json
	"name": "Search Conditions",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/enableconditions.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Super Targetman Is Missing]"],
			"postInit": true
		}
	}
}
```

### The acts
First, he looks around right where he is:
```json
	"name": "Search Look Around",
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
			"value": 6
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Search Role]",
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
			"Start": ["[ID OF Search Act 1]"]
		}
	}
}
```
With `MT_IGNORE_POSITION` and `RA_NONE`, he does this wherever he happens to be.

Then he goes to the places from Super Targetman's loop. `Search Act 1`:
```json
	"name": "Search Act 1",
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
			"value": "[ID OF Search Role]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Loop Act 1]",
			"postInit": true
		}
	},
	"events": {
		"OnActTimeout": {
			"Start": ["[ID OF Search Act 2]"]
		}
	}
}
```
`Search Act 2`:
```json
	"name": "Search Act 2",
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
			"value": "[ID OF Search Role]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Loop Act 2]",
			"postInit": true
		}
	},
	"events": {
		"OnActTimeout": {
			"Start": ["[ID OF Search Act 3]"]
		}
	}
}
```
`Search Act 3`:
```json
	"name": "Search Act 3",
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
			"value": "[ID OF Search Role]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Loop Act 3]",
			"postInit": true
		}
	},
	"events": {
		"OnActTimeout": {
			"Start": ["[ID OF Search Act 1]"]
		}
	}
}
```
Look at `m_eidParent`. Instead of to the scene, it points to an act of the loop, and the position is `0`. So each act of the search is exactly where that act of the loop is, and when you move the loop, the search moves along with it. The last act starts the first one again, so he keeps looking.

### Making room for it
Searching goes before everything else that he does. Add `Sidekick Search` to the `m_aHigherPriority` of the `Follow Targetman` node:
```json
"m_aHigherPriority": {
	"type": "TArray<SEntityTemplateReference>",
	"value": [
		"[ID OF Conversation]",
		"[ID OF Sidekick Search]"
	],
	"postInit": true
}
```

Press the save button, redeploy, relaunch, and start the mission. Get Super Sidekick away from Super Targetman, for instance with a coin, take out Super Targetman, and hide the body. After a while, Super Sidekick should start to search.

![npc_interactions_search.jpg](/img/customcampaigns/npc_interactions_search.jpg)

> Dramas are for when things are calm. If Super Sidekick sees the body, or sees 47 do it, the game's AI takes over and he panics like any other NPC, whatever drama he's in. That's also how the search ends when he finds the body.

> An escort drama can also search by itself: set `m_bStartSearchOnTargetDead` to `true`, and `m_fStartSearchOnTargetDeadDelay` to the number of seconds. That is quicker to set up, but the game then decides where they look. With our own drama, we decide that.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Until now, the NPCs do everything by themselves. On the next page, we'll have the mission react to where 47 goes, using trigger volumes.
