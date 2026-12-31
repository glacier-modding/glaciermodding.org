---
sidebar_position: 25
description: Security cameras, a recorder, and a security room
---

# Security Cameras

For this tutorial, we will add three security cameras around the guardhouse, a second building with the recorder in it, and a guard who should be watching the screens, but watches TV instead.

There are three parts:

| Part | What it does |
|---|---|
| Camera | Sees 47 when he does something illegal, or is somewhere he isn't allowed. |
| Recorder | Keeps the footage. 47 can erase it, or shoot it. |
| Security room | Has guards who watch the cameras, and send someone when they see something. |

A camera also matters for the score: when 47 was recorded, he can't be a Silent Assassin, unless he gets rid of the footage.

## Adding the security room
Copy the `Security Room` node from the [modtown_buildings.entity.json](/files/customcampaigns/modtown_buildings.entity.json) file, like the other buildings on the [Trespassing and Hostile Zones](zones.md) page. It's inside of the fence, so it's already in the hostile area. If you haven't yet, add the guide for its window from the [Agility](agility.md) page.

### A couch and a TV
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
					"z": 90
				},
				"position": {
					"x": 0.35,
					"y": -0.85,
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

And one named `Television`:
```json
	"name": "Television",
	"factory": "[assembly:/_pro/environment/templates/props/electronics/tv_screens_a.template?/tv_moderndesign_wall_a_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/electronics/tv_screens_a.template?/tv_moderndesign_wall_a_00.entitytemplate].pc_entityblueprint",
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
					"x": -1.7,
					"y": -1.12,
					"z": 1.25
				}
			}
		},
		"m_PrimitiveScale": {
			"type": "SVector3",
			"value": {
				"x": 0.85,
				"y": 0.85,
				"z": 0.85
			}
		},
		"GlowPower": {
			"type": "float32",
			"value": 140
		},
		"DiffusePower": {
			"type": "float32",
			"value": 100
		},
		"ScreenImageA": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "00AB5A8DF85F7654",
				"type": "normal"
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

`ScreenImageA` is the picture that is on. The room is the `m_eidParent` of both, so their positions are relative to the middle of it.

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
					"z": 90
				},
				"position": {
					"x": 64.95,
					"y": -30.85,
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

The other differences are the `RepositoryId`, `3ddffe43-5e65-4fdb-a27d-7ff9dc4587e6`, and the `m_sActorName`, `Sameer Ghazi`. He has his back to the window, so 47 can climb in behind him.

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
					"x": 0.5,
					"y": 1.35,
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
					"x": 65.6,
					"y": -28.7,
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
				"[ID OF Camera South]"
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

Then make two copies that do rotate:

| Camera | Position | `z` rotation | `Rotating` |
|---|---|---|---|
| `Camera Yard` | `58.3, -33, 3.2` | `-90` | `true` |
| `Camera South` | `54, -34.3, 3.2` | `0` | `true` |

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
					"x": 65,
					"y": -30,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 3.8,
				"y": 3.8,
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
				"[ID OF Camera South]"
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

## Testing
Make a new NAVP and AIRG for the new building, redeploy, and start the mission. Walk in front of a camera in the hostile area. The game should tell you that 47 is recorded.

![security_cameras.jpg](/img/customcampaigns/security_cameras.jpg)

Then go to the security room, and erase the footage at the recorder. There should be a prompt for it.

If a camera doesn't see anything, check that the recorder is in the scene, as `HasPower` depends on it. If it looks in the wrong direction, change its `z` rotation, and leave the `RotationOffset` for the tilt.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Guards and cameras don't look twice at 47 when he wears the right clothes. On the next page, we'll add people who do.
