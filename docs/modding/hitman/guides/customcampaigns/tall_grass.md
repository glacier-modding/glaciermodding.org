---
sidebar_position: 39.5
description: A meadow where 47 can hide, with a pond in it
---

# Tall Grass and a Pond

The south side of Modtown is an empty square, where everyone sees 47 from far away. For this tutorial, we will turn it into a meadow. When he crouches in the tall grass, nobody can see him.

## Adding the template
The game has grass that 47 can hide in, but those templates look different in each mission. We use a copy of one from Mendoza, with cattails in it. Download [tall_grass.entity.json](/files/customcampaigns/tall_grass.entity.json), and save it as `modland/Setpieces/tall_grass.entity.json`.

What makes it a hiding place is the box in the template, and not the plants. It also has the rustling sound for when someone walks through it.

## Adding the meadow
All of it is in one node, as it has many pieces. Download [modtown_meadow.entity.json](/files/customcampaigns/modtown_meadow.entity.json), save it outside of your mod folder, and open it in GlacierKit. Copy the `Meadow` node, and paste it on the `Scene` node of your `scenario_modtown.entity.json` file, like the [buildings](zones.md). Then replace the ids of `000_Outside` and `AIAreaWorldEntity` with the ones of your scene.

These are the parts:

| Part | Pieces | What it is |
|---|---|---|
| `Meadow Ground` | 8 | Tiles with short grass, 8 by 8 meters |
| `Tall Grass` | 16 | The grass that 47 can hide in |
| `Pond Water` | 4 | The water, in the place of the tile in the middle |
| `Cattails` | 13 | Plants around the pond |
| `Pond Drowning` | 4 | What drowns unconscious people in the water. See below. |

This is one of the patches:
```json
	"name": "Tall Grass 01",
	"factory": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/tall_grass.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/tall_grass.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": -180
				},
				"position": {
					"x": 11.3,
					"y": -24.0,
					"z": 0
				}
			}
		},
		"m_rParentArea": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF AIAreaWorldEntity]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 000_Outside]",
			"postInit": true
		}
	}
}
```

`m_rParentArea` has to be the `AIAreaWorldEntity` of the scene. Without it, the grass looks the same, but doesn't hide anyone.

NPCs hear a coin that lands in the grass or the pond, but they only go and look if the way there isn't too long for them. The game's tiles and bushes have a `PFObstacle`, which makes the ground below them count as a much longer way, so a guard would turn around, and then go back to his post. That's why it's turned off here, with `m_bEnabled` in `tall_grass.entity.json`, and with this property on each `Meadow Ground`:
```json
		"PFObstacle_Enabled": {
			"type": "bool",
			"value": false
		},
```

> Leave the tile below the water out, or the ground sticks out of it. The water is only a surface: 47 can walk through the pond, and it doesn't hide him.

![tall_grass.jpg](/img/customcampaigns/tall_grass.jpg)

## Drowning in the pond
Water does nothing to the people who lie in it, so an unconscious NPC could sleep in the pond. The game has an entity that changes that, the `zwatersplashgenerator`. It makes a splash when a body ends up in the water. With `m_bDrownEvent` set to `true`, whoever is only unconscious also drowns.

It needs a box for the water, which ends a little above the surface:

`Pond Water Volume`:
```json
	"name": "Pond Water Volume",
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
					"x": 4,
					"y": -24,
					"z": -0.35
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 7.8,
				"y": 7.8,
				"z": 1.4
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

`Pond Drowning`:
```json
	"name": "Pond Drowning",
	"factory": "[modules:/zwatersplashgenerator.class].pc_entitytype",
	"blueprint": "[modules:/zwatersplashgenerator.class].pc_entityblueprint",
	"properties": {
		"m_WaterSplashEffect": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Pond Splash]",
			"postInit": true
		},
		"m_bDrownEvent": {
			"type": "bool",
			"value": true
		},
		"m_aWaterVolumes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Pond Water Volume]"],
			"postInit": true
		}
	},
	"events": {
		"SplashAtPos": {
			"SetPlaybackPosition": ["[ID OF Pond Splash Sound]"]
		}
	}
}
```

* `m_aWaterVolumes` has the boxes. One generator can have all the water of a level.
* `m_WaterSplashEffect` is the splash, and `SplashAtPos` plays its sound in the same place. Both are templates of the game, and in the `Meadow` node too.

It doesn't matter how someone gets there: 47 can knock them out in the pond, or drag them in from somewhere else. Everyone who is awake can still walk through it. The game counts it as an accident.

## Testing
The grass isn't in anyone's way, so NPCs walk through it. But the ground is new, so make a new NAVP and AIRG. Redeploy, and start the mission. Walk into the grass, and crouch. `Concealed` should appear in the corner of the screen, and go away when 47 stands up. Then throw a coin into the grass near a guard. He should walk in to look for it.

![tall_grass_hidden.jpg](/img/customcampaigns/tall_grass_hidden.jpg)

If it doesn't, check the `m_rParentArea` first.

Then knock someone out next to the pond, and drag them into the water. They should die right away, and the prompt to snap their neck should be gone.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Modtown looks finished now, but it doesn't sound like it yet. On the next page, we'll add some music.
