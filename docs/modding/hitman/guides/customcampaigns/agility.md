---
sidebar_position: 23
description: Letting 47 climb over fences, through windows, up pipes and onto ledges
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
					"x": -16.6,
					"y": 22.66,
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
					"z": 180
				},
				"position": {
					"x": -16.6,
					"y": 22.66,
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
					"z": 180
				},
				"position": {
					"x": -15.2,
					"y": 23.135,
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
					"x": -15,
					"y": 27.16,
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
| `Roof Wall North` | `-15, 27.16, 6` | `0` | `1.507` |
| `Roof Wall West` | `-17.16, 25, 6` | `90` | `1.373` |
| `Roof Wall East` | `-12.84, 25, 6` | `90` | `1.373` |
| `Roof Wall South 1` | `-16.46, 22.84, 6` | `0` | `0.533` |
| `Roof Wall South 2` | `-13.54, 22.84, 6` | `0` | `0.533` |

The south side has two short ones, with a gap between them, where 47 climbs onto the roof.

From up there, 47 looks out over the square, where Super Targetman comes by on his way through the town.

![agility_roof.jpg](/img/customcampaigns/agility_roof.jpg)

## The steps and ledges of the town
The ground of Modtown has different heights, and its steps look like 47 could get up there. So let's allow that. This is the guide for one side of the lowest step, in a new `Level Ledges` node in `Agility`:
```json
	"name": "Step 1 West",
	"factory": "[modules:/zguideledge.class].pc_entitytype",
	"blueprint": "[modules:/zguideledge.class].pc_entityblueprint",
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
					"x": 21.135,
					"y": 15.5,
					"z": 1
				}
			}
		},
		"m_vSize": {
			"type": "SVector2",
			"value": {
				"x": 10.6,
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
			"value": false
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
			"value": false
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

As with the roof, the guide is one meter deep, and its outer side is at the edge. The outer side is its positive `y`, so the `z` rotation is `-90` for an edge on the west side, `0` for the north, `90` for the east, and `180` for the south. These are the others:

| Ledge | Position | `z` rotation | Width |
|---|---|---|---|
| `Step 1 North A` | `23.2, 20.865, 1` | `0` | `4` |
| `Step 1 North B` | `33.2, 20.865, 1` | `0` | `9.2` |
| `Step 2 North` | `29.5, 9.865, 2` | `0` | `16.4` |
| `Step 2 West` | `21.135, 0, 2` | `-90` | `19.4` |
| `Step 3 West` | `38.135, 0, 3` | `-90` | `19.4` |
| `Step 4 West` | `47.135, 0, 4` | `-90` | `19.4` |

Leave a gap in the guides where there is a slope or a stair, like the one between `Step 1 North A` and `Step 1 North B`. Otherwise, 47 gets a prompt where he can simply walk.

![level_step.jpg](/img/customcampaigns/level_step.jpg)

These guides work in both directions. With `m_bAllowDropDown`, `m_bCanStandOnLedge` and `m_bAnchorEnabled` set to `true`, 47 gets a prompt to drop down when he stands at the edge. Without them, he can get up there, but has to walk around to get down again.

![level_drop.jpg](/img/customcampaigns/level_drop.jpg)

### Hanging from a ledge
On the other sides, the town ends with a drop of three or four meters. That's too high to vault, but 47 can hang from the edge, move along it, and wait there until nobody is looking:
```json
	"name": "Ledge 4 East",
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
					"x": 66.865,
					"y": 0,
					"z": 4
				}
			}
		},
		"m_vSize": {
			"type": "SVector2",
			"value": {
				"x": 19.4,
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
			"value": false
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

| Ledge | Position | `z` rotation | Width |
|---|---|---|---|
| `Ledge 3 South` | `42.5, -9.865, 3` | `180` | `8.4` |
| `Ledge 4 South` | `57, -9.865, 4` | `180` | `19.4` |

These settings belong together. If one of them is missing, there is no prompt to climb down from the top:

| Property | What it does |
|---|---|
| `m_bCanHang` | 47 can hang from it. |
| `m_bCanStandOnLedge` | He can stand on it, and climb down from there. |
| `m_bAllowDropDown` | He can let go, and land on the ground below. |
| `m_bAnchorEnabled` | The game can use it as a place to start hanging from. |
| `m_bMountableFromBottom`, `m_bMountableFromTop` | He can get onto it from below and from above. |

![level_ledge.jpg](/img/customcampaigns/level_ledge.jpg)

### The tower
The tower is 19 meters high. It works like the bathroom: a pipe, a ledge next to it, and a low wall around the roof with a gap. Put them all in a `Tower` node in `Gameplay`.

The pipe stands on the second step, on the north side of the tower, so 47 can climb it without going near the hostile area. It has 11 pieces of 1.5 meters, with the same template as before. They're at `32.35, -9.66`, and go from a height of `3` to `18`. This is the guide:
```json
	"name": "Tower Pipe Climb",
	"factory": "[modules:/zguidedrainpipe.class].pc_entitytype",
	"blueprint": "[modules:/zguidedrainpipe.class].pc_entityblueprint",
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
					"x": 32.35,
					"y": -9.66,
					"z": 2
				}
			}
		},
		"m_nNumSteps": {
			"type": "int32",
			"value": 30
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

From the step at 2 meters to the roof at 19, it's 17 meters, so `m_nNumSteps` is `30`. At the top, 47 first reaches for the ledge next to the pipe. He has to shimmy to the middle of the gap before he can climb onto the roof. And this is the ledge at the top:
```json
	"name": "Tower Ledge",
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
					"x": 33.75,
					"y": -10.135,
					"z": 19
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

![tower_pipe.jpg](/img/customcampaigns/tower_pipe.jpg)

Put some barriers and cover planes around the edge of the roof, and there's a place for a sniper, with a view of the whole town. We'll use it on the [Starting Locations](starting_locations.md) page.

## If there's no prompt
* Check the direction. Turn the guide by 90 or 180 degrees around the `z` axis.
* Check the height. For a ledge, it's the top of the wall, not the floor.
* Check that there is enough room to stand on both sides.
* Check that the area on the other side is on the NAVP. 47 only climbs to places where he can walk.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
47 can get in now, but he's easy to see once he's there. On the next page, we'll give him something to hide behind.
