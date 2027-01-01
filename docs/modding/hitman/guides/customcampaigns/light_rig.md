---
sidebar_position: 32
description: Stage lights, spotlights in different colors, and lasers that follow what the DJ does
---

# A Light Rig

For this tutorial, we will put a light rig over the [DJ booth](dj_booth.md). The lights move all the time, and when 47 lets the music drop, the lasers come on.

## Adding the rig
In the `Gameplay > Setpieces > DJ` node, create an entity named `Light Rig`:
```json
	"name": "Light Rig",
	"factory": "[assembly:/_pro/environment/templates/levels/fox/rave_light_elements_fox_a.template?/rave_light_rig_combined_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/levels/fox/rave_light_elements_fox_a.template?/rave_light_rig_combined_a.entitytemplate].pc_entityblueprint",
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
					"x": -4,
					"y": 26.5,
					"z": 5
				}
			}
		},
		"ConstantColorRGB_01_Value": {
			"type": "SColorRGB",
			"value": "#ff2a6d"
		},
		"LaserColor": {
			"type": "SColorRGB",
			"value": "#28ff9e"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 000_Outside]",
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

This template is from Berlin as well. It has all of the lamps and lasers, and the frame that they hang on. `ConstantColorRGB_01_Value` and `LaserColor` are their colors.

### Something to stand on
In Berlin, the rig hangs from the ceiling. Here, it would float in the air, so we give it four legs. Create a node named `Light Rig Legs`, and in that, an entity named `Light Rig Leg 1A`:
```json
	"name": "Light Rig Leg 1A",
	"factory": "[assembly:/_pro/environment/templates/props/equipment/scaffolding_metal_b.template?/scaffolding_light.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/equipment/scaffolding_metal_b.template?/scaffolding_light.entitytemplate].pc_entityblueprint",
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
					"y": 27.05,
					"z": 0.0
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

Each leg is made of two pieces, one on top of the other. Make copies for the rest:

| Piece | Position |
|---|---|
| `Light Rig Leg 1B` | `-6.4, 27.05, 2.4` |
| `Light Rig Leg 2A` | `-1.6, 27.05, 0` |
| `Light Rig Leg 2B` | `-1.6, 27.05, 2.4` |
| `Light Rig Leg 3A` | `-6.4, 18.7, 0` |
| `Light Rig Leg 3B` | `-6.4, 18.7, 2.4` |
| `Light Rig Leg 4A` | `-1.6, 18.7, 0` |
| `Light Rig Leg 4B` | `-1.6, 18.7, 2.4` |

![light_rig.jpg](/img/customcampaigns/light_rig.jpg)

## Spotlights
The lamps of the rig are made for a dark club. Outdoors, the sun is thousands of times brighter than they are, so hardly any of their light is left. For beams that the player can see during the day, we use a moving spotlight with a lot more power. Download [spotlight_moving_bright.entity.json](/files/customcampaigns/spotlight_moving_bright.entity.json), and save it as `modland/Setpieces/spotlight_moving_bright.entity.json`. It's a copy of a template of the game, and the differences are the brightness of the lamp and of its beam.

In the `DJ` node, create an entity named `Spotlight 1`:
```json
	"name": "Spotlight 1",
	"factory": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/spotlight_moving_bright.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/hitman_campaign_demo/setpieces.template?/spotlight_moving_bright.entitytemplate].pc_entityblueprint",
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
					"x": -5.2,
					"y": 18.7,
					"z": 4.7
				}
			}
		},
		"m_OnColor": {
			"type": "SColorRGB",
			"value": "#ff2020"
		},
		"m_SpotlightStartColor": {
			"type": "SColorRGB",
			"value": "#ff2020"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 000_Outside]",
			"postInit": true
		}
	}
}
```

They hang from the rig, and point down at the dance floor. Make five copies, each with a color of its own:

| Spotlight | Position | `z` rotation | Color |
|---|---|---|---|
| `Spotlight 1` | `-5.2, 18.7, 4.7` | `0` | `#ff2020` |
| `Spotlight 2` | `-4, 18.7, 4.7` | `0` | `#20ff30` |
| `Spotlight 3` | `-2.8, 18.7, 4.7` | `0` | `#2040ff` |
| `Spotlight 4` | `-5.2, 27.05, 4.7` | `180` | `#ffc010` |
| `Spotlight 5` | `-4, 27.05, 4.7` | `180` | `#ff20c0` |
| `Spotlight 6` | `-2.8, 27.05, 4.7` | `180` | `#10e0ff` |

`m_OnColor` and `m_SpotlightStartColor` are both the color, so change both. The ones with a rotation of `180` are on the other side, and shine the other way.

![spotlights.jpg](/img/customcampaigns/spotlights.jpg)

## Turning it on
The lights are off until something turns them on. The template has input pins for that, which take `true` or `false`. So we make a value, and connect both of its sides. In the `DJ` node, create an entity named `Light Show`:
```json
	"name": "Light Show",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_bValue": {
			"type": "bool",
			"value": false
		}
	},
	"events": {
		"OnTrue": {
			"LightShow_LightSystem": [
				{
					"ref": "[ID OF Light Rig]",
					"value": {
						"type": "bool",
						"value": true
					}
				}
			]
		},
		"OnFalse": {
			"LightShow_LightSystem": [
				{
					"ref": "[ID OF Light Rig]",
					"value": {
						"type": "bool",
						"value": false
					}
				}
			]
		}
	}
}
```

When an event passes a value on, its target isn't only an id. It's an object with the id in `ref`, and the `value` to send.

`Start the DJ Music`, from the last page, sets this to `true` at the start of the mission. If you left that line out, add it now.

## Adding the lasers
The lasers are for the best moment. The `OnClimax` pin of the booth turns on this one, `Lasers`:
```json
	"name": "Lasers",
	"factory": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_bValue": {
			"type": "bool",
			"value": false
		}
	},
	"events": {
		"OnTrue": {
			"Laser_LightSystem": [
				{
					"ref": "[ID OF Light Rig]",
					"value": {
						"type": "bool",
						"value": true
					}
				}
			],
			"LaserRotatingEnabled": [
				{
					"ref": "[ID OF Light Rig]",
					"value": {
						"type": "bool",
						"value": true
					}
				}
			],
			"In": ["[ID OF Laser Time]"]
		},
		"OnFalse": {
			"Laser_LightSystem": [
				{
					"ref": "[ID OF Light Rig]",
					"value": {
						"type": "bool",
						"value": false
					}
				}
			],
			"LaserRotatingEnabled": [
				{
					"ref": "[ID OF Light Rig]",
					"value": {
						"type": "bool",
						"value": false
					}
				}
			],
			"ClimaxOver_ResetSetpiece": ["[ID OF DJ Booth]"]
		}
	}
}
```

And `Laser Time` turns them off again after 20 seconds:
```json
	"name": "Laser Time",
	"factory": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/logic.template?/timersimple.entitytemplate].pc_entityblueprint",
	"properties": {
		"Delay time (ms)": {
			"type": "int32",
			"value": 20000
		}
	},
	"events": {
		"Out": {
			"SetFalse": ["[ID OF Lasers]"]
		}
	}
}
```

When they go off, `ClimaxOver_ResetSetpiece` makes the booth ready for the next time.

## Testing
Make a new NAVP and AIRG, because of the legs. Redeploy, and start the mission. The lights should move as soon as it starts. Then play as the DJ, build up the music, and let it drop.

If you don't want to look for the clothes each time, signal `SetTrue` of `Lasers` from GlacierKit.

* **The rig is dark.** Check the `subsets`, and that `Light Show` is set to `true`.
* **The lasers only work once.** Check the `OnFalse` event of `Lasers`.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Everyone is at the party, and nobody looks at the back door of the reception. On the next page, we'll get through it.
