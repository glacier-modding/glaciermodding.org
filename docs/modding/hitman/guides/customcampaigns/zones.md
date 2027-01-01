---
sidebar_position: 21
description: Rooms with doors, trespassing areas, and hostile areas with guards
---

# Trespassing and Hostile Zones

So far, 47 can go wherever he wants. For this tutorial, we will make the house bigger, make it a trespassing area, and put two guards at its door. Then we'll add a second building with a fence around it, where guards don't ask any questions.

## Adding the buildings
There are five buildings in the finished Modtown. To save you from placing every wall yourself, you can copy them from a file.

1. Download [modtown_buildings.entity.json](/files/customcampaigns/modtown_buildings.entity.json), and save it outside of your mod folder.
2. Open it in a text editor such as Notepad. Replace every `cafe000000000000` with the id of **your** `000_Outside` node, and save it.
3. Open it in GlacierKit.

Its `Modtown Buildings` node has a node for each building, and one for the fence. We need three of them now, and the others on later pages:

| Node | Position | What it's for |
|---|---|---|
| `House` | `15, 0` | The house where Super Targetman lives. It replaces the small one. |
| `Guardhouse` | `54, -30` | The building in the hostile area. |
| `Fence` | Around the guardhouse | A low wall with a tall fence on it. |
| `Reception` | `15, 25` | For the [Frisk Zones](frisk_zones.md) and [Locked Doors](locked_doors.md) pages. |
| `Bathroom` | `-15, 25` | For the [Poison](poison.md) page. |
| `Security Room` | `65, -30` | For the [Security Cameras](security_cameras.md) page. |

In the `scenario_modtown.entity.json` file, delete the nodes of the small house. Then, for the `House`, the `Guardhouse` and the `Fence`, right-click on the node in the downloaded file and click `Clipboard > Copy`, and right-click on the `Environment > 000_Outside > Geometry` node of your scenario and click `Clipboard > Paste`.

The door of the new house is at `11, 0`. Super Targetman, the desk, and the chest have to move out of its way. Set the position of `Super Targetman` to `7, 0, 0`.

### Rooms and gates
These buildings have an inside that is a room of its own, just like `000_Outside` is one. The game only draws the rooms that the camera can see. It knows that because of **gates**: a gate is an opening between two rooms.

| Property of the gate | What it does |
|---|---|
| `m_RoomLeft`, `m_RoomRight` | The two rooms that it connects. |
| `m_mTransform` | The **center** of the opening, and the direction. `m_RoomLeft` has to be on its positive `y` side. |
| `m_vPortalSize` | The width (`x`) and the height (`z`) of the opening. |

**A gate must be as big as the whole doorway.** The game only draws the other room through the gate. If the gate is smaller than the doorway, you see the empty void around its edges, or in place of the whole room, from the inside as well as from the outside. This is the gate of the house, for a doorway that is 1.2 meters wide and 2.8 meters high:
```json
	"name": "Gate_000_100",
	"factory": "[modules:/zgateentity.class].pc_entitytype",
	"blueprint": "[modules:/zgateentity.class].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"position": {
					"x": 11,
					"y": 0,
					"z": 1.4
				},
				"rotation": {
					"x": 0,
					"y": 0,
					"z": -90
				}
			}
		},
		"m_vPortalSize": {
			"type": "SVector3",
			"value": {
				"x": 1.22,
				"y": 2,
				"z": 2.82
			}
		},
		"m_RoomLeft": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 000_Outside]"
		},
		"m_bFlipLeftNormal": {
			"type": "bool",
			"value": false
		},
		"m_fLeftFadeLength": {
			"type": "float32",
			"value": 1
		},
		"m_fRightFadeLength": {
			"type": "float32",
			"value": 1
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe"
		},
		"m_RoomRight": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 100_Building]"
		}
	},
	"subsets": {
		"Gates": [
			"fffffffffffffffe"
		]
	}
}
```

**The direction matters, too.** The game doesn't see through a gate that's the wrong way round. Our left room is `000_Outside`, so the positive `y` side of the gate has to point outside. For a door on the negative `x` side of a building, that's a `z` rotation of `-90`.

A window needs a gate as well, even though there is no door in it.

> A door can have a gate as its `m_rGateEntity`. The gate then closes with the door, and the game doesn't draw the room behind it. That's faster in a big mission, but the frame of the door belongs to the room, too. From the outside, it would be missing while the door is closed. So we leave that out for our small buildings, and the gates always stay open.

> If something in a building is invisible, check that its `m_eidParent` is the building's room, or something in that room.

### Light and floors
The sun doesn't shine into a room, so each room needs lights of its own. The ones in the file have two kinds, in their `Lights` node:
* `Lamp_Spot_Light_Small` is a lamp in the ceiling. It only shines down, so the ceiling and the top of the walls stay dark.
* `Room Light` is a `ZLightEntity` in the middle of the room, which shines in all directions. `m_fDiffusePower` is how bright it is, and `m_vFarAttenuation` is where it starts to fade, and where it ends, in meters.

The floor of a room is `0.02` meters above the ground of the town. If two surfaces are at exactly the same height, the game can't decide which one is in front, and they flicker through each other. This is called **z-fighting**. If you see dark patches in a floor that change when you move the camera, raise the floor a little.

## Professions
Zones don't look at the clothes that 47 is wearing, but at the **profession** that belongs to them. Each outfit has one. Right-click on the `AI > Professions` node and create an entity named `Penthouse Guard Profession`, for the guards that we'll add:
```json
	"name": "Penthouse Guard Profession",
	"factory": "[assembly:/_pro/design/actor/profession.template?/prof_golden_guard_penthouse.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/profession.template?/prof_golden_guard_penthouse.entitytemplate].pc_entityblueprint"
}
```

And one named `Penthouse Staff Profession`, for the staff who will work here later:
```json
	"name": "Penthouse Staff Profession",
	"factory": "[assembly:/_pro/design/actor/profession.template?/prof_golden_worker_penthousestaff.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/profession.template?/prof_golden_worker_penthousestaff.entitytemplate].pc_entityblueprint"
}
```

To find the profession of another outfit, open the outfit's entity in GlacierKit and look for an entity with `prof_` in its template.

## Making the house a trespassing area
A zone is made of four entities:

| Entity | What it does |
|---|---|
| Volume | Says where the zone is. |
| Zone | Combines one or more volumes, and has the point that guards escort 47 to. |
| Exit point | Where 47 has to go when he is told to leave. |
| Rule | Says who is allowed in it, and what happens to others. |

Right-click on the `AI > Disguise Rules` node, and create these entities.

`House Zone Volume`:
```json
	"name": "House Zone Volume",
	"factory": "[assembly:/templates/gameplay/disguise.template?/disguisezonevolume.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/gameplay/disguise.template?/disguisezonevolume.entitytemplate].pc_entityblueprint",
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
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 7.8,
				"y": 7.8,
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

As with the triggers, the position is the center of the box, and `m_vGlobalSize` is its full size. Keep it a little smaller than the building, or 47 is trespassing when he stands against the outer wall.

`House Zone`:
```json
	"name": "House Zone",
	"factory": "[modules:/zdisguisezoneentity.class].pc_entitytype",
	"blueprint": "[modules:/zdisguisezoneentity.class].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF House Zone Volume]"],
			"postInit": true
		},
		"m_aExitPoints": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF House Zone Exit Point]"],
			"postInit": true
		}
	}
}
```

`House Zone Exit Point`, which is in front of the door:
```json
	"name": "House Zone Exit Point",
	"factory": "[assembly:/_pro/design/support/markup.template?/escortoutpoint.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/support/markup.template?/escortoutpoint.entitytemplate].pc_entityblueprint",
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
					"x": 8,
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

`House Zone Rule`:
```json
	"name": "House Zone Rule",
	"factory": "[modules:/ztrespassingruleentity.class].pc_entitytype",
	"blueprint": "[modules:/ztrespassingruleentity.class].pc_entityblueprint",
	"properties": {
		"m_bDeepTrespassing": {
			"type": "bool",
			"value": false
		},
		"m_Zones": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF House Zone]"],
			"postInit": true
		},
		"m_AllowedProfessions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Penthouse Guard Profession]",
				"[ID OF Penthouse Staff Profession]"
			],
			"postInit": true
		},
		"m_KeeperProfessions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Penthouse Guard Profession]"],
			"postInit": true
		}
	}
}
```

Replace the ids, as always.

* `m_AllowedProfessions` are the disguises that are allowed in. Here, those are guards and staff.
* `m_KeeperProfessions` are the people who do something about it.
* `m_bDeepTrespassing` makes it a hostile area. For now, it's `false`.

## Adding the guards
The house needs guards to enforce that. We'll use an outfit from the game, in the same way as on the [Adding Civilians](civilians.md) page.

In GlacierKit, open the `outfits_gecko.brick` file from the `Game content` tab again. In the tree, right-click on the `Golden_Guard_PenthouseGuard_M_PRO176606` node, click `Clipboard > Copy`, and paste it on the `Scene` node of the `outfits_modtown.entity.json` file. Press the save button.

In the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > NPCs` node and create an entity named `Guard 01`. Replace everything after the `parent` field with:
```json
	"name": "Guard 01",
	"factory": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entityblueprint",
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
					"x": 10.1,
					"y": 1.5,
					"z": 0
				}
			}
		},
		"RepositoryId": {
			"type": "ZGuid",
			"value": "16c1020a-98dc-46d6-a992-3212b6e8a5de"
		},
		"m_OutfitRepositoryID": {
			"type": "ZGuid",
			"value": "f0a52fef-608a-4fa8-9fd6-bd5c15506188"
		},
		"m_nOutfitVariation": {
			"type": "int32",
			"value": 0
		},
		"m_sActorName": {
			"type": "ZString",
			"value": "Zaheer Pasha"
		},
		"m_nOutfitCharset": {
			"type": "int32",
			"value": 0
		},
		"m_nWeaponIndex": {
			"type": "int32",
			"value": 1
		},
		"m_nGrenadeIndex": {
			"type": "int32",
			"value": 1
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
The outfit is one for guards, so that already makes him a guard: he reacts to crimes, and he shoots. `m_nWeaponIndex` and `m_nGrenadeIndex` choose what he carries from the list of the outfit.

Then make a copy of him, named `Guard 02`. These are the differences:

| Guard | `RepositoryId` | `m_sActorName` | Position | `m_nOutfitVariation` | `z` rotation |
|---|---|---|---|---|---|
| `Guard 01` | `16c1020a-98dc-46d6-a992-3212b6e8a5de` | `Zaheer Pasha` | `10.1, 1.5, 0` | `0` | `90` |
| `Guard 02` | `18c92a85-067f-465f-9dad-e526ee1d5077` | `Sayyed Arif` | `10.1, -1.5, 0` | `1` | `90` |

They don't have a drama, so they stay where they are.

![zones_guards.jpg](/img/customcampaigns/zones_guards.jpg)

Press the save button, redeploy, relaunch, and start the mission. When 47 enters the house, the game should say `TRESPASSING` above the minimap. A guard who sees him tells him to leave, and escorts him to the exit point. If 47 doesn't go, the guards get rough.

![zones_trespassing.jpg](/img/customcampaigns/zones_trespassing.jpg)

## Making a hostile area
In a hostile area, guards shoot on sight. It's the same four entities, with `m_bDeepTrespassing` set to `true`. Create these in the `AI > Disguise Rules` node.

`Guardhouse Zone Volume`:
```json
	"name": "Guardhouse Zone Volume",
	"factory": "[assembly:/templates/gameplay/disguise.template?/disguisezonevolume.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/gameplay/disguise.template?/disguisezonevolume.entitytemplate].pc_entityblueprint",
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
					"x": 58.5,
					"y": -30,
					"z": 2.0
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 26.6,
				"y": 20.6,
				"z": 4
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

This one is much bigger: it covers everything inside of the fence, not only the building.

`Guardhouse Zone`:
```json
	"name": "Guardhouse Zone",
	"factory": "[modules:/zdisguisezoneentity.class].pc_entitytype",
	"blueprint": "[modules:/zdisguisezoneentity.class].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Guardhouse Zone Volume]"],
			"postInit": true
		},
		"m_aExitPoints": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Guardhouse Zone Exit Point]"],
			"postInit": true
		}
	}
}
```

`Guardhouse Zone Exit Point`:
```json
	"name": "Guardhouse Zone Exit Point",
	"factory": "[assembly:/_pro/design/support/markup.template?/escortoutpoint.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/support/markup.template?/escortoutpoint.entitytemplate].pc_entityblueprint",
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
					"x": 41,
					"y": -30,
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

`Guardhouse Zone Rule`:
```json
	"name": "Guardhouse Zone Rule",
	"factory": "[modules:/ztrespassingruleentity.class].pc_entitytype",
	"blueprint": "[modules:/ztrespassingruleentity.class].pc_entityblueprint",
	"properties": {
		"m_bDeepTrespassing": {
			"type": "bool",
			"value": true
		},
		"m_Zones": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Guardhouse Zone]"],
			"postInit": true
		},
		"m_AllowedProfessions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Penthouse Guard Profession]"
			],
			"postInit": true
		},
		"m_KeeperProfessions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Penthouse Guard Profession]"],
			"postInit": true
		}
	}
}
```

Only the guards are allowed here. The staff isn't.

### More guards
Two guards stand at the gap in the fence, and one in front of the guardhouse. The two at the gap are turned toward each other a little, so together they see everyone who comes near. Make three more copies of `Guard 01`:

| Guard | `RepositoryId` | `m_sActorName` | Position | `m_nOutfitVariation` | `z` rotation |
|---|---|---|---|---|---|
| `Guard 03` | `66f29584-24a6-424f-a2e6-620f31776232` | `Siddeeq Farman` | `44.2, -27.9, 0` | `1` | `60` |
| `Guard 04` | `3bff42ff-25b5-4616-a8b5-4446a62a9ea8` | `Waseem Bey` | `44.2, -32.1, 0` | `3` | `120` |
| `Guard 05` | `2a7f7cc6-9cd1-4144-bbcb-3e18d5d3f9bc` | `Nazeer Hoda` | `60.6, -26, 0` | `2` | `0` |

### Guards who go back to their post
A guard without a drama stays where he is until something happens. When he looks into a noise, picks up a weapon or carries a body away, he doesn't know where to go afterwards, and stays there. So give each guard with a fixed post a path, like the ones of the [civilians](civilians.md), with only one act. In the `NPCs > Dramas` node, this is the one of `Guard 03`:

`Guard 03 Path`:
```json
	"name": "Guard 03 Path",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Guard 03 Role]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		}
	}
}
```
`Guard 03 Role`:
```json
	"name": "Guard 03 Role",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActorProvider": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Guard 03]",
			"postInit": true
		}
	}
}
```
`Guard 03 Proxy`:
```json
	"name": "Guard 03 Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Guard 03 Path]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF Guard 03 Act 1]"]
		}
	}
}
```
`Guard 03 Act 1`:
```json
	"name": "Guard 03 Act 1",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armsback.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armsback.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 60
				},
				"position": {
					"x": 44.2,
					"y": -27.9,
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
			"value": "[ID OF Guard 03 Role]",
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
			"Start": ["[ID OF Guard 03 Act 1]"]
		}
	}
}
```

The act never ends, as its `m_fActTimeout` is `-1`. Whenever the guard is done with something else, the game starts the drama again, and he walks back to it.

Make the same for the other guards who stand still, with their own positions and rotations.

### A patrol
A guard who walks around makes it harder to sneak in. `Guard 08` has a loop with four acts, one near each corner of the fence. Copy the loop of one of the civilians, and change the ids and the positions:

| Act | Position | `z` rotation | Time |
|---|---|---|---|
| `1` | `47.2, -22, 0` | `90` | 12 seconds |
| `2` | `69.8, -22, 0` | `0` | 8 seconds |
| `3` | `69.8, -38, 0` | `90` | 10 seconds |
| `4` | `47.2, -38, 0` | `90` | 12 seconds |

Their `RepositoryId` is `1679e35a-1f1e-4416-aa69-985bf51ca911`, the `m_sActorName` is `Aaqib Salek`, and the `m_nOutfitVariation` is `2`.

![zones_hostile.jpg](/img/customcampaigns/zones_hostile.jpg)

## Testing
There is a lot of new geometry, so make a new NAVP and AIRG first, like on the [Creating a New Mission](scene_new.md) page. Then redeploy and walk through the gap in the fence. The game should say `HOSTILE AREA`, and the guards should attack 47 as soon as they notice him.

Knock out a guard and take his clothes. Now 47 is allowed everywhere.

## If something doesn't work
* **It never says that 47 is trespassing.** Check the volume in the `m_Boxes` of the zone, and the zone in the `m_Zones` of the rule. Check the height of the volume, too.
* **A guard is trespassing.** Check that the profession in `m_AllowedProfessions` is the one of their outfit.
* **You see void in a doorway.** The gate is too small, or in the wrong place. See [Rooms and gates](#rooms-and-gates).
* **The building is empty from the outside, or there's only sky outside the door.** The gate is the wrong way round. Turn it by 180 degrees, and check that it has the right two rooms.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
A hostile area should have something in it that's worth protecting. On the next page, we'll put a rubber duck in there, and make objectives.
