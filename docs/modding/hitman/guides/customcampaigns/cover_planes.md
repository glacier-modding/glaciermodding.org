---
sidebar_position: 24
description: Walls and objects that 47 can take cover behind
---

# Cover Planes

47 can take cover behind a wall or an object. Like climbing, this only works where the game is told that it can, with an entity called a **cover plane**. For this tutorial, we will put some barriers around the hostile area, and let 47 take cover at them.

## Adding a barrier
In the `scenario_modtown.entity.json` file, right-click on the `Environment > 000_Outside > Geometry > Props` node and create an entity named `Barrier 1`:
```json
	"name": "Barrier 1",
	"factory": "[assembly:/_pro/environment/templates/levels/seagull/seagul_asset_reuse_a.template?/concrete_barrier_a_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/levels/seagull/seagul_asset_reuse_a.template?/concrete_barrier_a_00.entitytemplate].pc_entityblueprint",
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
					"x": 49.5,
					"y": -43.5,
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

It's right next to the low part of the fence. Then make these copies:

| Barrier | Position | `z` rotation | Where it is |
|---|---|---|---|
| `Barrier 2` | `50, -36.3, 0` | `0` | Inside the fence, behind the guardhouse |
| `Barrier 3` | `68, -23.6, 0` | `0` | Inside the fence, at the low part in the north |
| `Barrier 4` | `23, -37, 0` | `90` | On the way to the hostile area |

## Adding the cover planes
Right-click on the `Gameplay` node and create an entity named `Cover Planes`. In that, create an entity named `Barrier 1 Cover Front`:
```json
	"name": "Barrier 1 Cover Front",
	"factory": "[modules:/zcoverplane.class].pc_entitytype",
	"blueprint": "[modules:/zcoverplane.class].pc_entityblueprint",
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
					"x": 0,
					"y": -0.36,
					"z": 0
				}
			}
		},
		"m_fCoverLength": {
			"type": "float32",
			"value": 3
		},
		"m_fCoverDepth": {
			"type": "float32",
			"value": 0
		},
		"m_eCoverType": {
			"type": "ZCoverPlane.ECoverType",
			"value": "eCoverOnly"
		},
		"m_eCoverSize": {
			"type": "ZCoverPlane.ECoverSize",
			"value": "eLowCover"
		},
		"m_bCornerLeftEnabled": {
			"type": "bool",
			"value": true
		},
		"m_bCornerRightEnabled": {
			"type": "bool",
			"value": true
		},
		"m_bNPCUseCover": {
			"type": "bool",
			"value": true
		},
		"m_bNPCShootOverCover": {
			"type": "bool",
			"value": true
		},
		"m_bWindowCover": {
			"type": "bool",
			"value": false
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Barrier 1]",
			"postInit": true
		}
	}
}
```

A cover plane has two sides, but only works on one of them: 47 stands on the side that its **`y` axis** points to. So with a `z` rotation of `0`, he stands on the side with the higher `y`, and with `180`, on the side with the lower one.

As its `m_eidParent` is the barrier, the position is relative to it. This one is on the front of the barrier. For the other side, make a copy named `Barrier 1 Cover Back`, with the position `0, 0.36, 0` and a `z` rotation of `0`.

| Property | What it does |
|---|---|
| `m_fCoverLength` | The length in meters. Make it as long as the object. |
| `m_eCoverSize` | `eLowCover` for something that 47 crouches behind, `eHighCover` for a wall that he stands against. |
| `m_bCornerLeftEnabled`, `m_bCornerRightEnabled` | Whether he can go around the corner on that side, and shoot from it. |
| `m_bNPCUseCover`, `m_bNPCShootOverCover` | Whether guards can use it in a fight. |

Do the same for the other barriers. The positions stay the same, as they are relative to each barrier. Only the names and the `m_eidParent` are different.

> For a cover plane without an object, such as one on the wall of a building, use the scene as the `m_eidParent` (`fffffffffffffffe`), and positions in the scene.

If you've made the roof of the bathroom, add two cover planes for its wall. They look over the way that Super Targetman walks:
```json
	"name": "Roof Cover North",
	"factory": "[modules:/zcoverplane.class].pc_entitytype",
	"blueprint": "[modules:/zcoverplane.class].pc_entityblueprint",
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
					"x": 8,
					"y": -39.95,
					"z": 6
				}
			}
		},
		"m_fCoverLength": {
			"type": "float32",
			"value": 4
		},
		"m_fCoverDepth": {
			"type": "float32",
			"value": 0
		},
		"m_eCoverType": {
			"type": "ZCoverPlane.ECoverType",
			"value": "eCoverOnly"
		},
		"m_eCoverSize": {
			"type": "ZCoverPlane.ECoverSize",
			"value": "eLowCover"
		},
		"m_bCornerLeftEnabled": {
			"type": "bool",
			"value": true
		},
		"m_bCornerRightEnabled": {
			"type": "bool",
			"value": true
		},
		"m_bNPCUseCover": {
			"type": "bool",
			"value": true
		},
		"m_bNPCShootOverCover": {
			"type": "bool",
			"value": true
		},
		"m_bWindowCover": {
			"type": "bool",
			"value": false
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```
```json
	"name": "Roof Cover East",
	"factory": "[modules:/zcoverplane.class].pc_entitytype",
	"blueprint": "[modules:/zcoverplane.class].pc_entityblueprint",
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
					"x": 10.05,
					"y": -40.64,
					"z": 6
				}
			}
		},
		"m_fCoverLength": {
			"type": "float32",
			"value": 1.4
		},
		"m_fCoverDepth": {
			"type": "float32",
			"value": 0
		},
		"m_eCoverType": {
			"type": "ZCoverPlane.ECoverType",
			"value": "eCoverOnly"
		},
		"m_eCoverSize": {
			"type": "ZCoverPlane.ECoverSize",
			"value": "eLowCover"
		},
		"m_bCornerLeftEnabled": {
			"type": "bool",
			"value": true
		},
		"m_bCornerRightEnabled": {
			"type": "bool",
			"value": true
		},
		"m_bNPCUseCover": {
			"type": "bool",
			"value": true
		},
		"m_bNPCShootOverCover": {
			"type": "bool",
			"value": true
		},
		"m_bWindowCover": {
			"type": "bool",
			"value": false
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

## Testing
The barriers are in the way of NPCs, so make a new NAVP and AIRG first. Then redeploy, and start the mission. Walk up to a barrier. There should be a prompt to take cover.

![cover_planes.jpg](/img/customcampaigns/cover_planes.jpg)

If 47 takes cover on the wrong side, or inside of the barrier, turn the cover plane around by 180 degrees. If there is no prompt, check that the position isn't too far from the surface, and that the floor in front of it is on the NAVP.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
The way in is clear now, so the guards need some help. On the next page, we'll give them security cameras.
