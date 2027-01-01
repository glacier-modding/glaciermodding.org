---
sidebar_position: 31
description: A DJ who plays music, a crowd that dances, and a way for 47 to take over
---

# A DJ Booth and a Dancing Crowd

The crowd in front of the reception needs a reason to be there. For this tutorial, we will add a DJ booth with music from the club in Berlin, a DJ, and people who dance. And when 47 wears the DJ's clothes, he can play himself.

Create a node named `DJ` in `Gameplay > Setpieces`. Everything on this page goes in there, unless it says something else.

## Adding the booth
In the `DJ` node, create an entity named `DJ Booth`:
```json
	"name": "DJ Booth",
	"factory": "[assembly:/_pro/design/setpieces/unique/setpiece_fox_unique.template?/setpiece_fox_unique_trap_lightrig_setup.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/unique/setpiece_fox_unique.template?/setpiece_fox_unique_trap_lightrig_setup.entitytemplate].pc_entityblueprint",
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
					"x": -6.5,
					"y": 25.5,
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
	},
	"events": {
		"OnEntering": {
			"SetTrue": ["[ID OF 47 Is the DJ]"]
		},
		"OnLeaving": {
			"SetFalse": ["[ID OF 47 Is the DJ]"],
			"Main": ["[ID OF DJ Music States]"],
			"BuildUpFinishedPlaying": ["[ID OF DJ Booth]"]
		},
		"OnBuildUp": {
			"DJ_Moment_Build": ["[ID OF DJ Music States]"],
			"BuildUpPlaying": ["[ID OF DJ Booth]"]
		},
		"OnClimax": {
			"DJ_Moment_Rave": ["[ID OF DJ Music States]"],
			"SetTrue": ["[ID OF Lasers]"]
		}
	},
	"subsets": {
		"AudioEmitters": [
			"fffffffffffffffe"
		]
	}
}
```

Its front is on the negative `y` side, so with a `z` rotation of `-90`, the DJ faces east, toward the crowd. This template is from Berlin. It has the table, the decks and the prompt for 47, and these pins tell us what he does there:

| Pin | When it fires |
|---|---|
| `OnEntering`, `OnLeaving` | 47 starts or stops playing. |
| `OnBuildUp` | He makes the music build up. |
| `OnClimax` | He lets it drop. |

It also wants to know when the music has done that: `BuildUpPlaying`, `BuildUpFinishedPlaying` and `ClimaxOver_ResetSetpiece`. If these aren't signaled, he can only do it once. The last one comes from the `Lasers`, which we'll add on the [Light Rig](light_rig.md) page.

`47 Is the DJ` is a value that remembers whether he's playing:
```json
	"name": "47 Is the DJ",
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

## Adding the music
The music comes from four entities:

| Entity | What it does |
|---|---|
| `DJ Speakers` | The place that the sound comes from. |
| `DJ Music` | Plays the track on the speakers. |
| `DJ Music States` | Switches between the parts of the track: the normal one, the build-up, and the drop. |
| `DJ Volume` | The track has a volume setting of its own. |

`DJ Speakers`:
```json
	"name": "DJ Speakers",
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
					"x": -5.6,
					"y": 23.5,
					"z": 2
				}
			}
		},
		"m_bUseRaycastObstruction": {
			"type": "bool",
			"value": true
		},
		"m_fAttenuationScaling": {
			"type": "float32",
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
		]
	}
}
```
`DJ Music`:
```json
	"name": "DJ Music",
	"factory": "[modules:/zmusicevententity.class].pc_entitytype",
	"blueprint": "[modules:/zmusicevententity.class].pc_entityblueprint",
	"properties": {
		"m_pMainEvent": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/sound/wwise/exportedwwisedata/events/levelspecific_music/music_fox/play_fox_techno.wwiseevent].pc_wwisebank",
				"type": "normal"
			}
		},
		"m_aEmitters": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF DJ Speakers]"],
			"postInit": true
		}
	}
}
```
`DJ Music States`:
```json
	"name": "DJ Music States",
	"factory": "[assembly:/sound/wwise/exportedwwisedata/states/levelspecific_states/fox/fox_techno_states.wwisestategroup].pc_entitytype",
	"blueprint": "[assembly:/sound/wwise/exportedwwisedata/states/levelspecific_states/fox/fox_techno_states.wwisestategroup].pc_entityblueprint",
	"properties": {
		"m_sDefaultState": {
			"type": "ZString",
			"value": "Main"
		}
	}
}
```
`DJ Volume`:
```json
	"name": "DJ Volume",
	"factory": "[modules:/zaudioparamentity.class].pc_entitytype",
	"blueprint": "[modules:/zaudioparamentity.class].pc_entityblueprint",
	"properties": {
		"m_sName": {
			"type": "ZString",
			"value": "RTPC_Fox_TechnoVol"
		},
		"m_pEmitter": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF DJ Speakers]",
			"postInit": true
		},
		"m_fValue": {
			"type": "float32",
			"value": 0
		}
	}
}
```

Then something has to start it. A `ZGameEventListenerEntity` waits for an event of the game, which is the start of the mission here:
```json
	"name": "Start the DJ Music",
	"factory": "[modules:/zgameeventlistenerentity.class].pc_entitytype",
	"blueprint": "[modules:/zgameeventlistenerentity.class].pc_entityblueprint",
	"properties": {
		"m_eEvent": {
			"type": "EGameEventType",
			"value": "GET_GameplayStart"
		}
	},
	"events": {
		"EventOccurred": {
			"Send": ["[ID OF DJ Music]"],
			"SetTrue": ["[ID OF Light Show]"]
		}
	}
}
```

The `Light Show` is for the next page, too. Leave that line out for now.

## Adding the DJ
His outfit is from the same mission. In GlacierKit, open the `outfits_fox.brick` file from the `Game content` tab, copy the `Edgy_Worker_DJ_M` node, and paste it on the `Scene` node of your `outfits_modtown.entity.json` file, as we did for the [civilians](civilians.md).

In the `NPCs` node of the scenario, create an entity named `The DJ`:
```json
	"name": "The DJ",
	"factory": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entityblueprint",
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
					"x": -6.87,
					"y": 24.2,
					"z": 0
				}
			}
		},
		"RepositoryId": {
			"type": "ZGuid",
			"value": "047bef31-022a-47c6-958b-f2a20e0a3576"
		},
		"m_OutfitRepositoryID": {
			"type": "ZGuid",
			"value": "ac636da9-fd3a-4019-816a-6333e0c4298e"
		},
		"m_nOutfitVariation": {
			"type": "int32",
			"value": 1
		},
		"m_sActorName": {
			"type": "ZString",
			"value": "Julius de Koning"
		},
		"m_nOutfitCharset": {
			"type": "int32",
			"value": 0
		},
		"m_eRequiredVoiceVariation": {
			"type": "EActorVoiceVariation",
			"value": "eAVV_FOX_DJ_M11"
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

### His professions
To know whether 47 is dressed as the DJ, we need the profession of that outfit. In the `AI > Professions` node, create an entity named `DJ Profession`:
```json
	"name": "DJ Profession",
	"factory": "[assembly:/_pro/design/actor/profession.template?/prof_edgy_worker_dj.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/profession.template?/prof_edgy_worker_dj.entitytemplate].pc_entityblueprint"
}
```

And in the `DJ` node, a condition that is true when 47 has that profession, and one that is the opposite:

`47 Is Dressed as the DJ`:
```json
	"name": "47 Is Dressed as the DJ",
	"factory": "[modules:/zherokeywordcondition.class].pc_entitytype",
	"blueprint": "[modules:/zherokeywordcondition.class].pc_entityblueprint",
	"properties": {
		"m_rRequirements": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF DJ Profession]",
			"postInit": true
		},
		"m_bShouldSubscribeItemEvents": {
			"type": "bool",
			"value": false
		}
	}
}
```
`47 Is Not Dressed as the DJ`:
```json
	"name": "47 Is Not Dressed as the DJ",
	"factory": "[modules:/zinvertedcondition.class].pc_entitytype",
	"blueprint": "[modules:/zinvertedcondition.class].pc_entityblueprint",
	"properties": {
		"m_rCondition": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 47 Is Dressed as the DJ]",
			"postInit": true
		}
	}
}
```

### His dramas
He has two. In the first one, he plays. In the `NPCs > Dramas` node, create an entity named `DJ Playing`, and in that, create the others:

`DJ Playing`:
```json
	"name": "DJ Playing",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF DJ Playing Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF 47 Is Not Dressed as the DJ]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		},
		"m_aHigherPriority": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF DJ Watching]"],
			"postInit": true
		}
	}
}
```
`DJ Playing Role`:
```json
	"name": "DJ Playing Role",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActorProvider": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF The DJ]",
			"postInit": true
		}
	}
}
```
`DJ Playing Proxy`:
```json
	"name": "DJ Playing Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF DJ Playing]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF DJ Playing Act]"]
		}
	}
}
```
`DJ Playing Act`:
```json
	"name": "DJ Playing Act",
	"factory": "[assembly:/_pro/design/actor/world/levels/s03_l03_fox.template?/act_mr_dj_stand_play_music_100cm.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/world/levels/s03_l03_fox.template?/act_mr_dj_stand_play_music_100cm.entitytemplate].pc_entityblueprint",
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
			"value": "[ID OF DJ Playing Role]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": {
				"ref": "[ID OF DJ Booth]",
				"externalScene": null,
				"exposedEntity": "NPC_ACT_POS"
			},
			"postInit": true
		}
	}
}
```

The `m_eidParent` of the act is the booth, with `NPC_ACT_POS` as the `exposedEntity`. That's the place behind the decks, so the position is `0, 0, 0`, and his hands are where they should be.

In the second one, he makes room for 47, and watches him from next to the booth:

`DJ Watching`:
```json
	"name": "DJ Watching",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituation.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aRoles": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF DJ Watching Role]"],
			"postInit": true
		},
		"m_aStartConditions": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF 47 Is Dressed as the DJ]"],
			"postInit": true
		},
		"m_bTerminateOnDone": {
			"type": "bool",
			"value": false
		}
	}
}
```
`DJ Watching Role`:
```json
	"name": "DJ Watching Role",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/role.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActorProvider": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF The DJ]",
			"postInit": true
		}
	}
}
```
`DJ Watching Proxy`:
```json
	"name": "DJ Watching Proxy",
	"factory": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/dramasystem2.template?/dramasituationproxy.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rOriginalDrama": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF DJ Watching]",
			"postInit": true
		}
	},
	"events": {
		"OnStart": {
			"Start": ["[ID OF DJ Watching Act]"]
		}
	}
}
```
`DJ Watching Act`:
```json
	"name": "DJ Watching Act",
	"factory": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armscrossed.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/acts/mr.template?/act_mr_stand_armscrossed.entitytemplate].pc_entityblueprint",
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
					"x": -6.4,
					"y": 27.2,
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
			"value": 30
		},
		"m_pActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF DJ Watching Role]",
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
			"Done": ["[ID OF DJ Watching Proxy]"]
		}
	}
}
```

As `DJ Watching` is in the `m_aHigherPriority` list of `DJ Playing`, he stops playing as soon as its condition becomes true.

![dj_booth.jpg](/img/customcampaigns/dj_booth.jpg)

## Making the crowd dance
The people of a crowd can only do what's in their animations. On the [Crowds](crowds.md) page, we've given them the ones for walking and standing. Now they get six dances.

In the `Crowd Men Animations` node, create an entity named `Crowd Men Dance A`:
```json
	"name": "Crowd Men Dance A",
	"factory": "[assembly:/templates/crowd/crowdanimlibraries_activities.template?/animlib_mr_activity_dance_rave_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/crowd/crowdanimlibraries_activities.template?/animlib_mr_activity_dance_rave_a.entitytemplate].pc_entityblueprint"
}
```

Make five copies, for `B` to `F`, and change the last letter of the template in the `factory` and the `blueprint`. Then do the same in `Crowd Women Animations`, with `animlib_crowdfemale_activity_dance_rave_a`. Add all of them to the `m_libraries` list of the node that they are in:
```json
"m_libraries": {
	"type": "TArray<SEntityTemplateReference>",
	"value": [
		"[ID OF Crowd Men Base]",
		"...",
		"[ID OF Crowd Men Dance A]",
		"[ID OF Crowd Men Dance B]"
	],
	"postInit": true
}
```

### The dance floor
The people who dance are placed by hand, so that they're in front of the booth and look at the DJ. In the `Crowds` node, create a node named `Dancers`, and in that, an entity named `Dancer 01`:
```json
	"name": "Dancer 01",
	"factory": "[assembly:/_pro/design/crowd/levels/s02_l01_flamingo.template?/crowdactivity_flamingo_1_actor.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/crowd/levels/s02_l01_flamingo.template?/crowdactivity_flamingo_1_actor.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 139.0
				},
				"position": {
					"x": -3.6,
					"y": 20.2,
					"z": 0
				}
			}
		},
		"m_rCrowd": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Reception Crowd]"
		},
		"m_eIdleGait": {
			"type": "EGait",
			"value": "eGait_Dance_Rave_A"
		},
		"m_nPriority": {
			"type": "uint8",
			"value": 10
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
| `m_rCrowd` | The crowd that the person comes from. As with the other lists of the crowd, don't add `postInit`. |
| `m_eIdleGait` | What they do there: `eGait_Dance_Rave_A` to `eGait_Dance_Rave_F`. |
| `m_nPriority` | Places with a higher number are filled first. |

Modtown has 14 of them. Make copies with other positions and dances, about one and a half meters apart. If everyone has the same dance, it looks odd.

They also need a group around them, or there's nobody to fill the places. In the `Crowds` node, create an entity named `Crowd Dance Floor`:
```json
	"name": "Crowd Dance Floor",
	"factory": "[assembly:/_pro/design/gamecore/crowd.template?/crowdgroup.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/gamecore/crowd.template?/crowdgroup.entitytemplate].pc_entityblueprint",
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
					"x": -2.2,
					"y": 23.6,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 4.6,
				"y": 9,
				"z": 3
			}
		},
		"m_nGroupSize": {
			"type": "uint32",
			"value": 14
		},
		"m_nIdleRatio": {
			"type": "float32",
			"value": 1
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

Add it to the `m_aCrowdGroupBoxes` list of the `Reception Crowd`. Then make the crowd map again, as on the [Crowds](crowds.md) page.

![dj_crowd.jpg](/img/customcampaigns/dj_crowd.jpg)

## Testing
The booth is in the way of NPCs, so make a new NAVP, AIRG and crowd map. Redeploy, and start the mission. There should be music at the reception, and people dancing to it.

Then get the clothes of the DJ, and go behind the decks. There should be a prompt to play.

## If something doesn't work
* **There's no music.** Check that `DJ Volume` has the `DJ Speakers` as its `m_pEmitter`, and that the `subsets` of the speakers are there.
* **Nobody dances.** Check that the dances are in the `m_libraries` of both the men and the women, and that the `m_rCrowd` of the dancers doesn't have `postInit`.
* **The dancers look the wrong way.** Turn them around the `z` axis. They look toward their negative `y`, like all NPCs.
* **The DJ keeps playing when 47 takes over.** Check that the profession is the one of the outfit that 47 is wearing.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
A party needs more than music. On the next page, we'll add lights.
