---
sidebar_position: 23
description: Letting 47 climb over fences, through windows and up pipes
---

# Agility

47 can't climb over something just because it's low enough. The game needs to be told where he can, with invisible entities called **guides**. For this tutorial, we will give him a way over the fence of the hostile area.

These are the guides that we'll use in Modtown:

| Guide | What 47 can do with it |
|---|---|
| `zguideledge` | Vault over a low wall, or climb and hang from a ledge. |
| `zguidewindow` | Climb through a window. |
| `zguidedrainpipe` | Climb up and down a pipe. |

## The fence
The fence that we pasted on the [Trespassing and Hostile Zones](zones.md) page is a low concrete wall with a tall fence on top of it. That's too high to climb. But in two places the panels are only half as high: on the south side at `x` 48 to 51, and on the north side at `x` 66 to 69. That's where 47 will climb over.

In the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > Gameplay` node and create an entity named `Agility`. Right-click on that, create an entity named `Fence Ledge South`, and replace everything after the `parent` field with:
```json
	"name": "Fence Ledge South",
	"factory": "[modules:/zguideledge.class].pc_entitytype",
	"blueprint": "[modules:/zguideledge.class].pc_entityblueprint",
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
					"y": -40.5,
					"z": 1.37
				}
			}
		},
		"m_vSize": {
			"type": "SVector2",
			"value": {
				"x": 2.8,
				"y": 0.25
			}
		},
		"m_bCanMountBothSides": {
			"type": "bool",
			"value": true
		},
		"m_bMountableFromBottom": {
			"type": "bool",
			"value": true
		},
		"m_bMountableFromTop": {
			"type": "bool",
			"value": true
		},
		"m_bWalkable": {
			"type": "bool",
			"value": false
		},
		"m_bCanHang": {
			"type": "bool",
			"value": false
		},
		"m_bAllowDropDown": {
			"type": "bool",
			"value": false
		},
		"m_bAllowJumpToLedgeLeft": {
			"type": "bool",
			"value": false
		},
		"m_bAllowJumpToLedgeRight": {
			"type": "bool",
			"value": false
		},
		"m_bCanStandOnLedge": {
			"type": "bool",
			"value": false
		},
		"m_bMountDismountLeft": {
			"type": "bool",
			"value": false
		},
		"m_bMountDismountRight": {
			"type": "bool",
			"value": false
		},
		"m_bGrabNPCEnabled": {
			"type": "bool",
			"value": false
		},
		"m_bKickNPCEnabled": {
			"type": "bool",
			"value": false
		},
		"m_bIllegal": {
			"type": "bool",
			"value": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

* `m_mTransform` is the middle of the ledge, at the **top** of the fence.
* `m_vSize` is how wide the ledge is (`x`), and how deep (`y`). Keep it a bit shorter than the low part, so that 47 doesn't climb through a post.
* `m_bCanMountBothSides` lets him climb over from both sides. Without it, he can get in, but not out.
* `m_bIllegal` makes it suspicious: an NPC who sees him do it reacts to it.
* The others are for longer ledges, that 47 can hang from and shimmy along.

Then make a copy named `Fence Ledge North`, with the position `67.5, -19.5, 1.37`.

Press the save button, redeploy, relaunch, and start the mission. Walk up to the low part of the fence. There should be a prompt to vault over it.

![agility_fence.jpg](/img/customcampaigns/agility_fence.jpg)

> The fence is still a wall for NPCs, as they can't use the guides. That's why the patrol keeps to its own side.

## Windows
A window works the same way. We'll need this one later, on the [Security Cameras](security_cameras.md) page, for the window in the back of the security room:
```json
	"name": "Security Room Window Ledge",
	"factory": "[modules:/zguidewindow.class].pc_entitytype",
	"blueprint": "[modules:/zguidewindow.class].pc_entityblueprint",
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
					"x": 70,
					"y": -28,
					"z": 0.83
				}
			}
		},
		"m_fWidth": {
			"type": "float32",
			"value": 1.2
		},
		"m_fDepth": {
			"type": "float32",
			"value": 0.5
		},
		"m_fHeight": {
			"type": "float32",
			"value": 1.5
		},
		"m_bPushVictim": {
			"type": "bool",
			"value": false
		},
		"m_bPacifyPushVictim": {
			"type": "bool",
			"value": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

The position is in the middle of the window sill. `m_bPushVictim` and `m_bPacifyPushVictim` say what happens when 47 pulls someone through the window from the other side: whether they are killed or knocked out.

The window must be a real opening. If there is glass in it, 47 climbs right through that.

## Pipes
A pipe takes 47 to the roof of a building. The bathroom of the [Poison](poison.md) page has one on its back wall, and a low wall around its roof, which makes it a good place for a sniper. If you want it now, copy the `Bathroom` node from the downloaded file, like the other buildings.

The pipe itself is just a prop. In this case, it's four pieces of 1.5 meters, one above the other, in `Environment > 000_Outside > Geometry > Props`. This is the lowest one:
```json
	"name": "Drainpipe 1",
	"factory": "[assembly:/_pro/environment/templates/props/pipes/pipes_tileset_a.template?/pipe_d10_steel_straight_150cm_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/pipes/pipes_tileset_a.template?/pipe_d10_steel_straight_150cm_00.entitytemplate].pc_entityblueprint",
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
					"x": 10.34,
					"y": -43.6,
					"z": 1.5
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

The position of this prop is its top end, so the lowest piece is at a height of `1.5`. Make three copies, with `3`, `4.5`, and `6` as the `z` position. That way, the pipe ends at the edge of the roof.

What makes it climbable is the `Drainpipe Climb` entity, in the `Agility` node:
```json
	"name": "Drainpipe Climb",
	"factory": "[modules:/zguidedrainpipe.class].pc_entitytype",
	"blueprint": "[modules:/zguidedrainpipe.class].pc_entityblueprint",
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
					"x": 10.34,
					"y": -43.6,
					"z": 0
				}
			}
		},
		"m_nNumSteps": {
			"type": "int32",
			"value": 8
		},
		"m_bBottomEnabled": {
			"type": "bool",
			"value": true
		},
		"m_bTopEnabled": {
			"type": "bool",
			"value": false
		},
		"m_bVisible": {
			"type": "bool",
			"value": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

* The position is the bottom of the pipe.
* The rotation says which side 47 climbs on.
* `m_nNumSteps` is the height of the climb, in steps of half a meter. 47's hands are about two meters above the last step, so for a building of 6 meters, that's `8`.
* `m_bTopEnabled` lets him get off at the top. Here it's `false`, as he goes to the ledge of the roof instead.

At the top, he jumps from the pipe to the edge of the roof:
```json
	"name": "Bathroom Roof Ledge",
	"factory": "[modules:/zguideledge.class].pc_entitytype",
	"blueprint": "[modules:/zguideledge.class].pc_entityblueprint",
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
					"x": 9.865,
					"y": -42.2,
					"z": 6
				}
			}
		},
		"m_vSize": {
			"type": "SVector2",
			"value": {
				"x": 2.2,
				"y": 1
			}
		},
		"m_bCanMountBothSides": {
			"type": "bool",
			"value": false
		},
		"m_bMountableFromBottom": {
			"type": "bool",
			"value": true
		},
		"m_bMountableFromTop": {
			"type": "bool",
			"value": true
		},
		"m_bWalkable": {
			"type": "bool",
			"value": false
		},
		"m_bCanHang": {
			"type": "bool",
			"value": true
		},
		"m_bAllowDropDown": {
			"type": "bool",
			"value": true
		},
		"m_bAllowJumpToLedgeLeft": {
			"type": "bool",
			"value": false
		},
		"m_bAllowJumpToLedgeRight": {
			"type": "bool",
			"value": false
		},
		"m_bCanStandOnLedge": {
			"type": "bool",
			"value": true
		},
		"m_bMountDismountLeft": {
			"type": "bool",
			"value": false
		},
		"m_bMountDismountRight": {
			"type": "bool",
			"value": false
		},
		"m_bGrabNPCEnabled": {
			"type": "bool",
			"value": false
		},
		"m_bKickNPCEnabled": {
			"type": "bool",
			"value": false
		},
		"m_bIllegal": {
			"type": "bool",
			"value": true
		},
		"m_bAnchorEnabled": {
			"type": "bool",
			"value": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

This is how the game's own missions make the edge of a roof that 47 can climb onto:

* The ledge is one meter deep (the `y` of `m_vSize`), with its outer side at the edge of the roof, and at the same height as the roof.
* `m_bCanHang`, `m_bCanStandOnLedge`, `m_bMountableFromTop` and `m_bMountableFromBottom` are `true`. `m_bWalkable` and `m_bCanMountBothSides` are `false`.
* It starts next to the pipe, so that he can reach it, and ends at the gap in the wall.

> Leave about a meter and a half between the pipe and the place where he climbs onto the roof. Both use the same key, and close to the pipe, he always goes back to the pipe. The game doesn't show a prompt for climbing onto the roof.

![agility_pipe.jpg](/img/customcampaigns/agility_pipe.jpg)

### The roof
The roof needs a wall that 47 can hide behind. We'll use the same concrete barriers as for the wall under the fence, made smaller with `m_PrimitiveScale`:
```json
	"name": "Roof Wall North",
	"factory": "[assembly:/_pro/environment/templates/props/covers/concrete_barriers_a.template?/concrete_barrier_c_00.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/covers/concrete_barriers_a.template?/concrete_barrier_c_00.entitytemplate].pc_entityblueprint",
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
					"y": -39.84,
					"z": 6
				}
			}
		},
		"m_PrimitiveScale": {
			"type": "SVector3",
			"value": {
				"x": 1.507,
				"y": 0.5,
				"z": 0.9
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

| Wall | Position | `z` rotation | `x` scale |
|---|---|---|---|
| `Roof Wall North` | `8, -39.84, 6` | `0` | `1.507` |
| `Roof Wall South` | `8, -44.16, 6` | `0` | `1.507` |
| `Roof Wall West` | `5.84, -42, 6` | `90` | `1.373` |
| `Roof Wall East 1` | `10.16, -43.36, 6` | `90` | `0.467` |
| `Roof Wall East 2` | `10.16, -40.64, 6` | `90` | `0.467` |

The east side has two short ones, with a gap between them, where 47 climbs onto the roof.

From up there, 47 can see the way that Super Targetman walks. The guards face other ways most of the time, except for the one on patrol, who looks in this direction now and then.

![agility_roof.jpg](/img/customcampaigns/agility_roof.jpg)

## If there's no prompt
* Check the direction. Turn the guide by 90 or 180 degrees around the `z` axis.
* Check the height. For a ledge, it's the top of the wall, not the floor.
* Check that there is enough room to stand on both sides.
* Check that the area on the other side is on the NAVP. 47 only climbs to places where he can walk.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
47 can get in now, but he's easy to see once he's there. On the next page, we'll give him something to hide behind.
