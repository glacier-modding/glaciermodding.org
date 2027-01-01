---
sidebar_position: 39
description: Ending the mission with a cutscene, and moving a vehicle along a path
---

# Exit Cutscenes

When 47 leaves in one of the game's missions, we see him go. For this tutorial, we will do that for both of our exits:

* At the normal exit, he steps off the edge of the town. It's the animation of the secret exit in New York, where he jumps out of the window.
* With the motorcycle, he rides off the edge, and falls into the sea.

![exit_jump.jpg](/img/customcampaigns/exit_jump.jpg)

This page builds on [Adding an Intro Sequence](sequences.md), which explains what a sequence is made of.

## How an exit cutscene works
An exit normally ends the mission at once. It has a setting that makes it wait: `Manual_Exit_Trigger_Needed`. With it, this happens:

1. 47 uses the exit, and its `Exit` pin fires.
2. That signals `Play` of a **sequence director**, which plays our sequence.
3. When the sequence is over, `OnStop` of the director fires.
4. That signals `Trigger` of the exit, and the mission ends.

If the `Trigger` pin is never signaled, the mission never ends. So always connect both ends.

## Adding the sequences
Download the [seq_modtown_exits.entity.json](/files/customcampaigns/seq_modtown_exits.entity.json) file, and save it outside of your mod folder, as we only need it to copy from. Open it in GlacierKit.

Copy the `SEQ_Exit_Jump Origin` node with `Clipboard > Copy`, and paste it into the `CutScenes` node of `scenario_modtown.entity.json` with `Clipboard > Paste`. Then do the same with `SEQ_Exit_Motorcycle Origin`.

The sequences don't know our 47 yet. In the pasted nodes, click on `EntityTrack_47 Jumping` and on `EntityTrack_47 Riding`, and set the `m_targetEntity` of both to the id of the `Agent47_Default` entity:
```json
"m_targetEntity": {
	"type": "SEntityTemplateReference",
	"value": "[ID OF Agent47_Default]",
	"postInit": true
}
```

And in `EntityTrack_Motorcycle`, to the id of the `Motorcycle` entity in the `Props` node:
```json
"m_targetEntity": {
	"type": "SEntityTemplateReference",
	"value": "[ID OF Motorcycle]",
	"postInit": true
}
```

The `47 On The Motorcycle Item` node needs it as well, in `m_pEntity`.

## Stepping off the edge
Until now, our exit was in the middle of the town. For the jump, it has to be at the edge. Click on the `Gameplay > Exit locations > Exit` node, and set its position to `26, 32.2, 0`.

Add this to its `properties`, as this kind of exit doesn't wait on its own:
```json
"Manual_Exit_Trigger_Needed": {
	"type": "bool",
	"value": true
}
```

Then replace its `events` with:
```json
"events": {
	"Exit": {
		"Play": ["[ID OF Jump Exit Director]"]
	}
}
```

Finally, click on the pasted `Jump Exit Director` node, and add the way back:
```json
"events": {
	"OnStop": {
		"Trigger": ["[ID OF Exit]"]
	}
}
```

### How it works
The animation of New York is almost 12 seconds long. At first 47 climbs onto the windowsill, and we don't have a window. So we only use its end, with two settings of the `SEQ_Exit_Jump` node:

| Setting | Value | Why |
|---|---|---|
| `m_startTime` | 5.2 seconds | The sequence starts at this time instead of at 0. 47 is already standing up then. |
| Position of `SEQ_Exit_Jump Origin` | 1.16 meters below the ground | In New York he stands on the windowsill at this point. This puts his feet on our ground instead. |

| Item | Time | What it does |
|---|---|---|
| `47 Steps Off` | until 8.7 seconds | Moves 47 the way the animation says. Its `m_eCoordinateSpace` is `CSPACE_SEQUENCE_ORIGIN`, so it starts from the origin of the sequence. |
| `47 Falls` | 8.7 to 10.7 seconds | The animation ends in the air, so curves take over, and he falls faster and faster. |

To use it at another edge, move and rotate the `SEQ_Exit_Jump Origin` node. The two cameras, `Cam_Edge` and `Cam_Down`, aren't connected to it, so move them as well.

## Riding off the edge
![exit_motorcycle.jpg](/img/customcampaigns/exit_motorcycle.jpg)

The motorcycle has to stand at the start of its path, and be allowed to leave its room. The `Motorcycle` entity from the [Starting Locations, Exits and Stashes](starting_locations.md) page is already set up for that: `ROOM_DYNAMIC` in `m_eRoomBehaviour` is what lets it move.

Click on the `Motorcycle Exit` node, and change `Manual_Exit_Trigger_Needed` to `true`. Then add this after its `properties`:
```json
"events": {
	"Exit": {
		"Play": ["[ID OF Motorcycle Exit Director]"]
	}
}
```

And in the pasted `Motorcycle Exit Director` node:
```json
"events": {
	"OnStop": {
		"Trigger": ["[ID OF Motorcycle Exit]"]
	}
}
```

Redeploy, relaunch, and try both exits.

### A path for a vehicle
A vehicle in a sequence doesn't drive by itself. It follows a path that we draw with points. The game does the same in its motorcycle exits.

There are four kinds of entities:

| Entity | What it does |
|---|---|
| `Motorcycle Trajectory` | The track that moves the motorcycle. |
| `Motorcycle Path` | The item on that track. It says when the path starts, and how long it takes. |
| `Motorcycle Spline` | The path, with a list of its points in order. |
| `Path Point 1`, `Path Point 2`, ... | Where the vehicle is at a certain time. |

The item on the track points to the path. In `CSPACE_SEQUENCE_ORIGIN`, the positions count from the origin of the sequence, which is at `0, 0, 0` here, so they're the same as the positions in the scene:
```json
	"name": "Motorcycle Path",
	"factory": "[modules:/zbeziersplinetrajectorysource.class].pc_entitytype",
	"blueprint": "[modules:/zbeziersplinetrajectorysource.class].pc_entityblueprint",
	"properties": {
		"m_startTime": {
			"type": "ZGameTime",
			"value": {
				"m_nTicks": 0
			}
		},
		"m_duration": {
			"type": "ZGameTime",
			"value": {
				"m_nTicks": 5033165
			}
		},
		"m_rSpline": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Motorcycle Spline]",
			"postInit": true
		},
		"m_eCoordinateSpace": {
			"type": "ECoordinateSpace",
			"value": "CSPACE_SEQUENCE_ORIGIN"
		}
	}
}
```

The path has the list of points. With `m_bUseControlPointTime`, each point has its own time:
```json
	"name": "Motorcycle Spline",
	"factory": "[modules:/zsplineentity.class].pc_entitytype",
	"blueprint": "[modules:/zsplineentity.class].pc_entityblueprint",
	"properties": {
		"m_bUseControlPointTime": {
			"type": "bool",
			"value": true
		},
		"m_aControlPointEntities": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Path Point 1]",
				"[ID OF Path Point 2]",
				"[ID OF Path Point 3]",
				"[ID OF Path Point 4]",
				"[ID OF Path Point 5]",
				"[ID OF Path Point 6]"
			],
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

And this is one of the points, the one at the edge:
```json
	"name": "Path Point 3",
	"factory": "[modules:/zsplinecontrolpointentity.class].pc_entitytype",
	"blueprint": "[modules:/zsplinecontrolpointentity.class].pc_entityblueprint",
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
					"x": -10,
					"y": 33,
					"z": 0
				}
			}
		},
		"m_fTime": {
			"type": "float32",
			"value": 2.58
		},
		"m_vVelocityIn": {
			"type": "SVector3",
			"value": {
				"x": 0,
				"y": -15.5,
				"z": 0.0
			}
		},
		"m_vVelocityOut": {
			"type": "SVector3",
			"value": {
				"x": 0,
				"y": -15.5,
				"z": 0.0
			}
		},
		"m_eContinuity": {
			"type": "EContinuity",
			"value": "C2"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

| Property | What it does |
|---|---|
| `m_mTransform` | The position, and which way the vehicle faces there. It drives toward `-Y`, so with `180` for `z` it faces `+Y`. The `x` tilts it. |
| `m_fTime` | When it's there, in seconds after the start of the path. |
| `m_vVelocityIn`, `m_vVelocityOut` | How fast it is when it arrives and when it leaves, in meters per second. This is from the vehicle's point of view, so forward is a negative `y`. |
| `m_eContinuity` | `C2` makes it go through the point smoothly. |

These are all of the points of our path:

| Point | Time | `y` | `z` | Tilt | What happens |
|---|---|---|---|---|---|
| 1 | 0 s | 13 | 0 | 0 | Standing still |
| 2 | 1 s | 16 | 0 | 0 | Speeding up |
| 3 | 2.58 s | 33 | 0 | 0 | Off the edge, at 15.5 m/s |
| 4 | 3.4 s | 45.7 | -3.3 | -15 | Falling, and tipping forward |
| 5 | 4.1 s | 56.6 | -11.3 | -32 |  |
| 6 | 4.8 s | 67.4 | -24.1 | -48 | Out of sight |

To make a path of your own:

1. Put the first point where the vehicle stands, and the last one where it should end up.
2. Add points where it turns or changes its speed. Fewer points give a smoother ride.
3. Make the times fit the distances. If it goes 10 meters in 1 second, it drives 10 m/s, so use about that for the velocities. If the velocities and the times don't fit together, the vehicle speeds up and slows down between the points.
4. Create an entity for each point, and list them in order in `m_aControlPointEntities`.

### Putting 47 on it
47 has three tracks:

| Track | What it does |
|---|---|
| `47 On The Motorcycle` | A property track, which changes a property of an entity during the sequence. It sets the `m_eidParent` of 47 to the motorcycle, so that he moves along with it. |
| `47 Seat` | Where he sits. The position is relative to the motorcycle now. |
| `47 Riding Animation` | An animation in which he rides a motorcycle. |

The animation has to fit the vehicle, or his hands aren't where the handlebar is. The ones in the game were made for other motorcycles, so we use one that was made for this one. Download these two files, and save them to a new `modland/Animations` folder:

* [00F4A9B57E758DE4.MJBA](/files/customcampaigns/00F4A9B57E758DE4.MJBA)
* [00F4A9B57E758DE4.MJBA.metadata.json](/files/customcampaigns/00F4A9B57E758DE4.MJBA.metadata.json)

The name is the hash of its path, which is the one in the `47 Riding Animation Item` node:
```
[assembly:/animations/hitman_campaign_demo/47_motorcycle_ride.mjba].pc_mjba
```
In this animation, the motorcycle is at `0, 0, 0`, so all curves of `47 Seat Item` are `0`. If you use one of the game's animations instead, 47 may be far above the ground, or beside the vehicle. Then change those curves until he sits right.

The same works for passengers of a car, or for someone on a boat.

## If it doesn't work
* If the mission doesn't end, check the `OnStop` event of the director.
* If the mission ends without a cutscene, check `Manual_Exit_Trigger_Needed` and the `Exit` event of the exit.
* If 47 stands on the motorcycle with his arms out, the animation is missing. Check the name of the `MJBA` file, and that its metadata file is next to it.
* If 47 stays where he is, check the `m_targetEntity` of his `EntityTrack` node.
* If the motorcycle disappears on the way, check that its `m_eRoomBehaviour` is `ROOM_DYNAMIC`, and that its parent is the `Scene`.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
The mission has a beginning and an end now. But it's very quiet in between. On the next page, we'll add some music.
