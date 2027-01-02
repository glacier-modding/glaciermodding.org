---
sidebar_position: 27
description: Places where 47 can blend in when he wears a disguise
---

# Hiding in Plain Sight

When 47 wears a disguise, he can pretend to work, and even enforcers leave him alone. For this tutorial, we will put a cleaning cart next to the house, that he can use when he's dressed as staff.

## Adding the cleaning cart
In the `scenario_modtown.entity.json` file, right-click on the `Gameplay > Setpieces` node and create an entity named `Cleaning Cart`:
```json
	"name": "Cleaning Cart",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_hideinplainsight.template?/setpiece_hips_stand_cleaningcart.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_hideinplainsight.template?/setpiece_hips_stand_cleaningcart.entitytemplate].pc_entityblueprint",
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
					"x": 16.5,
					"y": 5.2,
					"z": 0
				}
			}
		},
		"m_rRequirements": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Penthouse Staff Profession]",
			"postInit": true
		},
		"OutfitRequirementTextResource": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "000246F9B3B8869F",
				"type": "normal"
			}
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

* `m_rRequirements` is the profession that 47 must have. We made that one on the [Trespassing and Hostile Zones](zones.md) page.
* `OutfitRequirementTextResource` is the text that says which disguise is needed, when he doesn't have it.

The template already has the cart, the prompt, and the animations.

## Other templates
The game has many more of them. In GlacierKit, set the dropdown on the `Game content` tab to `Templates`, and search for `setpiece_hips`. There are ones to lean on, to sit on, to sweep the floor, to stand guard, and to work at a bar. Choose one that makes sense for the disguise.

If you don't set `m_rRequirements`, everyone can use it, also in a suit. That's what the benches in the game do.

## A crowbar
A cart like this is a good place for a tool. We'll put a crowbar next to it, which can open locked doors, and also works as a weapon. As with the [other items](items_hiding_places.md), it needs a key and a spawner. In the `Gameplay > Items` node, create these two:

`Crowbar Key`:
```json
	"name": "Crowbar Key",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "01ed6d15-e26e-4362-b1a6-363684a7d0fd"
		}
	}
}
```
`Crowbar`:
```json
	"name": "Crowbar",
	"factory": "[modules:/zitemspawner.class].pc_entitytype",
	"blueprint": "[modules:/zitemspawner.class].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 75
				},
				"position": {
					"x": 17.6,
					"y": 5.35,
					"z": 0.02
				}
			}
		},
		"m_rMainItemKey": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Crowbar Key]",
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

![crowbar.jpg](/img/customcampaigns/crowbar.jpg)

## Testing
Redeploy, and start the mission. Walk up to the cart in your suit first, on the side away from the house: the prompt should say that you need another disguise. Then put on the staff's clothes and try again.

![hide_in_plain_sight.jpg](/img/customcampaigns/hide_in_plain_sight.jpg)

Walk around with an enforcer nearby, and use the cart when they get suspicious. The detection meter should go down again.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
The hostile area has strict rules, and the house has some. On the next page, we'll make a building in between: everyone can go in, but only after they've been searched.
