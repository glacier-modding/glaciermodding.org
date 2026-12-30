---
sidebar_position: 21
description: Required and optional objectives, and the events behind them
---

# Creating Objectives

Our mission has one objective: eliminating Super Targetman. For this tutorial, we will add three more, each of a different kind:

| Objective | Kind | Required |
|---|---|---|
| Eliminate Super Targetman | Kill | Yes |
| Get the kill list | Collect an item | Yes |
| Eliminate Super Sidekick | Kill | No |
| Destroy the rubber duck | Something that we made ourselves | No |

## How objectives work
The objectives are in the mission contract, and not in the scene. While the mission is running, the game sends events to the server for everything that happens: `Kill` when an NPC dies, `ItemPickedUp` when 47 picks something up, and many more. Each objective waits for its own event, and checks whether it is about the right thing.

These are the most important fields of an objective:

| Field | What it does |
|---|---|
| `Id` | A UUID of its own. Generate a new one for each objective in the `Text tools` of GlacierKit. |
| `Category` | `primary` for a required objective, and `secondary` for an optional one. The exit only appears once all the required ones are done. |
| `ObjectiveType` | `kill`, `setpiece`, or `custom`. This is for how it is shown. |
| `BriefingName`, `BriefingText`, `Image` | What the mission menu shows. |
| `HUDTemplate` | `display` is the text in the mission. `optional` marks it as optional there. |
| `Definition` | The states of the objective, and the events that move it from one to the next. |

`Definition` is a state machine. The objective begins in the `Start` state, and it's done when it gets to the `Success` state. There is also a `Failure` state, for objectives that can fail.

## The required kill
Open the `shared/Mission Contracts/mission_modtown.contract.json` file. We made this objective on the [Creating a New Mission](scene_new.md) page already:
```json
{
	"Id": "[NEW GENERATED UUID]",
	"Category": "primary",
	"ObjectiveType": "setpiece",
	"DisplayAsKillObjective": true,
	"ForceShowOnLoadingScreen": true,
	"IsHidden": false,
	"BriefingName": "$($repository [SUPER TARGETMAN'S REPOSITORY ENTRY UUID]).Name",
	"Image": "images/campaign_demo/modtown/super_targetman.jpg",
	"HUDTemplate": {
		"display": "Eliminate Super Targetman"
	},
	"BriefingText": "Eliminate Super Targetman",
	"SuccessEvent": {
		"EventName": "Kill",
		"EventValues": {
			"RepositoryId": "[SUPER TARGETMAN'S REPOSITORY ENTRY UUID]"
		}
	}
}
```
With `SuccessEvent`, it waits for a single event. That is the short way to write an objective, and it's enough for a kill.

## Collecting an item
On the [last page](items_hiding_places.md), we gave Super Targetman a USB stick. Add this to the `Objectives` array:
```json
{
	"Id": "[NEW GENERATED UUID]",
	"Category": "primary",
	"ObjectiveType": "custom",
	"ForceShowOnLoadingScreen": true,
	"Image": "images/unlockables/item_perspective_c50f7a57-9e72-4029-b6f5-5ca125ee44ed_0.jpg",
	"BriefingName": "Get the Kill List",
	"BriefingText": "Super Targetman carries a USB stick with a kill list on it. Take it from him.",
	"HUDTemplate": {
		"display": "Get the kill list from Super Targetman",
		"iconType": 17
	},
	"Type": "statemachine",
	"Definition": {
		"Scope": "session",
		"Context": {
			"Targets": [
				"[KILL LIST'S REPOSITORY ENTRY UUID]"
			]
		},
		"States": {
			"Start": {
				"ItemPickedUp": {
					"Condition": {
						"$inarray": {
							"in": "$.Targets",
							"?": {
								"$eq": [
									"$.#",
									"$Value.RepositoryId"
								]
							}
						}
					},
					"Transition": "Success"
				}
			}
		}
	}
}
```
Replace `[KILL LIST'S REPOSITORY ENTRY UUID]` with the UUID of its repository entry.

Here is what happens in the `Definition`:
* `Context` has our own values. `Targets` is a list with the repository id of the USB stick.
* In the `Start` state, the objective waits for the `ItemPickedUp` event.
* `Condition` checks whether the `RepositoryId` of the item that was picked up is in the list. `$Value` is what came with the event.
* If it is, `Transition` goes to `Success`.

There can be more than one id in `Targets`, for instance when there are two copies of a document, and one of them is enough.

## An optional kill
The one for Super Sidekick is `secondary`, so the mission can be finished without it:
```json
{
	"Id": "[NEW GENERATED UUID]",
	"Category": "secondary",
	"ObjectiveType": "kill",
	"DisplayAsKillObjective": true,
	"ExcludeFromScoring": true,
	"Image": "images/campaign_demo/modtown/super_sidekick.jpg",
	"BriefingName": "$($repository [SUPER SIDEKICK'S REPOSITORY ENTRY UUID]).Name",
	"BriefingText": "Eliminate Super Sidekick",
	"HUDTemplate": {
		"optional": true,
		"display": "Eliminate Super Sidekick"
	},
	"Type": "statemachine",
	"Definition": {
		"Scope": "session",
		"Context": {
			"Targets": [
				"[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]"
			]
		},
		"States": {
			"Start": {
				"Kill": {
					"Condition": {
						"$inarray": {
							"in": "$.Targets",
							"?": {
								"$eq": [
									"$.#",
									"$Value.RepositoryId"
								]
							}
						}
					},
					"Transition": "Success"
				}
			}
		}
	}
}
```
Replace `[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]` with the UUID of his repository entry, in both places.

* `"optional": true` in the `HUDTemplate` shows it as optional.
* `ExcludeFromScoring` keeps it out of the rating.

If NPCs are not a target, killing them costs points. Because he is listed in an objective, he doesn't count as a non-target.

## An objective for anything else
The game doesn't have an event for every prop. For those, the scene can send an event of its own.

### The rubber duck
In the `scenario_modtown.entity.json` file, right-click on the `Gameplay > Setpieces` node and create an entity named `Rubber Duck`:
```json
	"name": "Rubber Duck",
	"factory": "[assembly:/_pro/design/setpieces/unique/setpiece_sniperchallenge_unique.template?/sc_rubber_duck.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/setpieces/unique/setpiece_sniperchallenge_unique.template?/sc_rubber_duck.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_mTransform": {
			"type": "SMatrix43",
			"value": {
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 200
				},
				"position": {
					"x": 14.5,
					"y": -3.2,
					"z": 1
				}
			}
		},
		"Texture2D_01": {
			"type": "ZRuntimeResourceID",
			"value": "[assembly:/_pro/environment/textures/constants/color_yellow.texture?/diffuse_b.tex](ascolormap).pc_tex"
		},
		"m_eidParent": {
			"type": "SEntityTemplateReference",
			"value": "fffffffffffffffe",
			"postInit": true
		}
	},
	"events": {
		"OnHit": {
			"Send": ["[ID OF Rubber Duck Destroyed]"]
		}
	}
}
```
This duck is from the sniper missions. It bursts when it is shot, and its `OnHit` pin fires. Hitting it with something doesn't work, so 47 needs a gun for this one. `Texture2D_01` is its color.

### Sending the event
In the same place, create an entity named `Rubber Duck Destroyed`:
```json
	"name": "Rubber Duck Destroyed",
	"factory": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entityblueprint",
	"properties": {
		"Name": {
			"type": "ZString",
			"value": "RubberDuckDestroyed"
		}
	}
}
```
When it gets the `Send` signal, it sends an event with the name in `Name`. You can choose that name yourself, as long as the objective uses the same one.

`Send` can come from any pin. Connect it to `OnTrue` of a [trigger volume](trigger_volumes.md) and you have an objective to go somewhere, or to `EndDumpingBody` of the chest for an objective to hide a body.

### The objective
```json
{
	"Id": "[NEW GENERATED UUID]",
	"Category": "secondary",
	"ObjectiveType": "custom",
	"ExcludeFromScoring": true,
	"Image": "images/campaign_demo/modtown/rubber_duck.jpg",
	"BriefingName": "Destroy the Rubber Duck",
	"BriefingText": "Super Targetman loves the rubber duck on the desk. Destroy it.",
	"HUDTemplate": {
		"optional": true,
		"display": "Destroy the rubber duck",
		"iconType": 17
	},
	"Type": "statemachine",
	"Definition": {
		"Scope": "session",
		"States": {
			"Start": {
				"RubberDuckDestroyed": {
					"Transition": "Success"
				}
			}
		}
	}
}
```
This one doesn't need a condition, since nothing else sends that event.

It also needs a picture for the mission menu. Save one as `blobs/images/campaign_demo/modtown/rubber_duck.jpg`, with 693 x 517 pixels like the others.

## More that objectives can do
| To do this | Use this |
|---|---|
| Only show an objective when another one is done | `"Activation": { "$eq": ["$[ID OF THE OTHER OBJECTIVE]", "Completed"] }` |
| Fail an objective | `"Transition": "Failure"` |
| Do something several times | `"Actions": { "$inc": "Count" }` with a `Count` in the `Context`, and a second state with a `Condition` on it |
| Give the player limited time | `"$timer": { "Condition": { "$after": 30 }, "Transition": "Failure" }` in a state |

The best examples are the contracts of the game itself. [Peacock](https://github.com/thepeacockproject/Peacock/tree/master/contractdata) has all of them as JSON files, sorted by location.

## Testing
Objectives only work when the mission is started from the menu, as that's what loads the contract. Press the save button, redeploy, relaunch, and start the mission.

* The mission menu should list all four objectives, two of them as optional.
* In the mission, each objective should be checked off when you've done it.
* Once Super Targetman is dead and 47 has the kill list, the exit should open, even with the optional ones still left.

This works in offline mode as well as with Peacock.

![objectives_briefing.jpg](/img/customcampaigns/objectives_briefing.jpg)

If an objective isn't checked off, check that the name of the event is exactly the same in the scene and in the contract.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) and [mission_modtown.contract.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/content/Mission%20Contracts/mission_modtown.contract.json) in the Hitman Campaign Demo mod.

## Next Steps
Our mission now has NPCs with something to do, who react to each other and to 47, and objectives to go with it. On the next page, we'll add an intro, for when the mission starts.
