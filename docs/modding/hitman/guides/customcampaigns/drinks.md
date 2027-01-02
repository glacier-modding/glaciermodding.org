---
sidebar_position: 34.5
description: Drinks for the guests, a server who walks around with a tray, and a whiskey for the target
---

# Drinks and a Server

A party needs drinks. For this tutorial, we will put some tables next to the dance floor, where 47 can have a glass of wine. A server walks around with a tray, and Super Targetman stops by for a whiskey. It can be poisoned, but only by someone who is dressed as a server.

## Adding the tables
In the `Props` node, create an entity named `Drinks`, and in that, one named `Drink Table 1`:
```json
	"name": "Drink Table 1",
	"factory": "[assembly:/_pro/environment/templates/props/furniture/modern_furniture_a.template?/table_round_small_drinks_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/furniture/modern_furniture_a.template?/table_round_small_drinks_a.entitytemplate].pc_entityblueprint",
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
					"x": -3.6,
					"y": 16.2,
					"z": 0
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

Make copies for the others:

| Table | Position |
|---|---|
| `Drink Table 2` | `-1.2, 16.2, 0` |
| `Drink Table 3` | `1.2, 16.2, 0` |
| `Drink Table 4` | `-2.4, 30, 0` |
| `Drink Table 5` | `0.2, 30, 0` |

And put something on them. The tops are at a height of `0.99`:

| Entity | Position | Template |
|---|---|---|
| `Drinks Tray 1` | `-1.2, 16.36, 0.99` | `food_props_b: tray_drinks_a_00` |
| `Drinks Tray 2` | `-2.4, 30, 0.99` | `food_props_b: tray_drinks_b_00` |
| `Wine Bottle 1` | `1.45, 16.3, 0.99` | `food_props_a: wine_bottle_a_00` |
| `Wine Glass 1` | `0.95, 16.35, 0.99` | `kitchen_utensils_a: glass_wine_a_00` |
| `Wine Glass 2` | `0.4, 30, 0.99` | `kitchen_utensils_a: glass_wine_b_00` |
| `Wine Glass 3` | `0.05, 30.15, 0.99` | `kitchen_utensils_a: glass_wine_champagne_00` |
| `Wine Glass 4` | `0.1, 29.8, 0.99` | `kitchen_utensils_a: glass_wine_champagne_00` |
| `Whiskey Glass 1` | `-3.35, 16.35, 0.99` | `kitchen_utensils_a: glass_whiskey_a` |
| `Whiskey Glass 2` | `-3.8, 16.45, 0.99` | `kitchen_utensils_a: glass_whiskey_a` |

![drinks_tables.jpg](/img/customcampaigns/drinks_tables.jpg)

## A glass of wine for 47
This is another way of [hiding in plain sight](hide_in_plain_sight.md). In the `Gameplay > Setpieces` node, create an entity named `Glass of Wine`:
```json
	"name": "Glass of Wine",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_hideinplainsight.template?/setpiece_hips_stand_table_drinkwine_100cm.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_hideinplainsight.template?/setpiece_hips_stand_table_drinkwine_100cm.entitytemplate].pc_entityblueprint",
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
					"x": 1.2,
					"y": 15.35,
					"z": 0
				}
			}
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

The template brings its own glass. 47 stands at the table and drinks from it, until the player stops. As this one doesn't ask for a disguise, he can do it in his suit.

![drinks_wine.jpg](/img/customcampaigns/drinks_wine.jpg)

## Adding the server
The outfit is from the Ark Society. In GlacierKit, copy the outfit with the id `cac0081e-9eb0-4fbf-ba23-70c2815f0874` into your `outfits_modtown.entity.json` file, as we did for the [civilians](civilians.md). Then create `Server` in the `NPCs` node:
```json
	"name": "Server",
	"factory": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": -150
				},
				"position": {
					"x": 1.8,
					"y": 17.9,
					"z": 0
				}
			}
		},
		"RepositoryId": {
			"type": "ZGuid",
			"value": "8397ae00-384f-4a78-aef0-82ed48d7869d"
		},
		"m_OutfitRepositoryID": {
			"type": "ZGuid",
			"value": "cac0081e-9eb0-4fbf-ba23-70c2815f0874"
		},
		"m_nOutfitVariation": {
			"type": "int32",
			"value": 0
		},
		"m_sActorName": {
			"type": "ZString",
			"value": "Bautista Castiglione"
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

### A tray to carry
How an NPC holds an item, and walks with it, is part of the item. So the server needs one that is carried like a tray. The game has one, and we make a copy that nobody can pick up. Add a new item to the repository file:
```json
{
	"CanBeDropped": false,
	"CarryAnimSetType": "EAST_TRAY",
	"CheatSpawnGroup_Everything": false,
	"CommonName": "Drinks Tray",
	"Description": "bull_questitems_bergdrugs_desc",
	"EnablePickUpOnRelease": false,
	"EquipAbility": "EA_CANNOT_BE_EQUIPPED",
	"HolsterAbility": "eHolsterQuestStorage",
	"HudIcon": "11359856172762702",
	"Image": "images/unlockables/item_perspective_49c5edfa-bd1c-4914-8368-bac3b65becf1_0.jpg",
	"InventoryCategoryIcon": "poison",
	"InventoryCategoryName": "poison",
	"IsCheckedWhenFrisked": false,
	"ItemHandsCoverAnimLayer": "IH_ONEHANDED",
	"ItemHandsIdle": "IH_ONEHANDED",
	"ItemHandsUse": "IH_TWOHANDED",
	"ItemType": "eOther_GenericPickup",
	"MugshotTransformation": "0.4226182, -0.9063078, 0, 0.9063078, 0.4226182, 0, 0, 0, 0.9999999, 0, 0, 0",
	"Name_LOC": "bull_questitems_bergdrugs_title",
	"OnlineTraits": ["questitem"],
	"Runtime": "56436787964467618",
	"Title": "Drinks Tray",
	"AdditionalKeywords": [""],
	"AIPerceptibleOnRelease": false,
	"AppliedModifiers": ["00000000-0000-0000-0000-000000000000"],
	"CanPistolWhip": false,
	"CheatGroup": "eCGNone",
	"CheatSpawnGroup_Keys": false,
	"CheatSpawnGroup_Standard": false,
	"CheatSpawnGroup_Tools": false,
	"DetectShots": false,
	"DisplayItemCategoryOnlineTraitsIndex": 0.0,
	"ForbidCloseCombat": false,
	"GripAnimType": "IGT_Suitcase",
	"HarmlessImpact": false,
	"HitmanCanConceal": false,
	"InteractionTimeMultiplier": 1.0,
	"IsCoin": false,
	"IsExplosive": false,
	"IsPerceivedAsWeapon": false,
	"ItemImpactForce": 0.0,
	"ItemImpactUpkick": 0.0,
	"ItemSize": "ITEMSIZE_SMALL",
	"KillItemCategoryOnlineTraitsIndex": 0.0,
	"KinematicWhileCarried": false,
	"LocaKey": "",
	"MainAnimSetType": "EAST_UNDEFINED",
	"ModifierSlot1": ["00000000-0000-0000-0000-000000000000"],
	"ModifierSlot2": ["00000000-0000-0000-0000-000000000000"],
	"ModifierSlot3": ["00000000-0000-0000-0000-000000000000"],
	"ModifierSlot4": ["00000000-0000-0000-0000-000000000000"],
	"ModifierSlot5": ["00000000-0000-0000-0000-000000000000"],
	"MugshotIsTransparent": false,
	"NeverInvestigateDistractions": false,
	"PlaceableType": "PLACEABLE_NOT",
	"PlacementOrientToHM": true,
	"PlacementUseHitNormal": true,
	"RagdollImpactForce": 0.0,
	"RagdollImpactUpkick": 0.0,
	"RecognizableByCivilians": true,
	"SpawnKinematic": false,
	"Stackable": false,
	"SupportItem": "00000000-0000-0000-0000-000000000000",
	"ThrownCollisionLoudness": "eLoudness_Default",
	"ThrowType": "THROW_NONE",
	"ThrowVelocity": 50.0,
	"TokenID": "",
	"UseFakePutDownPhysics": false,
	"ActionRewardType": "AR_None",
	"AmmoItem": "00000000-0000-0000-0000-000000000000",
	"CompareItem": "00000000-0000-0000-0000-000000000000",
	"EnablePickUpOnSpawn": true,
	"EnablePickUpOnThrowRelease": true,
	"ItemHUDType": "EIHT_None",
	"MeleeDamageBehavior": "EIMDB_Undefined",
	"OverrideItemThrowRotation": false,
	"PoisonType": "POISONTYPE_NONE",
	"RagdollImpactForceGlobal": 0.0,
	"RagdollImpactUpkickGlobal": 0.0,
	"Rarity": "ITEMRARITY_COMMON",
	"ReverseItemThrowRotationDirection": false,
	"ThrowImpactVisualRadius": 1.4
}
```

What matters is `CarryAnimSetType`: with `EAST_TRAY`, the NPC keeps the left hand up and level, also while walking.

In the `NPCs > Dramas` node, create an entity named `Server Path`, and in that, create the others. These put the item into the hand of the server:

`Tray Item Key`:
```json
	"name": "Tray Item Key",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "5d1c6a52-7b0f-4c39-9e0e-3f6a8b21d9c4"
		}
	}
}
```
`Tray Item`:
```json
	"name": "Tray Item",
	"factory": "[modules:/zitemspawner.class].pc_entitytype",
	"blueprint": "[modules:/zitemspawner.class].pc_entityblueprint",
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
					"x": 1.8,
					"y": 17.9,
					"z": 0.05
				}
			}
		},
		"m_rMainItemKey": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Tray Item Key]",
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
`Tray Item Box`:
```json
	"name": "Tray Item Box",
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
					"x": 1.8,
					"y": 17.9,
					"z": 0.2
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 1,
				"y": 1,
				"z": 1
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
`Find the Tray Item`:
```json
	"name": "Find the Tray Item",
	"factory": "[modules:/zitemgrabber.class].pc_entitytype",
	"blueprint": "[modules:/zitemgrabber.class].pc_entityblueprint",
	"properties": {
		"m_rSearchVolume": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Tray Item Box]",
			"postInit": true
		},
		"m_rRepositoryKeyToFind": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Tray Item Key]",
			"postInit": true
		}
	},
	"events": {
		"Item": {
			"SetItem": ["[ID OF Carry a Tray]"]
		},
		"OnItemGrabbed": {
			"AttachLeftHand": ["[ID OF Carry a Tray]"]
		}
	}
}
```
`Carry a Tray`:
```json
	"name": "Carry a Tray",
	"factory": "[modules:/zactoritemaction.class].pc_entitytype",
	"blueprint": "[modules:/zactoritemaction.class].pc_entityblueprint",
	"properties": {
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Server]",
			"postInit": true
		}
	}
}
```

`Find the Tray Item` looks for the item in the box, which is where the server starts. It passes it on to `Carry a Tray`, which puts it into the left hand.

The item itself is tiny. What we see is a prop that follows the hand:

`Tray in the Hand`:
```json
	"name": "Tray in the Hand",
	"factory": "[modules:/zspatialentity.class].pc_entitytype",
	"blueprint": "[modules:/zspatialentity.class].pc_entityblueprint",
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
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```
`Server Tray`:
```json
	"name": "Server Tray",
	"factory": "[assembly:/_pro/environment/templates/props/food/food_props_b.template?/tray_drinks_a_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/food/food_props_b.template?/tray_drinks_a_00.entitytemplate].pc_entityblueprint",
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
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Tray in the Hand]",
			"postInit": true
		}
	}
}
```
`Hold the Tray`:
```json
	"name": "Hold the Tray",
	"factory": "[modules:/zactorboneattachentity.class].pc_entitytype",
	"blueprint": "[modules:/zactorboneattachentity.class].pc_entityblueprint",
	"properties": {
		"m_BoneName": {
			"type": "ZString",
			"value": "L_Hand_Attacher"
		},
		"m_spatial": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Tray in the Hand]",
			"postInit": true
		},
		"m_linkedEntity": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Server]",
			"postInit": true
		}
	}
}
```

`ZActorBoneAttachEntity` moves an entity along with a bone of an NPC, in this case the one that holds items in the left hand.

### Walking around
The path has two steps for each stop. First, the server walks there with a normal act. Then a second act keeps the tray up while they stand:

`Server Path`:
```json
	"name": "Server Path",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Server Role]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		}
	}
}
```
`Server Role`:
```json
	"name": "Server Role",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActorProvider": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Server]",
			"postInit": true
		}
	}
}
```
`Server Proxy`:
```json
	"name": "Server Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Server Path]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Grab": ["[ID OF Find the Tray Item]"],
			"Start": ["[ID OF Server Act 1]"]
		}
	}
}
```
`Server Act 1`:
```json
	"name": "Server Act 1",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_neutral.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_neutral.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": -150
				},
				"position": {
					"x": 1.8,
					"y": 17.9,
					"z": 0
				}
			}
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Server Role]",
			"postInit": true
		},
		"m_fActTimeout": {
			"type": "float32",
			"value": 0.2
		},
		"m_AlignRotation": {
			"type": "ZActBehaviorEntity.ERotationAlignment",
			"value": "RA_EXACT"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"events": {
		"OnActTimeout": {
			"Start": ["[ID OF Server Hold 1]"],
			"In": ["[ID OF Server Waits 1]"]
		}
	}
}
```
`Server Hold 1`:
```json
	"name": "Server Hold 1",
	"factory": "[assembly:/_pro/design/actor/spsystem.template?/actbehavior.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/spsystem.template?/actbehavior.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": -150
				},
				"position": {
					"x": 1.8,
					"y": 17.9,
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
			"value": "[ID OF Server Role]",
			"postInit": true
		},
		"m_rAct": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Stand with a Tray]",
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
`Server Waits 1`:
```json
	"name": "Server Waits 1",
	"factory": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entityblueprint",
	"properties": {
		"Delay time (ms)": {
			"type": "int32",
			"value": 12000
		}
	},
	"events": {
		"Out": {
			"Start": ["[ID OF Server Act 2]"]
		}
	}
}
```
`Stand with a Tray`:
```json
	"name": "Stand with a Tray",
	"factory": "[assembly:/templates/markup/actorambience.template?/childnetworkact.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/actorambience.template?/childnetworkact.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_RuntimeNetworkResourceID": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/animationnetworks/actors/acts/specific/carry/carryplate/mr_carryplate_stand_neutral.aln].pc_rtn",
				"type": "normal"
			}
		},
		"m_bEnableAmbientLookat": {
			"type": "bool",
			"value": false
		}
	}
}
```

> The animation in `Stand with a Tray` is only for standing. If the first act uses it, too, the server never starts to walk. And it has no timeout of its own, so the timer moves things on.

Make three copies of the act, the hold, and the timer, and connect each timer to the next act, and the last one to the first:

| Stop | Position | `z` rotation |
|---|---|---|
| 1 | `1.8, 17.9, 0` | `-150` |
| 2 | `4.6, 20.5, 0` | `90` |
| 3 | `1.2, 28.8, 0` | `160` |
| 4 | `-4.8, 17.2, 0` | `-45` |

![drinks_server.jpg](/img/customcampaigns/drinks_server.jpg)

## A whiskey for Super Targetman
He stops for a drink on his way. In the `Drinks` node, create the `Whiskey Glass`:
```json
	"name": "Whiskey Glass",
	"factory": "[assembly:/_pro/items/templates/accessories/food_props_a.template?/accessoryitem_glass_whiskey_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/items/templates/accessories/food_props_a.template?/accessoryitem_glass_whiskey_a.entitytemplate].pc_entityblueprint",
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
					"x": -3.615,
					"y": 15.941,
					"z": 0.99
				}
			}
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
		"Replicable": [
			"fffffffffffffffe"
		]
	}
}
```

This is a glass that an NPC can take, and not a prop. And in the `Super Targetman Loop` node, create `Whiskey Act`:
```json
	"name": "Whiskey Act",
	"factory": "[assembly:/_pro/design/actor/world/acts_gameplay/001_acts_setpieces/001_acts_setpieces.template?/act_mr_fr_stand_drink_whiskey_100cm.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/world/acts_gameplay/001_acts_setpieces/001_acts_setpieces.template?/act_mr_fr_stand_drink_whiskey_100cm.entitytemplate].pc_entityblueprint",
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
					"x": -3.6,
					"y": 15.42,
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
			"value": "[ID OF Super Targetman Role]",
			"postInit": true
		},
		"m_bVisibleOnStartup": {
			"type": "bool",
			"value": false
		},
		"m_rAccessoryItem": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Whiskey Glass]",
			"postInit": true
		},
		"m_rSetPiece": {
			"type": "SEntityTemplateReference",
			"value": {
				"ref": "[ID OF Whiskey Poison Trap]",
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
		"OnActDone": {
			"Start": ["[ID OF Loop Act 2]"]
		}
	}
}
```

`m_rAccessoryItem` is the glass. Without it, the glass stays on the table while he drinks out of his empty hand.

To add the stop to his loop, change the `OnActTimeout` of `Loop Act 1`, so that it starts `Whiskey Act` instead of `Loop Act 2`.

### The poison
On the [last page](poison.md), anyone could poison the food. This time, 47 has to be dressed as a server. In the `Setpieces` node, create `Whiskey Poison Trap`:
```json
	"name": "Whiskey Poison Trap",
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
			"value": "dd676ff6-4fc0-4b68-9ce6-d6c48965b14f"
		},
		"m_bActionHasValidDisguise": {
			"type": "bool",
			"value": true
		},
		"m_aConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF 47 Is Dressed as a Server]", "[ID OF Whiskey Is Not Poisoned Yet]"],
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Whiskey Act]",
			"postInit": true
		}
	},
	"subsets": {
		"AudioEmitters": ["fffffffffffffffe"]
	},
	"events": {
		"HasBeenPoisoned": {
			"SetFalse": ["[ID OF Whiskey Is Not Poisoned Yet]"]
		}
	}
}
```

As with the lunch, it can only be poisoned once. Next to it, create `Whiskey Is Not Poisoned Yet`:
```json
	"name": "Whiskey Is Not Poisoned Yet",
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

And `47 Is Dressed as a Server`, which is `true` as long as 47 wears the clothes of someone with that profession:
```json
	"name": "47 Is Dressed as a Server",
	"factory": "[modules:/zherokeywordcondition.class].pc_entitytype",
	"blueprint": "[modules:/zherokeywordcondition.class].pc_entityblueprint",
	"properties": {
		"m_rRequirements": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Server Profession]",
			"postInit": true
		},
		"m_bShouldSubscribeItemEvents": {
			"type": "bool",
			"value": false
		}
	}
}
```

In the `AI > Professions` node, create the profession of the server:
```json
	"name": "Server Profession",
	"factory": "[assembly:/_pro/design/actor/profession.template?/prof_elegant_waiter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/profession.template?/prof_elegant_waiter.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aHolders": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				{
					"ref": "[ID OF Whiskey Poison Trap]",
					"externalScene": null,
					"exposedEntity": "LegalKeywords"
				},
				{
					"ref": "[ID OF Poison Trap]",
					"externalScene": null,
					"exposedEntity": "LegalKeywords"
				}
			],
			"postInit": true
		}
	}
}
```

Nobody but a server gets near someone's food without being noticed, so the same goes for the lunch. Add these to the `properties` of the `Poison Trap` from the last page:
```json
"m_bActionHasValidDisguise": {
	"type": "bool",
	"value": true
},
"m_aConditions": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF 47 Is Dressed as a Server]", "[ID OF Lunch Is Not Poisoned Yet]"],
	"postInit": true
}
```

There are two parts to it:

| Property | What it does |
|---|---|
| `m_aConditions` | Whether there's a prompt at all. In his suit, or dressed as the staff, 47 doesn't get one. |
| `m_bActionHasValidDisguise` | Pouring the poison is suspicious, except for those who are in the `LegalKeywords` of the trap. The profession connects itself to that, with `m_aHolders`. |

![drinks_poison.jpg](/img/customcampaigns/drinks_poison.jpg)

## A server on a break
The first server never leaves the party, so it's hard to get the clothes without being seen. A second one will take breaks in the locker room of the reception, where it's quiet.

Make a copy of the `Server` entity, name it `Locker Room Server`, and change these properties:

| Property | Value |
|---|---|
| Position | `6.5, 19.6, 0` |
| `z` rotation | `135` |
| `RepositoryId` | `babac020-e545-4473-817c-3212c3f516b7` |
| `m_sActorName` | `Oliverios Nunez` |
| `m_nOutfitVariation` | `1` |

`RepositoryId` is another waiter of the game. The variation gives him another face.

This one has no tray, so the path is a normal one, like those on the [Civilians](civilians.md) page. In the `Dramas` node, create `Locker Room Server Path`, with a role, a proxy, and these acts from `mr.template`. Each `OnActTimeout` starts the next one, and the last one starts the first:

| Entity | Act | Position | `z` rotation | `m_fActTimeout` |
|---|---|---|---|---|
| `Locker Room Server Act 1` | `act_mr_stand_armscrossed` | `6.5, 19.6, 0` | `135` | `15` |
| `Locker Room Server Act 2` | `act_mr_stand_neutral` | `14.8, 27, 0` | `180` | `8` |
| `Locker Room Server Act 3` | `act_mr_stand_phone_text` | `12.4, 27.4, 0` | `-90` | `25` |

The second stop is in front of the lockers, and the third one is next to them.

To follow him in those clothes, 47 has to get past the guard at the door. Add the `Server Profession` to both the `m_aDisguisesAllowed` and the `m_aDisguisesFriskExempt` list of the `Frisk Zone at the Reception`, as we did with the `DJ Profession` on the [DJ Booth](dj_booth.md) page.

![drinks_locker_room.jpg](/img/customcampaigns/drinks_locker_room.jpg)

## Testing
The tables are in the way, so make a new NAVP and AIRG. Redeploy, and start the mission. The server should go from one stop to the next without spilling anything, and the other one should go to the locker room and back. Get the clothes, and the rat poison from the cleaning cart, and wait for Super Targetman after you've mixed his drink.

* **There is no prompt to poison the drink.** 47 has to wear the clothes of the server, and have some poison. If he does, check `m_rRequirements` of `47 Is Dressed as a Server`.
* **The server stands still.** The first act has to be a normal one, such as `act_mr_stand_neutral`.
* **The tray hangs at an angle.** Check the `CarryAnimSetType` of the item, and that `OnItemGrabbed` is connected.
* **The server doesn't have the item.** Check that the item is inside of the box when the mission starts.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Super Targetman comes to his drink by himself. On the next page, 47 will make him come to the phone.
