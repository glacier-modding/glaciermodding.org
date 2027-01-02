---
sidebar_position: 43
description: Challenges for Peacock, including the classic ones
---

# Challenges

Challenges give players a reason to come back. For this tutorial, we will make twenty of them:

| Challenge | What to do | Mastery XP |
|---|---|---|
| `No More Sidekick` | Eliminate Super Sidekick. | 2000 |
| `Sitting Duck` | Eliminate Super Targetman in the guardhouse, where he checks on his rubber duck. | 4000 |
| `Duck and Cover` | Eliminate Super Targetman with the explosive rubber duck from the guardhouse. | 4000 |
| `Bring Down the House` | Drop the chandelier on Super Targetman. | 4000 |
| `Straight Shot` | Assassinate a target with a headshot. | 2000 |
| `Tasteless, Traceless` | Assassinate a target with lethal poison. | 2000 |
| `Someone Could Hurt Themselves` | Assassinate a target in an accident. | 2000 |
| `Hold My Hair` | Assassinate a target by drowning them. | 2000 |
| `Piano Man` | Assassinate a target with the fiber wire. | 2000 |
| `Versatile Assassin` | Do the five challenges above. | 4000 |
| `Chameleon` | Wear every disguise in Modtown. | 4000 |
| `Duck Season` | Destroy Super Targetman's rubber duck. | 2000 |
| `Wrong Number` | Call Super Targetman with the phone in the house, and wait for him to arrive. | 2000 |
| `Let's keep goin'!` | Drive off the cliff on the motorcycle. | 4000 |
| `Boxed In` | Knock out Super Sidekick with the hammer, and hide him in the body chest. This one is redacted. | 4000 |
| `Sleeping with the Fishes` | Drown Super Targetman in the pond. This one is redacted too. | 4000 |
| `Modtown: Sniper Assassin` | Complete the mission. Eliminate the targets with a sniper rifle, and don't get spotted. | 4000 |
| `Modtown: Silent Assassin` | Complete the mission. Only kill the targets, don't get spotted, and don't let anybody find a body. | 4000 |
| `Modtown: Silent Assassin, Suit Only` | Complete the mission as a Silent Assassin, and only wear a suit. | 4000 |
| `Modtown: Suit Only` | Complete the mission, and only wear a suit. | 4000 |
| `Modtown: Classics` | Complete all the classic challenges in Modtown. | 4000 |

Challenges come from the server, so they only work with Peacock. Offline, the game doesn't have any, and the official server doesn't know ours. They all go into the plugin that we made on the [last page](peacock_plugin.md).

## How a challenge works
A challenge has a `Definition`, which is a state machine like the ones on the [Creating Objectives](objectives.md) page. It gets the same events, and it's done when it gets to `Success`. So if you can make an objective, you can make a challenge.

## With the Campaign Editor
1. Go to `Destinations`, open `Modtown`, and go to `Challenges`.
2. Click `New challenge`. Enter the name and the description from the table above, choose the category, and click `Add`.
3. For `How it gets completed`, choose what the player has to do, and fill in the fields below it.
4. Set the `Reward (mastery XP)`, and give it an image.

![editor_challenges.jpg](/img/customcampaigns/editor_challenges.jpg)

These are the ones that we need:

| Challenge | Category | `How it gets completed` |
|---|---|---|
| `No More Sidekick` | `Assassination` | `Eliminate someone` |
| `Sitting Duck` | `Assassination` | `Eliminate someone in a place`, with the events `TargetEnteredDuckRoom` and `TargetLeftDuckRoom` |
| `Duck and Cover` | `Assassination` | `Eliminate someone with an item` |
| `Bring Down the House` | `Assassination` | `Eliminate someone with a trap` |
| `Sleeping with the Fishes` | `Feats` | `Eliminate someone in a place, in a certain way`, with `Drowning` and the events `TargetCameToPond` and `TargetLeftPond` |
| `Chameleon` | `Discovery` | `Wear every disguise` |
| `Duck Season` | `Feats` | `An event from the scene`, which is `RubberDuckDestroyed` |
| `Wrong Number` | `Feats` | `An event from the scene`, which is `PhoneMeetingStarted` |
| `Let's keep goin'!` | `Feats` | `Leave through an exit` |
| `Boxed In` | `Feats` | `Knock someone out with an item, then hide them` |

The others only take two clicks:

* `Add Versatile Assassin` adds the five challenges for different kinds of kills, and the one for doing all of them.
* `Add the classics` adds Silent Assassin, Suit Only, Sniper Assassin and the like. Their names start with the one of the mission, so shorten them to `Modtown`.

For an item, a trap, an exit or a disguise that the editor doesn't list, enter the UUID. They're the same ones as in the sections below.

To see a challenge as JSON, or to write one that isn't in the list, click `Show the JSON`.

Two things are still up to you. The events for the places come from [trigger volumes in the scene](#killing-someone-in-a-certain-place), and a [redacted challenge](#a-redacted-challenge) has to be changed in the plugin.

:::info Under the hood
The rest of this page shows what each challenge looks like in the plugin, and how it works. To write them by hand instead, follow these steps.
:::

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
| Discovery | `UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION` | `challenge_category_discovery` | `discovery` |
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
For `Sitting Duck`, Super Targetman has to die in the room with his duck. A kill doesn't say where it happened, but a trigger volume knows who is in the room. We already have one there, `Target in the Duck Room` from the [Creating Objectives](objectives.md) page, so it only needs two more events:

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
			"Send": ["[ID OF Target Entered the Duck Room]"],
			"SetTrue": ["[ID OF Target Is at the Duck]"]
		},
		"OnFalse": {
			"Send": ["[ID OF Target Left the Duck Room]"],
			"SetFalse": ["[ID OF Target Is at the Duck]"]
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

## Killing someone with a trap
For `Bring Down the House`, he has to die under the [chandelier](chandelier.md). A kill that comes from a set piece has the id of it in `SetPieceId`:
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
							"$eq": ["$Value.SetPieceId", "[THE CHANDELIER'S SET PIECE ID]"]
						}
					]
				},
				Transition: "Success"
			}
		}
	}
}
```

That's the `m_sId` in the template of the chandelier, `0f10f4d2-e959-4505-9d2d-5d04ff39c6bf`. It's the same for every copy of the template. To find the one of another trap, do it once, and look at the `Kill` event in the window of the Peacock server.

## Leaving through a certain exit
`Let's keep goin'!` is for those who take the [motorcycle](exit_cutscenes.md). When 47 uses an exit, the game sends `exit_gate`, with the id of that exit:
```js
Definition: {
	Scope: "session",
	Context: {},
	States: {
		Start: {
			exit_gate: {
				Condition: {
					"$eq": ["$Value.RepositoryId", "[THE MOTORCYCLE EXIT'S ID]"]
				},
				Transition: "Success"
			}
		}
	}
}
```

The id is the `m_sId` of the `Motorcycle Exit` entity.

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

`Sleeping with the Fishes` is the other one. Super Targetman has to drown in the [pond](tall_grass.md#drowning-in-the-pond), and not in the toilet. So it's like `Sitting Duck`, with one more condition. It needs its own trigger volume, next to `Target in the Duck Room`:

`Target at the Pond`:
```json
	"name": "Target at the Pond",
	"factory": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/markup/volumetrigger.template?/volumetriggercharacter.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_Boxes": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF Pond Box]"],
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
			"Send": ["[ID OF Target Came to the Pond]"]
		},
		"OnFalse": {
			"Send": ["[ID OF Target Left the Pond]"]
		}
	}
}
```
`Pond Box`:
```json
	"name": "Pond Box",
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
					"z": 1.5
				}
			}
		},
		"m_vGlobalSize": {
			"type": "SVector3",
			"value": {
				"x": 12,
				"y": 12,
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
`Target Came to the Pond`:
```json
	"name": "Target Came to the Pond",
	"factory": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entityblueprint",
	"properties": {
		"Name": {
			"type": "ZString",
			"value": "TargetCameToPond"
		}
	}
}
```
`Target Left the Pond`:
```json
	"name": "Target Left the Pond",
	"factory": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/online/contractstemplates.template?/repositoryitemevent.entitytemplate].pc_entityblueprint",
	"properties": {
		"Name": {
			"type": "ZString",
			"value": "TargetLeftPond"
		}
	}
}
```

The challenge goes back and forth between two states again, with the events `TargetCameToPond` and `TargetLeftPond`. This is the `Condition` of the `Kill`:
```js
"$and": [
	{
		"$eq": ["$Value.RepositoryId", "[SUPER TARGETMAN'S REPOSITORY ENTRY UUID]"]
	},
	{
		"$eq": ["$Value.KillMethodStrict", "accident_drown"]
	}
]
```

## The Chameleon challenge
Most locations have a challenge for wearing every disguise. The event for that is `Disguise`, and its value is the UUID of the outfit:
```js
Definition: {
	Constants: {
		EligibleDisguises: [
			"[UUID OF THE STAFF'S OUTFIT]",
			"[UUID OF THE GUARDS' OUTFIT]",
			"[UUID OF THE DJ'S OUTFIT]",
			"[UUID OF SUPER SIDEKICK'S OUTFIT]"
		]
	},
	Context: {
		DisguiseEquipped: []
	},
	ContextListeners: {
		DisguiseEquipped: {
			count: "($.DisguiseEquipped).Count",
			total: "($.EligibleDisguises).Count",
			type: "challengecounter"
		}
	},
	Scope: "profile",
	States: {
		Start: {
			Disguise: [
				{
					Condition: {
						"$any": {
							"?": {
								"$eq": ["$.#", "$Value"]
							},
							in: "$.EligibleDisguises"
						}
					},
					Actions: {
						"$pushunique": ["DisguiseEquipped", "$Value"]
					}
				},
				{
					Condition: {
						"$all": {
							"?": {
								"$any": {
									"?": {
										"$eq": ["$.#", "$.##"]
									},
									in: "$.DisguiseEquipped"
								}
							},
							in: "$.EligibleDisguises"
						}
					},
					Transition: "Success"
				}
			]
		}
	}
}
```

| Part | What it does |
|---|---|
| `EligibleDisguises` | The outfits that count. Use the ids of the outfits, like in the `m_RepositoryId` of a disguise. |
| `$pushunique` | Adds the disguise to the list, unless it's already there. |
| `$all` | Checks whether each of them is in the list now. |
| `ContextListeners` | Shows how many there are, such as `2/4`, in the menu. |
| `Scope` | It's `profile`, so the disguises don't have to be found in a single playthrough. |

Only list disguises that 47 can really get. If someone has one that he can't take, nobody can finish the challenge.

## The Versatile Assassin challenges
Every location of the game also has five challenges for different kinds of kills, and a sixth one for doing all of them. The five only differ in one condition, and work with any target. This is the one for a headshot:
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
							"$eq": ["$Value.IsTarget", true]
						},
						{
							"$eq": ["$Value.IsHeadshot", true]
						}
					]
				},
				Transition: "Success"
			}
		}
	}
}
```

And these are the conditions of all five:

| Challenge | Second condition |
|---|---|
| `Straight Shot` | `{"$eq": ["$Value.IsHeadshot", true]}` |
| `Tasteless, Traceless` | `{"$eq": ["$Value.KillClass", "poison"]}` |
| `Someone Could Hurt Themselves` | `{"$eq": ["$Value.Accident", true]}` |
| `Hold My Hair` | `{"$eq": ["$Value.KillMethodStrict", "accident_drown"]}` |
| `Piano Man` | `{"$eq": ["$Value.KillItemCategory", "fiberwire"]}` |

A kill can count for more than one of them. Someone who drowns in a toilet also died in an accident. But lethal poison isn't an accident, even though the guards treat the body as one.

### A challenge for doing other challenges
`Versatile Assassin` doesn't look at the kills. It waits for the other challenges:
```js
Definition: {
	Constants: {
		RequiredChallenges: [
			"[UUID OF STRAIGHT SHOT]",
			"[UUID OF TASTELESS, TRACELESS]",
			"[UUID OF SOMEONE COULD HURT THEMSELVES]",
			"[UUID OF HOLD MY HAIR]",
			"[UUID OF PIANO MAN]"
		]
	},
	Context: {
		CompletedChallenges: []
	},
	ContextListeners: {
		CompletedChallenges: {
			comparand: "$.RequiredChallenges",
			type: "challengetree"
		}
	},
	Scope: "profile",
	States: {
		Start: {
			ChallengeCompleted: [
				{
					"$pushunique": ["CompletedChallenges", "$Value.ChallengeId"]
				},
				{
					Condition: {
						"$all": {
							"?": {
								"$any": {
									"?": {
										"$eq": ["$.#", "$.##"]
									},
									in: "$.CompletedChallenges"
								}
							},
							in: "$.RequiredChallenges"
						}
					},
					Transition: "Success"
				}
			]
		}
	}
}
```

| Part | What it does |
|---|---|
| `RequiredChallenges` | The `Id` of each challenge that has to be done. |
| `ContextListeners` | Shows how many of them are done, such as `2/5`, in the menu. |
| `Scope` | It's `profile` here, so they can be done in different playthroughs. |
| `ChallengeCompleted` | The event that Peacock sends when a challenge is done. The first part adds it to the list, and the second one checks whether they're all there. |

For the list in the description, put each name between `<li>` and `</li>` in the `localisation` text.

![challenges_versatile.jpg](/img/customcampaigns/challenges_versatile.jpg)

Make sure that all of them can be done in your mission. In Modtown, the fiber wire is in the default loadout, the guards have guns, and there is a toilet, rat poison and lethal poison from the [Poison](poison.md) page.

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
