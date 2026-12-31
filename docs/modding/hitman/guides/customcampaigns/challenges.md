---
sidebar_position: 38
description: Challenges for Peacock, including the classic ones
---

# Challenges

Challenges give players a reason to come back. For this tutorial, we will make eleven of them:

| Challenge | What to do | Mastery XP |
|---|---|---|
| `No More Sidekick` | Eliminate Super Sidekick. | 2000 |
| `Sitting Duck` | Eliminate Super Targetman in the guardhouse, where he checks on his rubber duck. | 4000 |
| `Duck and Cover` | Eliminate Super Targetman with the explosive rubber duck from the guardhouse. | 4000 |
| `Duck Season` | Destroy Super Targetman's rubber duck. | 2000 |
| `Wrong Number` | Call Super Targetman with the phone in the house, and wait for him to arrive. | 2000 |
| `Boxed In` | Knock out Super Sidekick with the hammer, and hide him in the body chest. This one is redacted. | 4000 |
| `Modtown: Sniper Assassin` | Complete the mission. Eliminate the targets with a sniper rifle, and don't get spotted. | 4000 |
| `Modtown: Silent Assassin` | Complete the mission. Only kill the targets, don't get spotted, and don't let anybody find a body. | 4000 |
| `Modtown: Silent Assassin, Suit Only` | Complete the mission as a Silent Assassin, and only wear a suit. | 4000 |
| `Modtown: Suit Only` | Complete the mission, and only wear a suit. | 4000 |
| `Modtown: Classics` | Complete all the classic challenges in Modtown. | 4000 |

Challenges come from the server, so they only work with Peacock. Offline, the game doesn't have any, and the official server doesn't know ours. They all go into the plugin that we made on the [last page](peacock_plugin.md).

## How a challenge works
A challenge has a `Definition`, which is a state machine like the ones on the [Creating Objectives](objectives.md) page. It gets the same events, and it's done when it gets to `Success`. So if you can make an objective, you can make a challenge.

## The first challenge
In the plugin, below the lines for the starting locations, add a list for the challenges:
```js
	const assassinations = [
		// challenges go here
	]
```
And this is the first one, for eliminating Super Sidekick:
```js
{
	Id: "[NEW UUID]",
	Name: "UI_CHALLENGES_MODTOWN_SIDEKICK_NAME",
	ImageName: "images/campaign_demo/modtown/challenges/sidekick.jpg",
	Description: "UI_CHALLENGES_MODTOWN_SIDEKICK_DESC",
	Rewards: {
		MasteryXP: 2000
	},
	Drops: [],
	IsPlayable: true,
	IsLocked: false,
	HideProgression: false,
	CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
	Icon: "challenge_category_assassination",
	LocationId: "LOCATION_PARENT_MODLANDIA",
	ParentLocationId: "LOCATION_PARENT_MODLANDIA",
	Type: "contract",
	DifficultyLevels: [],
	OrderIndex: 10000,
	XpModifier: {},
	RuntimeType: "Hit",
	Definition: {
		Scope: "session",
		Context: {},
		States: {
			Start: {
				Kill: {
					Condition: {
						"$eq": ["$Value.RepositoryId", "[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]"]
					},
					Transition: "Success"
				}
			}
		}
	},
	Tags: [
		"story",
		"easy",
		"assassination"
	],
	InclusionData: {
		ContractIds: ["[MODTOWN MISSION UUID]"]
	}
},
```

| Field | What it does |
|---|---|
| `Id` | A new UUID, for each challenge. |
| `Name`, `Description` | Keys for the texts. Add them to the `localisation` section of the `manifest.json` file. |
| `ImageName` | The picture, in the `blobs` folder. It should have 693 x 517 pixels. |
| `Rewards.MasteryXP` | How much mastery it gives. More about that on the [next page](mastery.md). |
| `LocationId`, `ParentLocationId` | Where it's listed. |
| `InclusionData.ContractIds` | The missions where it can be done. |
| `IsLocked` | Whether it's redacted. See below. |
| `Scope` in the `Definition` | `session` means that it has to be done in a single playthrough. With `profile`, the server remembers how far you are. |

## Registering the challenges
Each challenge is in a group, such as Assassination or Feats. After the list, tell Peacock about both:
```js
	controller.challengeService.registerGroup(
		{
			Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
			Image: "images/challenges/categories/assassination/tile.jpg",
			Icon: "challenge_category_assassination",
			CategoryId: "assassination",
			Description: "UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_SIGNATUREKILL",
			OrderIndex: 0,
			Challenges: []
		},
		"LOCATION_PARENT_MODLANDIA",
		"h3"
	)
	controller.challengeService.registerChallengeList(
		assassinations,
		"assassination",
		"LOCATION_PARENT_MODLANDIA",
		"h3"
	)
```
The names of the groups are already in the game. These are the ones that we'll use:

| Group | `Name` | `Icon` | `CategoryId` |
|---|---|---|---|
| Assassination | `UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL` | `challenge_category_assassination` | `assassination` |
| Feats | `UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY` | `challenge_category_feats` | `feats` |
| Classics | `UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC` | `profile` | `classic` |

## Using our own events
The scene can send events of its own, as we did for the rubber duck. A challenge can wait for those, too. This is the whole `Definition` of `Duck Season`:
```js
Definition: {
	Scope: "session",
	Context: {},
	States: {
		Start: {
			RubberDuckDestroyed: {
				Transition: "Success"
			}
		}
	}
}
```

`Wrong Number` does the same with `PhoneMeetingStarted`, from the [Luring an NPC with a Phone](phone_meeting.md) page.

## Killing someone in a certain place
For `Sitting Duck`, Super Targetman has to die in the room with his duck. A kill doesn't say where it happened, but a trigger volume knows who is in the room. In the scene, create an entity named `Target in the Duck Room` in the `Gameplay > Triggers` node, and the others in that:

`Target in the Duck Room`:
```json
	"name": "Target in the Duck Room",
	"factory": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Duck Room Box]"],
			"postInit": true
		},
		"m_TriggerEntities": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Super Targetman]"],
			"postInit": true
		},
		"m_TriggerOnHitman": {
			"type": "bool",
			"value": false
		},
		"m_TriggerOnActorAlive": {
			"type": "bool",
			"value": true
		},
		"m_TriggerOnActorPacified": {
			"type": "bool",
			"value": true
		},
		"m_TriggerOnActorDead": {
			"type": "bool",
			"value": true
		}
	},
	"events": {
		"OnTrue": {
			"Send": ["[ID OF Target Entered the Duck Room]"]
		},
		"OnFalse": {
			"Send": ["[ID OF Target Left the Duck Room]"]
		}
	}
}
```
`Duck Room Box`:
```json
	"name": "Duck Room Box",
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
					"x": 54,
					"y": -30,
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 7.6,
				"y": 7.6,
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
`Target Entered the Duck Room`:
```json
	"name": "Target Entered the Duck Room",
	"factory": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entityblueprint",
	"properties": {
		"Name": {
			"type": "ZString",
			"value": "TargetEnteredDuckRoom"
		}
	}
}
```
`Target Left the Duck Room`:
```json
	"name": "Target Left the Duck Room",
	"factory": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entityblueprint",
	"properties": {
		"Name": {
			"type": "ZString",
			"value": "TargetLeftDuckRoom"
		}
	}
}
```

The challenge goes back and forth between two states, and the kill only counts in one of them:
```js
Definition: {
	Scope: "session",
	Context: {},
	States: {
		Start: {
			TargetEnteredDuckRoom: {
				Transition: "InTheRoom"
			}
		},
		InTheRoom: {
			TargetLeftDuckRoom: {
				Transition: "Start"
			},
			Kill: {
				Condition: {
					"$eq": ["$Value.RepositoryId", "[SUPER TARGETMAN'S REPOSITORY ENTRY UUID]"]
				},
				Transition: "Success"
			}
		}
	}
}
```

## Killing someone with a certain item
For `Duck and Cover`, it has to be the explosive duck. A kill has the item in `KillItemRepositoryId`:
```js
Definition: {
	Scope: "session",
	Context: {},
	States: {
		Start: {
			Kill: {
				Condition: {
					"$and": [
						{
							"$eq": ["$Value.RepositoryId", "[SUPER TARGETMAN'S REPOSITORY ENTRY UUID]"]
						},
						{
							"$eq": ["$Value.KillItemRepositoryId", "[THE EXPLOSIVE DUCK'S REPOSITORY ENTRY UUID]"]
						}
					]
				},
				Transition: "Success"
			}
		}
	}
}
```

`$and` means that both conditions have to be true: it's the right person, and the right item.

## Doing things in order
`Boxed In` takes two steps: knock out Super Sidekick with the hammer, and then hide him in a container.
```js
Definition: {
	Scope: "session",
	Context: {},
	States: {
		Start: {
			Pacify: {
				Condition: {
					"$and": [
						{
							"$eq": ["$Value.RepositoryId", "[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]"]
						},
						{
							"$eq": ["$Value.KillItemRepositoryId", "[THE HAMMER'S REPOSITORY ENTRY UUID]"]
						}
					]
				},
				Transition: "KnockedOut"
			}
		},
		KnockedOut: {
			BodyHidden: {
				Condition: {
					"$eq": ["$Value.RepositoryId", "[SUPER SIDEKICK'S REPOSITORY ENTRY UUID]"]
				},
				Transition: "Success"
			}
		}
	}
}
```

The second state isn't active until the first one is done, so hiding him after knocking him out with something else doesn't count.

### A redacted challenge
That one would be more fun as a surprise. Set its `Description` to `UI_UNLOCKABLE_REDACTED_DESC`, which is a text of the game itself. The menu then only shows the name, and `[REDACTED]` below it.

![challenges_redacted.jpg](/img/customcampaigns/challenges_redacted.jpg)

## The classics
Every location of the game has Silent Assassin, Suit Only, and the like. Their definitions are long, but there's no need to write them yourself. In the Peacock folder, open the `contractdata` folder and then the `_CHALLENGES.json` file of any location, such as Dubai. Look for the group with the `CategoryId` `classic`, and copy its challenges into a new list.

In each of them, change these fields:

* `Id`: a new UUID
* `Name` and `Description`: your own text keys
* `LocationId` and `ParentLocationId`: `LOCATION_PARENT_MODLANDIA`
* `InclusionData.ContractIds`: the UUID of the Modtown mission

The last one of them is for doing all of the others. Its `RequiredChallenges` list needs the new UUIDs.

In the definition of Sniper Assassin, Dubai has an extra case for one of its own kills. Remove everything with `SniperKillSierraCar`.

## Testing
Redeploy, restart the Peacock server, and start the game. The challenges should be on the page of the mission.

![challenges.jpg](/img/customcampaigns/challenges.jpg)

If one isn't done when it should be, look at the window of the Peacock server while playing. A typo in the name of an event doesn't cause an error, it just never happens.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Those challenges give mastery XP, but there's nothing to spend it on yet. On the last page, we'll add mastery levels with rewards.
