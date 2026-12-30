---
sidebar_position: 16
description: Adding bystanders who walk around the mission
---

# Adding Civilians

Modtown looks empty with only Super Targetman in it. For this tutorial, we will add three civilians who walk through the town, wearing outfits from the game.

This uses the looping drama from the [Creating Dramas](dramas.md) page. Only this time, we don't make an outfit of our own first.

## Using outfits from the game
Every outfit that an NPC wears has to be in an outfits brick of the mission, also when it's one from the game. We already have the `outfits_modtown.entity.json` file for that, so we only have to copy the outfits into it.

In GlacierKit, on the `Game content` tab, search for `outfits_gecko.brick`, click on it, and click on the `Open in Editor` button. It has the outfits of the Dubai mission. In the `Tree` view, search for `Golden_Civilian_Guest`. Right-click on `Golden_Civilian_Guest_M_PRO176600` and click `Clipboard > Copy`. Switch back to the `outfits_modtown.entity.json` file, right-click on the `Scene` node, and click `Clipboard > Paste`. Everything inside of the outfit comes along.

Then do the same with `Golden_Civilian_Guest_F_PRO176593`, and press the save button.

These are the ids of the two outfits. They are in the `m_sId` of the entities that we copied:

| Outfit | Id |
|---|---|
| `Golden_Civilian_Guest_M` | `cfc20192-0c87-4490-936f-7ae7ef038c55` |
| `Golden_Civilian_Guest_F` | `21602fd5-eb26-49e6-88f9-7df0b379de04` |

This works for all the outfits of the game. Each mission has its own outfits brick, with a name like `outfits_[mission].brick`.

## Adding the first civilian
Open the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > NPCs` node, and create an entity named `Civilian 01`. Replace everything after the `parent` field with:
```json
	"name": "Civilian 01",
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
					"x": 2,
					"y": 14,
					"z": 0
				}
			}
		},
		"RepositoryId": {
			"type": "ZGuid",
			"value": "05b6454c-d2f6-44b8-a510-456e9ff6b915"
		},
		"m_OutfitRepositoryID": {
			"type": "ZGuid",
			"value": "cfc20192-0c87-4490-936f-7ae7ef038c55"
		},
		"m_nOutfitVariation": {
			"type": "int32",
			"value": 3
		},
		"m_sActorName": {
			"type": "ZString",
			"value": "Elton Hambledon"
		},
		"m_nOutfitCharset": {
			"type": "int32",
			"value": 0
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
		],
		"Replicable": [
			"fffffffffffffffe"
		]
	}
}
```
There are a few differences with Super Targetman:

| Property | What it does |
|---|---|
| `RepositoryId` | An NPC from the repository of the game, so we don't need a new entry. This one is Elton Hambledon, one of the guests in Dubai. |
| `m_OutfitRepositoryID` | The id of the outfit that we copied. |
| `m_nOutfitVariation` | Which variation of the outfit. The game's civilians have several, with a different face and different clothes, so that they don't all look the same. |

To find more of them, open the repository (`00204D1AFD76AB13.REPO`) and search for the id of the outfit. The NPCs who wear it have it in their `Outfit` field.

> Give every NPC a different `RepositoryId`. The game uses it to tell them apart.

## Giving him a path
A path is a drama with an act at each stop. Right-click on the `NPCs > Dramas` node and create an entity named `Civilian 01 Path`. In it, create these entities:
* `Civilian 01 Role`
* `Civilian 01 Proxy`
* `Civilian 01 Act 1`
* `Civilian 01 Act 2`

`Civilian 01 Path`:
```json
	"name": "Civilian 01 Path",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Civilian 01 Role]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		}
	}
}
```
`Civilian 01 Role`:
```json
	"name": "Civilian 01 Role",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActorProvider": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Civilian 01]",
			"postInit": true
		}
	}
}
```
`Civilian 01 Proxy`:
```json
	"name": "Civilian 01 Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Civilian 01 Path]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Civilian 01 Act 1]"]
		}
	}
}
```
`Civilian 01 Act 1`, where he texts:
```json
	"name": "Civilian 01 Act 1",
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
					"x": 2,
					"y": 14,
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
			"value": 15
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Civilian 01 Role]",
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
			"Start": ["[ID OF Civilian 01 Act 2]"]
		}
	}
}
```
`Civilian 01 Act 2`, where he looks up at the walls, and goes back to the first act:
```json
	"name": "Civilian 01 Act 2",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_look_up.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_look_up.entitytemplate].pc_entityblueprint",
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
					"x": 17,
					"y": 14,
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
			"value": "[ID OF Civilian 01 Role]",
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
			"Start": ["[ID OF Civilian 01 Act 1]"]
		}
	}
}
```
Replace all the ids with the ids of your entities.

An NPC finds their own way between two acts, so there's no need for an act at every corner. Only add one where they should stop, or when they should take a certain route.

Set the position of the NPC to the one of their first act. Then they are already there when the mission starts.

## Adding the others
The other two work the same way. In GlacierKit, copy and paste the NPC and the `Path` node, rename them, and change the ids so that they point to the new entities.

The NPCs:

| NPC | `RepositoryId` | `m_OutfitRepositoryID` | `m_nOutfitVariation` | `m_sActorName` |
|---|---|---|---|---|
| `Civilian 02` | `0477c1e3-329e-4d7b-b312-61100b4c44f9` | `21602fd5-eb26-49e6-88f9-7df0b379de04` | `5` | Margaret Banks |
| `Civilian 03` | `35afbd33-67f2-464f-8d37-dce05549f646` | `cfc20192-0c87-4490-936f-7ae7ef038c55` | `7` | Trent Holmes |

Their acts, where each one starts the next, and the last one starts the first:

| Act | Template | Position | `z` rotation | `m_fActTimeout` |
|---|---|---|---|---|
| `Civilian 02 Act 1` | `act_fr_stand_phone_read` | `7, -15, 0` | `90` | `12` |
| `Civilian 02 Act 2` | `act_fr_stand_armscrossed` | `5, -37, 0` | `180` | `10` |
| `Civilian 02 Act 3` | `act_fr_stand_phone_talk` | `-10, -20, 0` | `-90` | `20` |
| `Civilian 03 Act 1` | `act_mr_stand_phone_armsside` | `-1, -30, 0` | `180` | `20` |
| `Civilian 03 Act 2` | `act_mr_stand_look_left_right` | `-22, 0, 0` | `90` | `12` |

`Civilian 02` is a woman, so she needs `fr` acts. Those are in another template file than the `mr` acts that we've used so far. For instance, the first one is:
```json
"factory": "[assembly:/_pro/design/actor/world/acts_generic/fr/001_fr_stand.template?/act_fr_stand_phone_read.entitytemplate].pc_entitytype",
"blueprint": "[assembly:/_pro/design/actor/world/acts_generic/fr/001_fr_stand.template?/act_fr_stand_phone_read.entitytemplate].pc_entityblueprint",
```

She also has three acts instead of two, so add a `Civilian 02 Act 3`.

Press the save button, redeploy, relaunch, and start the mission. The three of them should walk through the town, each at their own pace.

![civilians_modtown.jpg](/img/customcampaigns/civilians_modtown.jpg)

## Things to keep in mind
* Civilians are witnesses. They run away when they see a crime or find a body, and tell the guards. Give 47 some places that they don't walk past.
* When an NPC is invisible or crashes the game, check that their outfit is in the outfits brick, and that `m_OutfitRepositoryID` is the same as its `m_sId`.
* Use a different `m_fActTimeout` for each NPC. With the same ones, they start to move at the same time.

## Next Steps
The town is a bit livelier now. On the next page, we'll use pins to change how NPCs behave while they do their routine.
