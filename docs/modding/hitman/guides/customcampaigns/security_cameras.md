---
sidebar_position: 25
description: Security cameras, a recorder, and a security room where guards store the weapons that they find
---

# Security Cameras

For this tutorial, we will add four security cameras around the guardhouse, a second building with the recorder in it, and a guard who should be watching the screens, but watches Silvio Caruso's slides instead. The same room gets a crate, where the guards put the weapons that they find, and outside of it is the place where they put bodies.

There are three parts:

| Part | What it does |
|---|---|
| Camera | Sees 47 when he does something illegal, or is somewhere he isn't allowed. |
| Recorder | Keeps the footage. 47 can erase it, or shoot it. |
| Security room | Has guards who watch the cameras, and send someone when they see something. |

A camera also matters for the score: when 47 was recorded, he can't be a Silent Assassin, unless he gets rid of the footage.

## Adding the security room
Copy the `Security Room` node from the [modtown_buildings.entity.json](/files/customcampaigns/modtown_buildings.entity.json) file, like the other buildings on the [Trespassing and Hostile Zones](zones.md) page. It's inside of the fence, so it's already in the hostile area. If you haven't yet, add the guide for its window from the [Agility](agility.md) page.

### A couch and a projector
Right-click on the `500_Security Room` node, and create an entity named `Couch`:
```json
	"name": "Couch",
	"factory": "[assembly:/_pro/environment/templates/props/furniture/worn_furniture_a.template?/sofa_worn_a_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/furniture/worn_furniture_a.template?/sofa_worn_a_00.entitytemplate].pc_entityblueprint",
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
					"x": -1.5,
					"y": -0.9,
					"z": 0
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 500_Security Room]",
			"postInit": true
		}
	}
}
```

And one named `Projector`:
```json
	"name": "Projector",
	"factory": "[assembly:/_pro/environment/templates/props/electronics/computers_a.template?/projector_modern_a_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/electronics/computers_a.template?/projector_modern_a_00.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": -18,
					"y": 0,
					"z": 0
				},
				"position": {
					"x": -1.5,
					"y": 1.6,
					"z": 2.6
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 500_Security Room]",
			"postInit": true
		},
		"On": {
			"type": "bool",
			"value": true
		},
		"DiffusePower": {
			"type": "float32",
			"value": 2000
		},
		"SlideSwitchingEnabled": {
			"type": "bool",
			"value": true
		},
		"m_ProjectorMap": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "008D0869AF55DD7A",
				"type": "normal"
			}
		},
		"TimeBetweenEachFrame": {
			"type": "int32",
			"value": 5000
		}
	}
}
```

The room is the `m_eidParent` of both, so their positions are relative to the middle of it.

| Property | What it does |
|---|---|
| `m_ProjectorMap` | The slides. These are the ones from Silvio's lab in Sapienza. |
| `SlideSwitchingEnabled` | Whether it goes to the next slide. |
| `TimeBetweenEachFrame` | How long it shows each one, in milliseconds. |
| `DiffusePower` | How bright it is. |

The `x` rotation of `-18` tilts it down, to the wall. It would float in the air, so it hangs from the ceiling by a pole. This is the top piece:
```json
	"name": "Projector Pole 1",
	"factory": "[assembly:/_pro/environment/templates/props/pipes/pipes_tileset_a.template?/pipe_d5_steel_straight_150cm_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/pipes/pipes_tileset_a.template?/pipe_d5_steel_straight_150cm_00.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": -90,
					"y": 0,
					"z": 0
				},
				"position": {
					"x": -1.5,
					"y": 1.6,
					"z": 6
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 500_Security Room]",
			"postInit": true
		}
	}
}
```

Make a copy named `Projector Pole 2`, with `4.5` as the `z` position. The last piece, `Projector Pole 3`, is only 50 centimeters long: use `pipe_d5_steel_straight_50cm_00` in the factory, and `3.15` as the `z` position.

### The music of the slides
A sound needs an emitter, which is the place that it comes from, and an entity that plays it. In the `500_Security Room` node, create an entity named `Projector Speaker`:
```json
	"name": "Projector Speaker",
	"factory": "[assembly:/templates/sound/wwise/soundentities.template?/3daudioemitter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/sound/wwise/soundentities.template?/3daudioemitter.entitytemplate].pc_entityblueprint",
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
					"x": 64.5,
					"y": -28.4,
					"z": 2.4
				}
			}
		},
		"m_bUseRaycastObstruction": {
			"type": "bool",
			"value": true
		},
		"m_fAttenuationScaling": {
			"type": "float32",
			"value": 0.35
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

| Property | What it does |
|---|---|
| `m_fAttenuationScaling` | How far the sound carries. With `1`, it's as far as in its own mission, which is too loud for a small room. |
| `m_bUseRaycastObstruction` | Whether walls muffle it. |

And `Projector Sound`:
```json
	"name": "Projector Sound",
	"factory": "[modules:/zaudioevententity.class].pc_entitytype",
	"blueprint": "[modules:/zaudioevententity.class].pc_entityblueprint",
	"properties": {
		"m_pEmitter": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Projector Speaker]",
			"postInit": true
		},
		"m_pMainEvent": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/sound/wwise/exportedwwisedata/events/sfx_environmentmusic/sfx_environmentmusic_props/play_envmusic_italy_carusoprojector.wwiseevent].pc_wwisebank",
				"type": "normal"
			}
		}
	}
}
```

It starts with the `Send` pin, and ends with `Stop`. A trigger volume does that when 47 comes near the room, and when he leaves. In the `Gameplay > Triggers` node, create an entity named `47 near the Security Room`:
```json
	"name": "47 near the Security Room",
	"factory": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Security Room Surroundings]"],
			"postInit": true
		},
		"m_TriggerOnHitman": {
			"type": "bool",
			"value": true
		},
		"m_TriggerOnActorAlive": {
			"type": "bool",
			"value": false
		},
		"m_TriggerOnActorPacified": {
			"type": "bool",
			"value": false
		},
		"m_TriggerOnActorDead": {
			"type": "bool",
			"value": false
		}
	},
	"events": {
		"OnTrue": {
			"Send": ["[ID OF Projector Sound]"]
		},
		"OnFalse": {
			"Stop": ["[ID OF Projector Sound]"]
		}
	}
}
```

And its volume, `Security Room Surroundings`:
```json
	"name": "Security Room Surroundings",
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
					"x": 66,
					"y": -30,
					"z": 3
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 50,
				"y": 50,
				"z": 12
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

### The guard
`Guard 09` is a copy of one of the guards, who only has a single act that never ends. This is the act, with a `m_fActTimeout` of `-1`:
```json
	"name": "Guard 09 Act 1",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_sit_couch_relaxed.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_sit_couch_relaxed.entitytemplate].pc_entityblueprint",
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
					"x": 64.5,
					"y": -31.3,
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
			"value": "[ID OF Guard 09 Role]",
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
			"Start": [
				"[ID OF Guard 09 Act 1]"
			]
		}
	}
}
```

The other differences are the `RepositoryId`, `3ddffe43-5e65-4fdb-a27d-7ff9dc4587e6`, and the `m_sActorName`, `Sameer Ghazi`. He has his back to the door, the window and the recorder, so 47 can get in behind him.

![security_room.jpg](/img/customcampaigns/security_room.jpg)

## Adding the recorder
The recorder stands at the height of a desk, so it needs one. In the `500_Security Room` node, create an entity named `Recorder Desk`:
```json
	"name": "Recorder Desk",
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
					"x": 2.4,
					"y": 3.35,
					"z": 0
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 500_Security Room]",
			"postInit": true
		}
	}
}
```

Right-click on the `Gameplay > Setpieces` node and create an entity named `Surveillance`. In that, create an entity named `Camera Recorder`:
```json
	"name": "Camera Recorder",
	"factory": "[assembly:/_pro/design/setpieces/setpiece_surveilliance.template?/setpiece_surveillance_recorder_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpiece_surveilliance.template?/setpiece_surveillance_recorder_a.entitytemplate].pc_entityblueprint",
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
					"x": 68.5,
					"y": -26.7,
					"z": 0
				}
			}
		},
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"m_aSecurityDevices": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Camera Gate]",
				"[ID OF Camera Yard]",
				"[ID OF Camera South]",
				"[ID OF Camera Climb]"
			],
			"postInit": true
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

`m_aSecurityDevices` is the list of the cameras that it records. We'll add those next.

## Adding the cameras
In the `Surveillance` node, create an entity named `Camera Gate`, above the entrance:
```json
	"name": "Camera Gate",
	"factory": "[assembly:/_pro/design/setpieces/setpiece_surveilliance.template?/setpiece_surveillance_camera_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpiece_surveilliance.template?/setpiece_surveillance_camera_a.entitytemplate].pc_entityblueprint",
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
					"x": 49.7,
					"y": -26.4,
					"z": 3.2
				}
			}
		},
		"m_eRoomBehaviour": {
			"type": "ZSpatialEntity.ERoomBehaviour",
			"value": "ROOM_DYNAMIC"
		},
		"RotationOffset": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": -20,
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
		"m_vFarAttenuation": {
			"type": "SVector2",
			"value": {
				"x": 9,
				"y": 10
			}
		},
		"DetectionDistance": {
			"type": "float32",
			"value": 10
		},
		"Rotating": {
			"type": "bool",
			"value": false
		},
		"m_fFrequency": {
			"type": "float32",
			"value": 0.06
		},
		"HasPower": {
			"type": "SEntityTemplateReference",
			"value": {
				"ref": "[ID OF Camera Recorder]",
				"externalScene": null,
				"exposedEntity": "IsWorking"
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"subsets": {
		"Activatable_NormalGameplay, IEntity": [
			"fffffffffffffffe"
		],
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```

| Property | What it does |
|---|---|
| `RotationOffset` | Where the camera looks. The `x` rotation of `-20` tilts it down. |
| `DetectionDistance` | How far it can see, in meters. |
| `m_vFarAttenuation` | Where the light that shows its view fades out. Keep it at about the same distance. |
| `Rotating` | Whether it looks from side to side. |
| `m_fFrequency` | How fast it does that. |
| `HasPower` | Only works as long as this is true. Here, it's the `IsWorking` of the recorder. |

Because of that last one, the cameras go dark when 47 destroys the recorder.

Then make three copies:

| Camera | Position | `z` rotation | `Rotating` |
|---|---|---|---|
| `Camera Yard` | `58.3, -33, 3.2` | `-90` | `true` |
| `Camera South` | `54, -34.3, 3.2` | `0` | `true` |
| `Camera Climb` | `67.5, -25.7, 3.2` | `180` | `false` |

The last one is on the wall of the security room, and watches the low part of the fence in the north, where 47 can climb over. So that way in isn't free anymore: he has to deal with the recorder first, or take the one in the south.

![climb_camera.jpg](/img/customcampaigns/climb_camera.jpg)

Don't make it impossible. There should always be a way to get past them, or a moment when they look away.

## Watching the cameras
At this point the cameras record 47, but nobody is alarmed. For that, we need the security room. First, the area of the room, `Security Room Volume`:
```json
	"name": "Security Room Volume",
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
					"x": 66,
					"y": -30,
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

And then `Security Room Cameras`:
```json
	"name": "Security Room Cameras",
	"factory": "[modules:/zsecurityroomentity.class].pc_entitytype",
	"blueprint": "[modules:/zsecurityroomentity.class].pc_entityblueprint",
	"properties": {
		"m_rEnabled": {
			"type": "SEntityTemplateReference",
			"value": {
				"ref": "[ID OF Camera Recorder]",
				"externalScene": null,
				"exposedEntity": "IsWorking"
			}
		},
		"m_aCameras": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Camera Gate]",
				"[ID OF Camera Yard]",
				"[ID OF Camera South]",
				"[ID OF Camera Climb]"
			],
			"postInit": true
		},
		"m_aPotentialOperators": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Guard 09]"],
			"postInit": true
		},
		"m_aVolumes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Security Room Volume]"],
			"postInit": true
		}
	}
}
```

`m_aPotentialOperators` are the guards who can watch the screens. They only do that while they are in the area, so once `Guard 09` is knocked out, nobody is watching.

## A crate for weapons
When a guard finds a weapon that 47 dropped, he picks it up. If there is a crate for it in the mission, he brings it there, and 47 can take it back. The game's own missions have a few of these, mostly in the rooms of the guards.

Right-click on the `Gameplay > Setpieces` node and create an entity named `Weapon Crate`:
```json
	"name": "Weapon Crate",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_stashpoints.template?/setpiece_stashpoint_crate.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_stashpoints.template?/setpiece_stashpoint_crate.entitytemplate].pc_entityblueprint",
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
					"x": 67.9,
					"y": -33.2,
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
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

It works without any other settings, but it needs some room:

* The guards use it from the front and from both sides, so keep about a meter and a half free there.
* The lid is open, and leans back. With its back to a wall, the middle of the crate should be at least 80 centimeters away from the wall, or the lid ends up inside of it.
* The guards have to be able to walk to it, so it has to be on the NAVP.

![weapon_crate.jpg](/img/customcampaigns/weapon_crate.jpg)

## Where guards put bodies
When a guard finds a body, he puts it in a body bag, and carries it to one of the places that the mission has for that. Let's use the corner of the yard next to the security room.

Right-click on the `Gameplay > Setpieces` node and create an entity named `Body Corner`:
```json
	"name": "Body Corner",
	"factory": "[modules:/zmorgue.class].pc_entitytype",
	"blueprint": "[modules:/zmorgue.class].pc_entityblueprint",
	"properties": {
		"m_aVolumes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Body Corner Volume]"],
			"postInit": true
		}
	}
}
```

And in that, the area of the corner, `Body Corner Volume`:
```json
	"name": "Body Corner Volume",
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
					"x": 69.6,
					"y": -37.9,
					"z": 0.9
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 2.2,
				"y": 2.2,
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

The guard puts the body somewhere in this area. Keep the volume about half a meter away from walls and fences, so that the body doesn't end up inside of them. `m_aVolumes` is a list, so a big mission can have more of these places.

![body_corner.jpg](/img/customcampaigns/body_corner.jpg)

## Testing
Make a new NAVP and AIRG for the new building and the crate, redeploy, and start the mission. Walk in front of a camera in the hostile area. The game should tell you that 47 is recorded.

![security_cameras.jpg](/img/customcampaigns/security_cameras.jpg)

Then go to the security room, and erase the footage at the recorder. There should be a prompt for it.

For the crate, drop a weapon where a guard walks by, and get out of his sight. He should pick it up, and walk to the security room with it. For the corner, eliminate someone where a guard finds them, and follow the guard with the body bag.

If a camera doesn't see anything, check that the recorder is in the scene, as `HasPower` depends on it. If it looks in the wrong direction, change its `z` rotation, and leave the `RotationOffset` for the tilt.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Guards and cameras don't look twice at 47 when he wears the right clothes. On the next page, we'll add people who do.
