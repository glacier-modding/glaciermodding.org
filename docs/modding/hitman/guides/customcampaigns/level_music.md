---
sidebar_position: 40
description: Background music that changes with what happens in the mission
---

# Adding Level Music

Every mission of the game has music that reacts to the player. It's calm while 47 looks around, and it gets louder when the guards hunt him. For this tutorial, we will use the music of Sapienza for Modtown.

## How it works
You don't have to react to anything yourself. The game has an entity for this, the **music collector**. It watches what happens in the mission, such as trespassing, being hunted, a fight, or a dead target, and switches to the part of the music that fits.

All that it needs to know is which music to play, and when to start.

## Adding the collector
In the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > Sounds > Music` node and create an entity named `Level Music`. In that, create an entity named `Level Music Collector`:
```json
	"name": "Level Music Collector",
	"factory": "[assembly:/templates/sound/musiccontrollers.template?/musiccore_collector_v3.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/sound/musiccontrollers.template?/musiccore_collector_v3.entitytemplate].pc_entityblueprint",
	"properties": {
		"Composition_Vol": {
			"type": "float32",
			"value": -4
		},
		"Composition_PlayEvent": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/sound/wwise/exportedwwisedata/events/ingame_music_event/musiccore_discretecompositions/play_composition_08_niels02.wwiseevent].pc_wwisebank",
				"type": "normal"
			}
		},
		"ProceduralMoment_PlayEvent": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/sound/wwise/exportedwwisedata/events/ingame_music_event/musiccore_v3_events/moments_discretecompositions/c02/play_c02_moment.wwiseevent].pc_wwisebank",
				"type": "normal"
			}
		},
		"ProceduralMoment_StopEvent": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/sound/wwise/exportedwwisedata/events/ingame_music_event/musiccore_v3_events/moments_discretecompositions/c02/mtl_c02_stop_moment.wwiseevent].pc_wwisebank",
				"type": "normal"
			}
		},
		"ExitPoint_VolumeBoxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Motorcycle Exit Music]",
				"[ID OF Jump Exit Music]"
			],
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
| `Composition_PlayEvent` | The music. This is the one of Sapienza. |
| `Composition_Vol` | How loud it is. `0` is the normal volume, and lower numbers are quieter. |
| `ProceduralMoment_PlayEvent`, `ProceduralMoment_StopEvent` | Short pieces for special moments. Use the ones that belong to the same composition. |
| `ExitPoint_VolumeBoxes` | The areas around the exits. Once the targets are dead, the music changes when 47 gets close to one. |

To use the music of another mission, search for `play_composition` in the `Game content` tab of GlacierKit.

### Using your own music
Instead of the music of the game, you can use a file of your own. It doesn't react to what happens, and plays the same from the start of the mission to its end.

1. In Hitman Campaign Editor, go to `Media`, then `Music`, and click `Add music`. Choose your file, and click `Save`.
2. Click on the ID next to `Start` to copy it.
3. In GlacierKit, replace the ID of `Composition_PlayEvent` with it.

![editor_music.jpg](/img/customcampaigns/editor_music.jpg)

`ProceduralMoment_PlayEvent` still belongs to the music of Sapienza, so you may hear pieces of it in special moments. The [Music](/docs/modding/hitman/tools/hitman_campaign_editor/tutorials/music) tutorial has more about the formats that you can use.

### The exits
Create a box for each exit in the `Level Music Collector` node:

`Motorcycle Exit Music`:
```json
	"name": "Motorcycle Exit Music",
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
					"x": -10,
					"y": 13,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 8,
				"y": 5,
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
`Jump Exit Music`:
```json
	"name": "Jump Exit Music",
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
					"x": 26,
					"y": 30.5,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 8,
				"y": 5,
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

The collector starts by itself when the mission does, so you don't have to signal anything.

## Music for the intro
The collector only begins when the player gets control. During the [intro](sequences.md), it's silent. The game has separate pieces for that: one that plays under the cutscene, and one that leads from there into the level music. Each composition has its own, with `intropart` in the name.

In the `Level Music` node, create these entities.

`Intro Music`:
```json
	"name": "Intro Music",
	"factory": "[assembly:/templates/sound/musiccontrollers.template?/musiccore_customplugin.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/sound/musiccontrollers.template?/musiccore_customplugin.entitytemplate].pc_entityblueprint",
	"properties": {
		"CustomEventStart": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/sound/wwise/exportedwwisedata/events/ingame_music_event/musiccore_customcues/composition_08_niels02/play_cc_intropart1_01.wwiseevent].pc_wwisebank",
				"type": "normal"
			}
		},
		"m_fTransitionTime": {
			"type": "float32",
			"value": 1
		}
	},
	"subsets": {
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```
`Intro Music Ends`:
```json
	"name": "Intro Music Ends",
	"factory": "[assembly:/templates/sound/musiccontrollers.template?/musiccore_customplugin.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/sound/musiccontrollers.template?/musiccore_customplugin.entitytemplate].pc_entityblueprint",
	"properties": {
		"CustomEventStart": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/sound/wwise/exportedwwisedata/events/ingame_music_event/musiccore_customcues/composition_08_niels02/play_cc_intropart2_01.wwiseevent].pc_wwisebank",
				"type": "normal"
			}
		},
		"m_fTransitionTime": {
			"type": "float32",
			"value": 10
		},
		"UseTimerInsteadOfCueEnded": {
			"type": "bool",
			"value": true
		},
		"Timer_ScoreFadeIn": {
			"type": "int32",
			"value": 15000
		}
	},
	"subsets": {
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```
`Intro Is Playing`:
```json
	"name": "Intro Is Playing",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_bValue": {
			"type": "bool",
			"value": false
		}
	},
	"events": {
		"OnFalse": {
			"Play_CustomEventStop": ["[ID OF Intro Music]"],
			"Play_CustomEventStart": ["[ID OF Intro Music Ends]"]
		}
	}
}
```
`The Intro Starts`:
```json
	"name": "The Intro Starts",
	"factory": "[modules:/zgameeventlistenerentity.class].pc_entitytype",
	"blueprint": "[modules:/zgameeventlistenerentity.class].pc_entityblueprint",
	"properties": {
		"m_eEvent": {
			"type": "EGameEventType",
			"value": "GET_IntroCutStart"
		}
	},
	"events": {
		"EventOccurred": {
			"Play_CustomEventStart": ["[ID OF Intro Music]"],
			"SetTrue": ["[ID OF Intro Is Playing]"]
		}
	}
}
```
`The Intro Ends`:
```json
	"name": "The Intro Ends",
	"factory": "[modules:/zgameeventlistenerentity.class].pc_entitytype",
	"blueprint": "[modules:/zgameeventlistenerentity.class].pc_entityblueprint",
	"properties": {
		"m_eEvent": {
			"type": "EGameEventType",
			"value": "GET_IntroCutEnd"
		}
	},
	"events": {
		"EventOccurred": {
			"SetFalse": ["[ID OF Intro Is Playing]"]
		}
	}
}
```

The listeners wait for the start and the end of the intro. The value between them makes sure that `Intro Music Ends` only plays after an intro, and not when the player restarts the mission without one.

## Making room for other music
There are two places with music of their own: the [DJ booth](dj_booth.md), and the [projector](security_cameras.md) in the security room. Two songs at once sound terrible, so the level music has to be quiet there.

First, create two values in the `Level Music` node:

`47 Hears the DJ`:
```json
	"name": "47 Hears the DJ",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_bValue": {
			"type": "bool",
			"value": false
		}
	}
}
```
`47 Hears the Projector`:
```json
	"name": "47 Hears the Projector",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_bValue": {
			"type": "bool",
			"value": false
		}
	}
}
```

And `Music Muter`, which turns the music down as long as any of them is true:
```json
	"name": "Music Muter",
	"factory": "[assembly:/templates/sound/musiccontrollers.template?/musicmuter_groupmuting.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/sound/musiccontrollers.template?/musicmuter_groupmuting.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aValues": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF 47 Hears the DJ]",
				"[ID OF 47 Hears the Projector]",
				{
					"ref": "[ID OF Intro Music]",
					"externalScene": null,
					"exposedEntity": "ValueBool_Basic_CustomCue_FadeActivated"
				},
				{
					"ref": "[ID OF Intro Music Ends]",
					"externalScene": null,
					"exposedEntity": "ValueBool_Basic_CustomCue_FadeActivated"
				}
			],
			"postInit": true
		}
	}
}
```

Now each place needs a trigger volume. This is the one for the DJ, with its box in it:

`47 near the DJ`:
```json
	"name": "47 near the DJ",
	"factory": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF 47 near the DJ Box]"],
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
			"SetTrue": ["[ID OF 47 Hears the DJ]"]
		},
		"OnFalse": {
			"SetFalse": ["[ID OF 47 Hears the DJ]"]
		}
	}
}
```
`47 near the DJ Box`:
```json
	"name": "47 near the DJ Box",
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
					"x": -2,
					"y": 24,
					"z": 3
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 18,
				"y": 18,
				"z": 8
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

The one for the projector is the same, with other names, and this box:
```json
	"name": "47 near the Projector Box",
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
					"z": 2
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 8,
				"y": 8,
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

Make the box as big as the area where you can hear the other music well.

## Testing
Redeploy, and start the mission. There should be quiet music from the beginning, already during the intro. Then try these:

| Do this | What should happen |
|---|---|
| Walk into the hostile area | The music gets tense. |
| Let a guard see you there | It gets loud and fast. |
| Hide until they stop searching | It calms down again. |
| Walk up to the DJ | It fades out, and you only hear the DJ. |

* **There's no music.** Check the music volume in the options of the game, and that the `subsets` of the collector are there.
* **There's only music after the intro.** Check the two listeners, and that `m_eEvent` is `GET_IntroCutStart` for the first one.
* **It never changes.** Check that you've used the `musiccore_collector_v3` template, and not only played the composition.
* **It never comes back after the DJ.** Check the `OnFalse` event of the trigger.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Now Modtown sounds like a real mission. On the next page, we'll add the last thing that's missing on the screen: the minimap.
