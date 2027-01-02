---
sidebar_position: 37
description: More places to start and to leave, and a stash for equipment
---

# Starting Locations, Exits and Stashes

So far, 47 always starts in the same place, and leaves in the same way. For this tutorial, we will add:

* A starting location in the house, where 47 is already dressed as a member of the staff.
* A starting location in a back alley, and three more.
* An exit that needs a key.
* Two stashes, where 47 finds the equipment that he chose before the mission. One of them has room for a rifle.

## A new starting location
We made our first one on the [Creating a New Mission](scene_new.md) page. Each starting location has to be in five places:

| Where | What it says |
|---|---|
| Scene | Where 47 stands. |
| Repository | The name, the description, and the picture. |
| Unlockables | What the player needs to have, and what 47 is wearing. |
| Mission contract | That it belongs to this mission. |
| Planning contract | Where it is on the map in the planning screen. |

### With the Campaign Editor
The Campaign Editor does all of them except the scene:

1. Open the Modtown mission, and go to `Planning`.
2. Click `New starting location`, and enter `Inside the House`.
3. Change the description to `47 works undercover as a member of the staff.`, and give it an image.
4. Enter its position on the map: `17.3`, `1.5` and `0`. That's the position in the scene.
5. Click `Save`.

![editor_starting_locations.jpg](/img/customcampaigns/editor_starting_locations.jpg)

Click on the `Repository` UUID to copy it. That's the `[UUID OF THE STARTING LOCATION]` for the scene.

The editor doesn't have a field for the disguise yet. So open the unlockables file, look for the `Unlockable ID` that the editor shows, and change `Equip`, as shown under [In the unlockables](#in-the-unlockables).

### In the scene
This part is always done in GlacierKit. In the `scenario_modtown.entity.json` file, right-click on the `Gameplay > Starting locations` node and create an entity named `Inside the House`:
```json
	"name": "Inside the House",
	"factory": "[assembly:/_pro/design/levelflow.template?/herospawn.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/levelflow.template?/herospawn.entitytemplate].pc_entityblueprint",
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
					"x": 17.3,
					"y": 1.5,
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "[UUID OF THE STARTING LOCATION]"
		},
		"m_bDefaultHeroSpawn": {
			"type": "bool",
			"value": false
		},
		"m_bPreferredHeroSpawn": {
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

For `[UUID OF THE STARTING LOCATION]`, use the one from the Campaign Editor. If you do it by hand, generate a new UUID in the `Text tools` of GlacierKit, and use it here and everywhere below. `m_bDefaultHeroSpawn` and `m_bPreferredHeroSpawn` are `false`, because `Outside` is still the default.

:::info Under the hood
The next three parts show what the editor has added to the files. To do it by hand instead, follow these steps.
:::

### In the repository
Add a new item with that UUID to the repository file of our mod:
```json
{
	"Image": "images/entrances/modtown/modtown_entrance_house.jpg",
	"Name_LOC": "UI_STARTING_LOCATION_MODTOWN_HOUSE_NAME",
	"Name": "Inside the House Starting Location",
	"Description": "UI_STARTING_LOCATION_MODTOWN_HOUSE_DESC"
}
```

And the texts, in the `localisation` section of the `manifest.json` file:
```json
"UI_STARTING_LOCATION_MODTOWN_HOUSE_NAME": {
	"english": "Inside the House"
},
"UI_STARTING_LOCATION_MODTOWN_HOUSE_DESC": {
	"english": "47 works undercover as a member of the staff."
}
```

Save a picture for it as `blobs/images/entrances/modtown/modtown_entrance_house.jpg`.

### In the unlockables
Add this to the unlockables file:
```json
"STARTING_LOCATION_MODTOWN_HOUSE": {
	"Guid": "[NEW UUID]",
	"Type": "access",
	"Subtype": "startinglocation",
	"RMTPrice": -1,
	"GamePrice": -1,
	"IsPurchasable": false,
	"IsPublished": true,
	"IsDroppable": false,
	"Capabilities": [],
	"Qualities": {},
	"Properties": {
		"Location": "LOCATION_PARENT_MODLANDIA",
		"RepositoryId": "[UUID OF THE STARTING LOCATION]",
		"Equip": [
			"TOKEN_OUTFIT_GECKO_WORKER_STAFF_PENTHOUSE"
		],
		"UnlockOrder": 2
	}
},
```

`Equip` is what makes 47 start in a disguise. It's a list of the unlockables that he gets, so to start in his own suit, leave it empty (`[]`). `UnlockOrder` is its place in the list.

### In the contracts
In the mission contract, add the UUID to the `Entrances` list:
```json
			"Entrances": [
				"[UUID OF OUTSIDE]",
				"[UUID OF THE STARTING LOCATION]"
			],
```
And in the planning contract, add this to the `entrances` list:
```json
{
	"id": "[UUID OF THE STARTING LOCATION]",
	"isDefaultSpawn": false,
	"isPreferredSpawn": false,
	"WorldTransform": "0, 0, 0, 0, 0, 0, 0, 0, 1, 17.3, 1.5, 0"
}
```

The `WorldTransform` is the rotation in nine numbers, and then the position. If you don't care about the rotation, copy it from here, and only change the last three.

### Start blended in
When 47 arrives in a disguise, he can already be at work. An enforcer who walks in at that moment doesn't get suspicious, and the player has time to look around. We'll let him wipe a desk in the house, with the [Hiding in Plain Sight](hide_in_plain_sight.md) templates.

He needs something to clean, so create an entity named `Staff Desk` in the `100_Building` node:
```json
	"name": "Staff Desk",
	"factory": "[assembly:/_pro/environment/templates/props/furniture/antique_furniture_a.template?/medieval_oak_desk_a.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/furniture/antique_furniture_a.template?/medieval_oak_desk_a.entitytemplate].pc_entityblueprint",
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
					"x": 3.3,
					"y": 1.5,
					"z": 0
				}
			}
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF 100_Building]",
			"postInit": true
		}
	}
}
```

In the `Gameplay > Setpieces` node, create an entity named `Desk Cleaning`:
```json
	"name": "Desk Cleaning",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_hideinplainsight.template?/setpiece_hips_stand_cleansurface_100cm.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_hideinplainsight.template?/setpiece_hips_stand_cleansurface_100cm.entitytemplate].pc_entityblueprint",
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
					"x": 17.3,
					"y": 1.5,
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

It has the same position and rotation as `Inside the House`, so 47 doesn't jump to another place when the mission starts. The `100cm` in the name of the template is the height of the surface, so use it with furniture that is about that high.

Then connect the two. Add this to the `Inside the House` entity, after its `properties`:
```json
"events": {
	"OnSpawn": {
		"EnterSafeZoneNoAnim": [
			"[ID OF Desk Cleaning]"
		]
	}
}
```
`OnSpawn` is sent when 47 starts at this location, and not when he starts at another one. `EnterSafeZoneNoAnim` puts him to work right away, without the animation of walking up to it. The player stops with the same button as always, and can also come back to the desk later.

![starting_house.jpg](/img/customcampaigns/starting_house.jpg)

It works in the same way with the other templates. A guard could start on a chair, and a bartender behind the bar.

### The back alley
The second one works in the same way. The entity is named `Back Alley`, its position is `33, -55, 0`, its `z` rotation is `180`, and its `Equip` list is empty.

![modtown_starting_locations.jpg](/img/customcampaigns/modtown_starting_locations.jpg)

### Three more
The others are made of the same parts, each with its own UUID and texts:

| Entity | Position | `z` rotation | `Equip` |
|---|---|---|---|
| `At the DJ Booth` | `-6.87, 22.84, 0` | `-90` | `TOKEN_OUTFIT_FOX_WORKER_DJ` |
| `On the Tower` | `29.5, -20, 19` | `180` |  |
| `At the Drink Tables` | `-1.2, 15.35, 0` | `180` | `TOKEN_OUTFIT_MODTOWN_SERVER` |

**At the DJ Booth** starts like `Inside the House`, with an `OnSpawn` that puts 47 to work:
```json
"events": {
	"OnSpawn": {
		"EnterSafeZoneNoAnim": ["[ID OF DJ Booth]"]
	}
}
```

The booth is from the [DJ Booth](dj_booth.md) page. The DJ there has two dramas: he plays, unless 47 is dressed as the DJ. Then he steps aside, and watches. So nothing else is needed for this.

**On the Tower** is on the roof of the tower from the [Agility](agility.md) page. 47 can only leave it by the pipe, so check that it works first.

![starting_tower.jpg](/img/customcampaigns/starting_tower.jpg)

**At the Drink Tables** starts as a server, who wipes down one of the tables from the [Drinks](drinks.md) page. That disguise isn't in the game's list of unlockables, so we add one of our own. `RepositoryId` is the outfit of the server:
```json
"TOKEN_OUTFIT_MODTOWN_SERVER": {
	"Guid": "[NEW UUID]",
	"Type": "disguise",
	"Subtype": "disguise",
	"RMTPrice": -1,
	"GamePrice": -1,
	"IsPurchasable": false,
	"IsPublished": true,
	"IsDroppable": false,
	"Capabilities": [],
	"Qualities": {},
	"Properties": {
		"Quality": 1,
		"Rarity": "common",
		"LoadoutSlot": "disguise",
		"RepositoryId": "cac0081e-9eb0-4fbf-ba23-70c2815f0874",
		"OrderIndex": 600
	},
	"Rarity": "common"
},
```

In the `Gameplay > Setpieces` node, create an entity named `Table Cleaning`. It's the same template as `Desk Cleaning`, but it asks for the `Server Profession`:
```json
	"name": "Table Cleaning",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_hideinplainsight.template?/setpiece_hips_stand_cleansurface_100cm.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_hideinplainsight.template?/setpiece_hips_stand_cleansurface_100cm.entitytemplate].pc_entityblueprint",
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
					"x": -1.2,
					"y": 15.35,
					"z": 0
				}
			}
		},
		"m_rRequirements": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Server Profession]",
			"postInit": true
		},
		"OutfitRequirementTextResource": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "[assembly:/localization/hitman6/conversations/ui/pro/online/repository/outfits_npcs_skunk.sweetmenutext?/outfits_skunk_worker_server_m_pro108106_name_5d19c9f8-7df2-4113-b81d-b32d5e231717.sweetline].pc_sweetline",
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
		"AudioEmitters": ["fffffffffffffffe"]
	}
}
```

And connect `At the Drink Tables` to it:
```json
"events": {
	"OnSpawn": {
		"EnterSafeZoneNoAnim": ["[ID OF Table Cleaning]"]
	}
}
```

![starting_server.jpg](/img/customcampaigns/starting_server.jpg)


## An exit that needs a key
Our exit is open as soon as the objectives are done. This one also needs a key: a motorcycle.

In the `Props` node, create an entity named `Motorcycle`:
```json
	"name": "Motorcycle",
	"factory": "[assembly:/_pro/vehicles/templates/vehicles_fox_a.template?/motorcycle_fox_b.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/vehicles/templates/vehicles_fox_a.template?/motorcycle_fox_b.entitytemplate].pc_entityblueprint",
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
					"y": 13,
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
	}
}
```

As with the staff key on the [Locked Doors](locked_doors.md) page, the exit and the key are connected with a keyword. In the `Gameplay > Keywords` node:
```json
	"name": "Motorcycle Key Keyword",
	"factory": "[assembly:/_pro/design/gamecore/keywords/keywordkeys.template?/keyword_key_fox_motorcycle.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/gamecore/keywords/keywordkeys.template?/keyword_key_fox_motorcycle.entitytemplate].pc_entityblueprint"
}
```

In the `Gameplay > Exit locations` node, create an entity named `Motorcycle Exit`:
```json
	"name": "Motorcycle Exit",
	"factory": "[assembly:/_pro/design/levelflow.template?/exit_usekey.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/levelflow.template?/exit_usekey.entitytemplate].pc_entityblueprint",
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
					"z": 0
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "[UUID OF THE EXIT]"
		},
		"name_metricvalue": {
			"type": "ZString",
			"value": "Exit_Motorcycle"
		},
		"Manual_Exit_Trigger_Needed": {
			"type": "bool",
			"value": false
		},
		"m_rToolKeywordRequirements": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Motorcycle Key Keyword]",
			"postInit": true
		},
		"PromptPosition": {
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
					"z": 1.2
				}
			}
		},
		"ExitIconPosition": {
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
					"z": 2
				}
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

With `Manual_Exit_Trigger_Needed` set to `false`, the mission ends as soon as 47 uses the exit. By default this template waits for a cutscene to end the mission, and we don't have one yet. We'll make it on the [Exit Cutscenes](exit_cutscenes.md) page.

And the key, in the `Gameplay > Items > Keys and Keycards` node:
`Motorcycle Key Item`:
```json
	"name": "Motorcycle Key Item",
	"factory": "[modules:/zitemrepositorykeyentity.class].pc_entitytype",
	"blueprint": "[modules:/zitemrepositorykeyentity.class].pc_entityblueprint",
	"properties": {
		"m_RepositoryId": {
			"type": "ZGuid",
			"value": "e4dd3052-5e25-49ec-8a1e-826b1f320201"
		}
	}
}
```
`Motorcycle Key`:
```json
	"name": "Motorcycle Key",
	"factory": "[modules:/zitemspawner.class].pc_entitytype",
	"blueprint": "[modules:/zitemspawner.class].pc_entityblueprint",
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
					"x": 56.9,
					"y": -30.8,
					"z": 1.02
				}
			}
		},
		"m_rMainItemKey": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Motorcycle Key Item]",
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

It lies on the desk in the guardhouse, next to the rubber duck. So 47 has to go into the hostile area to leave in style.

Add the exit to the `Exits` list of the planning contract, too. The Campaign Editor shows the exits on the `Planning` page of the mission, but can't add new ones yet. `RequireKey` shows a key next to it:
```json
{
	"id": "[UUID OF THE EXIT]",
	"WorldTransform": "0, 0, 0, 0, 0, 0, 0, 0, 1, -10, 13, 0",
	"RequireKey": true
}
```

![motorcycle_exit.jpg](/img/customcampaigns/motorcycle_exit.jpg)

## A stash
In the planning screen, the player can choose an item to smuggle in. That needs an **agency pickup**: a place where it's waiting for them.

In the `Gameplay > Agency Pickups` node, create an entity named `Behind the Reception Stash`:
```json
	"name": "Behind the Reception Stash",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_agencypickups.template?/setpiece_agencypickup_case_small.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_agencypickups.template?/setpiece_agencypickup_case_small.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 90,
					"y": 0,
					"z": 180
				},
				"position": {
					"x": 27,
					"y": 21.86,
					"z": 1.08
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "[UUID OF THE STASH]"
		},
		"m_eidParentinteractionplace": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Stash Prompt]",
			"postInit": true
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		},
		"m_aUIHighlightGeom": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Stash Cabinet]",
				"[ID OF Stash Top Drawer]"
			]
		},
		"m_bRequiresHitmanInFront": {
			"type": "bool",
			"value": false
		}
	}
}
```

This template is for small items, and it is only the item itself, so it needs something to lie in. We'll use a cabinet with an open drawer. In the `Props` node, create these entities:

`Stash Cabinet`:
```json
	"name": "Stash Cabinet",
	"factory": "[assembly:/_pro/environment/geometry/props/furniture/office_cabinet_modern_a.wl2?/office_cabinet_modern_a.prim].pc_entitytype",
	"blueprint": "[assembly:/templates/geometrytemplatestaticcoll.template?/geomentity01.entitytemplate].pc_entityblueprint",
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
					"x": 27,
					"y": 21.5,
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
`Stash Lower Drawer`:
```json
	"name": "Stash Lower Drawer",
	"factory": "[assembly:/_pro/environment/templates/props/furniture/modern_furniture_a.template?/office_cabinet_modern_a_drawer_closed.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/furniture/modern_furniture_a.template?/office_cabinet_modern_a_drawer_closed.entitytemplate].pc_entityblueprint",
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
					"x": 27,
					"y": 21.5,
					"z": 0.09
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
`Stash Middle Drawer`:
```json
	"name": "Stash Middle Drawer",
	"factory": "[assembly:/_pro/environment/templates/props/furniture/modern_furniture_a.template?/office_cabinet_modern_a_drawer_closed.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/furniture/modern_furniture_a.template?/office_cabinet_modern_a_drawer_closed.entitytemplate].pc_entityblueprint",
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
					"x": 27,
					"y": 21.5,
					"z": 0.56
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
`Stash Top Drawer`:
```json
	"name": "Stash Top Drawer",
	"factory": "[assembly:/_pro/environment/templates/props/furniture/modern_furniture_a.template?/office_cabinet_modern_a_drawer_open.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/environment/templates/props/furniture/modern_furniture_a.template?/office_cabinet_modern_a_drawer_open.entitytemplate].pc_entityblueprint",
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
					"x": 27,
					"y": 21.86,
					"z": 1.03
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

The cabinet is an empty shell, and the drawers are separate. The top one is pulled out by 36 centimeters, and the stash is inside of it. What the player brings can be a small vial or a thick book, so the drawer has to be deep enough that nothing sticks out through its bottom. The rotation of the stash lays the item flat.

`m_aUIHighlightGeom` is what lights up together with the prompt. The prompt also ignores the collision of everything in that list, which we need here: without the cabinet and the drawer in it, the front of the drawer is in the way, and the item can't be picked up.

`m_eidParentinteractionplace` is where the prompt appears. Create that entity in the new `Behind the Reception Stash` node, a little in front of the item:
```json
	"name": "Stash Prompt",
	"factory": "[modules:/zspatialentity.class].pc_entitytype",
	"blueprint": "[modules:/zspatialentity.class].pc_entityblueprint",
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
					"x": 27,
					"y": 22.1,
					"z": 1.35
				}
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

In the Campaign Editor, go to `Planning`, click `New stash`, and enter `Behind the Reception`. For the size, choose `Small items`, and click `Add`. Change its description, give it an image, and enter its position on the map: `27`, `22` and `0`. Then use its `Repository` UUID for the `m_sId` in the scene.

:::info Under the hood
The rest of this part shows what the editor has added to the files. To do it by hand instead, follow these steps.
:::

It needs a repository entry:
```json
{
	"Image": "images/campaign_demo/modtown/stash.jpg",
	"Name_LOC": "UI_AGENCYPICKUP_MODTOWN_RECEPTION_NAME",
	"Name": "CASE_VACATIONHOUSE",
	"Description": "UI_AGENCYPICKUP_MODTOWN_RECEPTION_DESC",
	"Contents": [
		""
	]
}
```

The texts:
```json
"UI_AGENCYPICKUP_MODTOWN_RECEPTION_NAME": {
	"english": "Behind the Reception"
},
"UI_AGENCYPICKUP_MODTOWN_RECEPTION_DESC": {
	"english": "Your equipment, waiting in a drawer behind the reception."
}
```

An unlockable:
```json
"AGENCYPICKUP_MODTOWN_RECEPTION": {
	"Guid": "[NEW UUID]",
	"Type": "agencypickup",
	"Subtype": "small",
	"RMTPrice": -1,
	"GamePrice": -1,
	"IsPurchasable": false,
	"IsPublished": true,
	"IsDroppable": false,
	"Capabilities": [],
	"Qualities": {},
	"Properties": {
		"Location": "LOCATION_PARENT_MODLANDIA",
		"RepositoryId": "[UUID OF THE STASH]",
		"UnlockOrder": 3
	}
},
```

And an entry in the `AgencyPickups` list of the planning contract:
```json
{
	"id": "[UUID OF THE STASH]",
	"WorldTransform": "0, 0, 0, 0, 0, 0, 0, 0, 1, 27, 22, 0",
	"AllowOutfits": false,
	"AllowLargerItems": false,
	"UnlockedByDefault": false
}
```

Save the picture as `blobs/images/campaign_demo/modtown/stash.jpg`.

![stash.jpg](/img/customcampaigns/stash.jpg)

### A large stash
That one is only for small items. For a sniper rifle, there is another template: `setpiece_agencypickup_briefcase`, which is a big case. We'll put one on the tower. In the `Agency Pickups` node, create an entity named `Tower Stash`:
```json
	"name": "Tower Stash",
	"factory": "[assembly:/_pro/design/setpieces/setpieces_agencypickups.template?/setpiece_agencypickup_briefcase.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/setpieces_agencypickups.template?/setpiece_agencypickup_briefcase.entitytemplate].pc_entityblueprint",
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
					"x": 27.5,
					"y": -25,
					"z": 18.88
				}
			}
		},
		"m_sId": {
			"type": "ZGuid",
			"value": "[UUID OF THE STASH]"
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
	}
}
```

The case is 12 centimeters above the position of this template, so we put the template that much below the roof. The case lies on the floor then, and has its own prompt, so it needs neither a drawer nor an interaction place.

In the Campaign Editor, add another stash named `On the Tower`. This time, choose `Large items` for the size. Its position is `27.5`, `-25` and `19`.

By hand, it needs a repository entry and texts, like the first one. What makes it a large one is the `Subtype` of the unlockable:
```json
"AGENCYPICKUP_MODTOWN_TOWER": {
	"Guid": "[NEW UUID]",
	"Type": "agencypickup",
	"Subtype": "large",
	"RMTPrice": -1,
	"GamePrice": -1,
	"IsPurchasable": false,
	"IsPublished": true,
	"IsDroppable": false,
	"Capabilities": [],
	"Qualities": {},
	"Properties": {
		"Location": "LOCATION_PARENT_MODLANDIA",
		"RepositoryId": "[UUID OF THE STASH]",
		"UnlockOrder": 8
	}
},
```

And in the planning contract, `AllowLargerItems` and `AllowOutfits` are `true`:
```json
{
	"id": "[UUID OF THE STASH]",
	"WorldTransform": "0, 0, 0, 0, 0, 0, 0, 0, 1, 27.5, -25, 19",
	"AllowOutfits": true,
	"AllowLargerItems": true,
	"UnlockedByDefault": false
}
```

## Testing
Redeploy, and start the mission from the menu. The planning screen should let you choose between six starting locations, and have two places for smuggled items.

* If a starting location isn't in the list, check that its UUID is the same in all five places. The `Issues` page of the Campaign Editor checks all of them except the scene.
* If 47 doesn't have the right clothes on, check the name in `Equip`. It has to be an unlockable of the game, or one of our own.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
The mission is complete now, except for a proper beginning. On the next page, we'll add an intro, for when the mission starts.
