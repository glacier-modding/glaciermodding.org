---
sidebar_position: 28
description: A building that 47 may enter after he has been searched
---

# Frisk Zones

In a frisk zone, everyone may come in, but a guard searches them first. If 47 has a weapon on him, he has to leave it outside, or find another way in. For this tutorial, we will add a reception building with a guard at the front door.

## Adding the building
Copy the `Reception` node from the [modtown_buildings.entity.json](/files/customcampaigns/modtown_buildings.entity.json) file, like the other buildings on the [Trespassing and Hostile Zones](zones.md) page. Its front door is at `11, 25`, and it has a back door at `19, 25`, that is locked. We'll make the key for it on the [Locked Doors](locked_doors.md) page.

If you left out `Staff 02` before, add them now. Then add the guard who does the searching. `Guard 06` is a copy of one of the others, with one act that never ends, as `m_fActTimeout` is `-1`:

| Property | Value |
|---|---|
| `RepositoryId` | `5d079dd5-88bc-482a-be89-715131ffbcfb` |
| `m_sActorName` | `Nabeel Saber` |
| `m_nOutfitVariation` | `5` |
| Position of the act | `10.1, 23.3, 0` |
| `z` rotation of the act | `90` |
| Act | `armsback` |

## How it works
A frisk zone has four areas:

| Area | What happens in it |
|---|---|
| Greeting | The guard notices 47 and speaks to him. |
| Entrance | Where 47 stands to be searched. |
| Warning | Behind the guard. If 47 goes here without being searched, the guard warns him, and then gets angry. |
| Frisk again | When 47 leaves this area, he has to be searched again the next time. |

## Adding the areas
Right-click on the `AI > Disguise Rules` node and create an entity named `Frisk Zone`, to keep it all together. In that, create these entities.

`Frisk Greeting`:
```json
	"name": "Frisk Greeting",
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
					"x": 8.4,
					"y": 25,
					"z": 0
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 4.4,
				"y": 4.8,
				"z": 2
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
`Frisk Entrance`:
```json
	"name": "Frisk Entrance",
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
					"x": 10.3,
					"y": 25,
					"z": 0
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 1.4,
				"y": 4.3,
				"z": 2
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
`Frisk Warning`:
```json
	"name": "Frisk Warning",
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
					"x": 13.6,
					"y": 25,
					"z": 0
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 5,
				"y": 4.4,
				"z": 2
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
`Frisk Again`:
```json
	"name": "Frisk Again",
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
					"x": 11,
					"y": 25,
					"z": 0
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 9.5,
				"y": 7,
				"z": 2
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

The entrance has to cover the whole width of the door. If there is room to walk around it, 47 gets in without being searched.

## Adding the zone
The zone needs to know the profession of 47 in his suit. In the `AI > Professions` node, create an entity named `Agent 47 Profession`:
```json
	"name": "Agent 47 Profession",
	"factory": "[assembly:/_pro/design/actor/profession.template?/prof_agent47.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/profession.template?/prof_agent47.entitytemplate].pc_entityblueprint"
}
```

Then create the zone in the `Frisk Zone` node:
```json
	"name": "Frisk Zone at the Reception",
	"factory": "[modules:/zsentryzoneentity.class].pc_entitytype",
	"blueprint": "[modules:/zsentryzoneentity.class].pc_entityblueprint",
	"properties": {
		"m_aGreetingZones": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Frisk Greeting]"],
			"postInit": true
		},
		"m_aEntranceZones": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Frisk Entrance]"],
			"postInit": true
		},
		"m_aWarningZones": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Frisk Warning]"],
			"postInit": true
		},
		"m_aReFriskZones": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Frisk Again]"],
			"postInit": true
		},
		"m_bFrisk": {
			"type": "bool",
			"value": true
		},
		"m_bDontEscalateOnLineCrossing": {
			"type": "bool",
			"value": false
		},
		"m_bIgnoreDistractions": {
			"type": "bool",
			"value": true
		},
		"m_fLookAtRange": {
			"type": "float32",
			"value": 5
		},
		"m_aDisguisesAllowed": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Agent 47 Profession]",
				"[ID OF Penthouse Staff Profession]",
				"[ID OF Penthouse Guard Profession]",
				"[ID OF Super Sidekick Profession]"
			],
			"postInit": true
		},
		"m_aDisguisesFriskExempt": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Penthouse Guard Profession]",
				"[ID OF Super Sidekick Profession]"
			],
			"postInit": true
		},
		"m_aWaypointActs": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Guard 06 Act 1]"],
			"postInit": true
		},
		"m_aActors": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Guard 06]"],
			"postInit": true
		}
	}
}
```

Leave out the `Super Sidekick Profession` if you skipped that part of the [Enforcers](enforcers.md) page.

| Property | What it does |
|---|---|
| `m_aActors` | The guards who do the searching. |
| `m_aWaypointActs` | The act where the guard stands while they do it. |
| `m_aDisguisesAllowed` | Who may go in after being searched. Others aren't let in at all. |
| `m_aDisguisesFriskExempt` | Who may go in without being searched. Here, that's the guards and Super Sidekick. |
| `m_bFrisk` | If this is `false`, the guard only checks the disguise. |

Other NPCs aren't searched, so the staff and the civilians walk in and out as they like.

## Testing
Make a new NAVP and AIRG for the new building. Redeploy, and start the mission. When 47 walks up to the door, the guard should ask him to stop, and there should be a prompt to be searched.

![frisk_zone.jpg](/img/customcampaigns/frisk_zone.jpg)

Try it with a pistol in your pocket, too. The guard finds it, and doesn't let you in.

If the guard ignores 47, check that the `m_aActors` and `m_aWaypointActs` are of the same guard, and that the guard is standing at that act.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
The guard finds every weapon. So on the next page, we'll give 47 a place to leave his gun before he goes in.
