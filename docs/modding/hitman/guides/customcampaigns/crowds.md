---
sidebar_position: 30
description: Filling a place with a crowd of people
---

# Crowds

Every NPC that we've made so far has a name, a routine, and a mind of their own. That's too much work for a busy street, and too much for the game, too. For that, there are **crowds**: a lot of simple people, who the game makes and moves around by itself. For this tutorial, we will put a crowd in front of the reception.

People in a crowd are different from other NPCs:

* They walk around in their area, stand and talk, and panic when they see something bad.
* They can't be targets, and they don't have a repository entry.
* 47 can blend in with them, so guards lose sight of him. This doesn't work by itself: we have to say where.

## What a crowd is made of

| Entity | What it does |
|---|---|
| Crowd | The area where the crowd can be. It combines all the others. |
| Crowd group | A smaller area, with the number of people in it. |
| Crowd people | What the people look like. The game makes as many copies of them as it needs. |
| Animations | How they move. Men and women have different ones. |
| Crowd map | A `CRMD` file, which says where in the area they can walk. NavKit makes it. |

## Adding the animations
In the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > NPCs` node and create an entity named `Crowds`. In that, create three entities for the men.

`Crowd Men Base`:
```json
	"name": "Crowd Men Base",
	"factory": "[assembly:/templates/crowd/crowdanimlibraries.template?/animlib_mr_base.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/crowd/crowdanimlibraries.template?/animlib_mr_base.entitytemplate].pc_entityblueprint"
}
```
`Crowd Men Activities`:
```json
	"name": "Crowd Men Activities",
	"factory": "[assembly:/templates/crowd/crowdanimlibraries_activities.template?/animationlibrary_mr_activities.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/crowd/crowdanimlibraries_activities.template?/animationlibrary_mr_activities.entitytemplate].pc_entityblueprint"
}
```
`Crowd Men Animations`:
```json
	"name": "Crowd Men Animations",
	"factory": "[modules:/zanimationlibrarycomposite.class].pc_entitytype",
	"blueprint": "[modules:/zanimationlibrarycomposite.class].pc_entityblueprint",
	"properties": {
		"m_libraries": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Crowd Men Base]",
				{
					"ref": "[ID OF Crowd Men Activities]",
					"externalScene": null,
					"exposedEntity": "m_aAnimations"
				}
			]
		},
		"m_rigResourceID": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/geometry/characters/_export_rigs/crowdrig~~.xml].pc_rtr",
				"type": "normal"
			}
		}
	}
}
```

And three for the women.

`Crowd Women Base`:
```json
	"name": "Crowd Women Base",
	"factory": "[assembly:/templates/crowd/crowdanimlibraries.template?/animlib_fr_base.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/crowd/crowdanimlibraries.template?/animlib_fr_base.entitytemplate].pc_entityblueprint"
}
```
`Crowd Women Activities`:
```json
	"name": "Crowd Women Activities",
	"factory": "[assembly:/templates/crowd/crowdanimlibraries_activities.template?/animationlibrary_fr_activities.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/crowd/crowdanimlibraries_activities.template?/animationlibrary_fr_activities.entitytemplate].pc_entityblueprint"
}
```
`Crowd Women Animations`:
```json
	"name": "Crowd Women Animations",
	"factory": "[modules:/zanimationlibrarycomposite.class].pc_entitytype",
	"blueprint": "[modules:/zanimationlibrarycomposite.class].pc_entityblueprint",
	"properties": {
		"m_libraries": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Crowd Women Base]",
				{
					"ref": "[ID OF Crowd Women Activities]",
					"externalScene": null,
					"exposedEntity": "m_aAnimations"
				}
			]
		},
		"m_rigResourceID": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/geometry/characters/_export_rigs/crowdrig~~.xml].pc_rtr",
				"type": "normal"
			}
		}
	}
}
```

> If you make a second crowd, make another set of these for it. The game crashes when two crowds share the same animations.

## Adding the people
Right-click on the `Crowds` node and create an entity named `Crowd People`. In that, create one named `Crowd Man 1`:
```json
	"name": "Crowd Man 1",
	"factory": "[assembly:/_pro/characters/templates/flamingo/char_flamingo_crowd.template?/char_flamingo_crowd_casual_m_1_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/characters/templates/flamingo/char_flamingo_crowd.template?/char_flamingo_crowd_casual_m_1_a.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_animationLibrary": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Crowd Men Animations]"
		}
	}
}
```

And one named `Crowd Woman 1`:
```json
	"name": "Crowd Woman 1",
	"factory": "[assembly:/_pro/characters/templates/flamingo/char_flamingo_crowd.template?/char_flamingo_crowd_casual_f_2_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/characters/templates/flamingo/char_flamingo_crowd.template?/char_flamingo_crowd_casual_f_2_a.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_animationLibrary": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Crowd Women Animations]"
		}
	}
}
```

These are people from the crowd in Miami. With only two of them, everyone looks the same, so make copies with other templates. Only the end of the `factory` and the `blueprint` changes:

| Men | Women |
|---|---|
| `Crowd Man 1`: `casual_m_1_a` | `Crowd Woman 1`: `casual_f_2_a` |
| `Crowd Man 2`: `casual_m_3_a` | `Crowd Woman 2`: `casual_f_2_b` |
| `Crowd Man 3`: `casual_m_4_a` | `Crowd Woman 3`: `casual_f_3_a` |
| `Crowd Man 4`: `casual_m_5_a` | `Crowd Woman 4`: `casual_f_4_a` |
| `Crowd Man 5`: `casual_m_7` | `Crowd Woman 5`: `casual_f_5_a` |
| `Crowd Man 6`: `casual_m_8_b` | `Crowd Woman 6`: `casual_f_6_a` |

Other missions have crowds with other clothes. In GlacierKit, set the dropdown on the `Game content` tab to `Templates`, and search for `crowd` to find them.

> Don't use `casual_f_1` and `casual_f_6_c`. They aren't made for crowds, so they don't show up.

## Adding the groups
In the `Crowds` node, create an entity named `Crowd Talkers`, for people who stand together:
```json
	"name": "Crowd Talkers",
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
					"x": 5.6,
					"y": 24,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 5,
				"y": 9,
				"z": 3
			}
		},
		"m_nGroupSize": {
			"type": "uint32",
			"value": 12
		},
		"m_nIdleRatio": {
			"type": "float32",
			"value": 0.9
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

And one named `Crowd Walkers`, for people who walk around:
```json
	"name": "Crowd Walkers",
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
					"x": 1.4,
					"y": 23.5,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 2.6,
				"y": 15,
				"z": 3
			}
		},
		"m_nGroupSize": {
			"type": "uint32",
			"value": 8
		},
		"m_nIdleRatio": {
			"type": "float32",
			"value": 0.2
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

`m_nGroupSize` is the number of people. `m_nIdleRatio` says how many of them stand still: with `0.9` almost everyone does, and with `0.2` most of them walk.

> The areas of the groups must not overlap. Every square of the crowd map belongs to only one group, so a group that is covered by another one stays empty.

## Adding the crowd
In the `Crowds` node, create an entity named `Reception Crowd`:
```json
	"name": "Reception Crowd",
	"factory": "[assembly:/_pro/design/gamecore/crowd.template?/crowd.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/gamecore/crowd.template?/crowd.entitytemplate].pc_entityblueprint",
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
					"x": 2.2,
					"y": 23.5,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 13.6,
				"y": 16,
				"z": 3
			}
		},
		"m_nGridCellSize": {
			"type": "float32",
			"value": 0.5
		},
		"m_pCrowdMapResource": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/_pro/scenes/missions/hitman_campaign_demo/mission_modtown/scene_modtown_reception_crowd.crmd].pc_crmd",
				"type": "normal"
			}
		},
		"m_aActorTemplates": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Crowd Man 1]",
				"[ID OF Crowd Man 2]",
				"[ID OF Crowd Man 3]",
				"[ID OF Crowd Man 4]",
				"[ID OF Crowd Man 5]",
				"[ID OF Crowd Man 6]",
				"[ID OF Crowd Woman 1]",
				"[ID OF Crowd Woman 2]",
				"[ID OF Crowd Woman 3]",
				"[ID OF Crowd Woman 4]",
				"[ID OF Crowd Woman 5]",
				"[ID OF Crowd Woman 6]"
			]
		},
		"m_aCrowdGroupBoxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Crowd Talkers]",
				"[ID OF Crowd Walkers]"
			]
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	}
}
```

* `m_mTransform` and `m_vGlobalSize` are the center and the size of the area. All of the groups must be inside of it.
* `m_aActorTemplates` and `m_aCrowdGroupBoxes` are the lists of the people and the groups. They don't have `postInit`, unlike most other lists: the crowd is made from them right at the start, so with `postInit` it stays empty.
* `m_nGridCellSize` is the size of the squares that the crowd map is made of, in meters.
* `m_pCrowdMapResource` is the crowd map. It doesn't exist yet, so we choose a name for it now.

The crowd also needs to know which room it's in, or nobody can see it. Create an entity named `Reception Crowd Room`:
```json
	"name": "Reception Crowd Room",
	"factory": "[modules:/zroomproxyentity.class].pc_entitytype",
	"blueprint": "[modules:/zroomproxyentity.class].pc_entityblueprint",
	"properties": {
		"m_Clients": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Reception Crowd]"],
			"postInit": true
		},
		"m_TargetRoom": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 000_Outside]",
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

## Blending in
For blending in, the game needs areas that are marked as crowded. Each group of the crowd gets a box, and an AI area that uses it. In the `Crowds` node, create these:

`Blend In Talkers Volume`:
```json
	"name": "Blend In Talkers Volume",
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
					"x": 5.6,
					"y": 24,
					"z": 1.25
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 5,
				"y": 9,
				"z": 2.5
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
`Blend In Talkers Area`:
```json
	"name": "Blend In Talkers Area",
	"factory": "[modules:/zaiareaentity.class].pc_entitytype",
	"blueprint": "[modules:/zaiareaentity.class].pc_entityblueprint",
	"properties": {
		"m_rParentArea": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF AIAreaWorldEntity]",
			"postInit": true
		},
		"m_aAreaVolumes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Blend In Talkers Volume]"],
			"postInit": true
		}
	}
}
```

`m_rParentArea` is the `AIAreaWorldEntity` of the scene. Every AI area has to belong to it, or it's ignored.

Do the same for the walkers, with the position and the size of their group: `Blend In Walkers Volume` and `Blend In Walkers Area`. Then create `Blend In Crowd`, which marks the areas:
```json
	"name": "Blend In Crowd",
	"factory": "[modules:/zcrowdlvacontextentity.class].pc_entitytype",
	"blueprint": "[modules:/zcrowdlvacontextentity.class].pc_entityblueprint",
	"properties": {
		"m_AIAreas": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Blend In Talkers Area]",
				"[ID OF Blend In Walkers Area]"
			],
			"postInit": true
		}
	}
}
```

## Making the crowd map
The crowd map is made with NavKit, a lot like the NAVP and the AIRG.

1. With the mission running, load the scene in NavKit and build the NAVP, like on the [Creating a New Mission](scene_new.md) page. The crowd map is made from the NAVP, so always do that first.
2. Click `Build > Build All Crmds from Scene, Navmesh and GLB`.
3. Turn on `View > Show Crmd` to see it. The green squares are where the crowd can walk.
4. In GlacierKit, use the text tools to get the hash of the path in `m_pCrowdMapResource`, and copy the hex value.
5. In NavKit, click `File > Save > Crmd`, go to the `modland` folder, and use the hex value as the name, with `.CRMD` in capitals at the end.

There is more about it on the [Crowd Maps](/docs/modding/hitman/tools/navkit/tutorials/crowd_maps) page of NavKit.

## Testing
Redeploy, and start the mission. There should be a crowd in front of the reception now.

![crowds.jpg](/img/customcampaigns/crowds.jpg)

Walk into it, and `Blending in crowd` appears in the corner of the screen. Then draw a gun, and see how fast it's empty.

## If there is no crowd
* **Nobody is there.** Check that the crowd map is in the `modland` folder, with the right name, and that the lists of the crowd don't have `postInit`.
* **People are missing.** Check that the group is inside of the area of the crowd, and that it doesn't overlap with another one. After changing a group, make the crowd map again.
* **They walk through walls.** The crowd map was made with an old NAVP. Make the NAVP first, and then the crowd map.
* **47 doesn't blend in.** Check the `m_rParentArea` of the areas, and that there are enough people around him.
* **The game crashes.** Check that no other crowd uses the same animations.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
All of these people just stand around. On the next page, we'll give them some music.
