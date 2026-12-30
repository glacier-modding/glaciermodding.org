---
sidebar_position: 22
description: Playing an intro when the mission starts
---

# Adding an Intro Sequence

Most missions of the game start with a short intro. For this tutorial, we will add one to Modtown: the camera moves towards the building, we see two guards in a discussion, and then 47 arrives.

![sequences_intro_guards.jpg](/img/customcampaigns/sequences_intro_guards.jpg)

This page is about getting a sequence into the mission. To make your own cameras and animations, use Blender. The [Editing Camera Sequences](/docs/modding/hitman/tools/blender/tutorials/editing_sequences) tutorial has all the details about that.

## What is a sequence?
The game calls its cutscenes sequences. Everything that happens in one is on a timeline, made of these entities:

| Entity | What it does |
|---|---|
| `ZSequenceEntity` | The sequence itself. It has the length, and the list of tracks. |
| Active camera track | Says which camera we look through, and when. Its items are the cuts. |
| `EntityTrack` groups | One for each camera or NPC that does something. Its `m_targetEntity` is the entity that it's about. |
| Trajectory tracks | Where that entity is, with curves for the position and rotation. |
| Animation tracks | Which animation an NPC plays, and when. |

All of the positions in the sequence are positions in the scene, so they have to fit your level.

## Adding the guards
First, we need two guards, one on each side of the door. We'll use an outfit from the game, in the same way as on the [Adding Civilians](civilians.md) page.

In GlacierKit, open the `outfits_gecko.brick` file from the `Game content` tab again. In the tree, right-click on the `Golden_Guard_PenthouseGuard_M_PRO176606` node, click `Clipboard > Copy`, and paste it on the `Scene` node of the `outfits_modtown.entity.json` file. Press the save button.

In the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > NPCs` node and create an entity named `Guard 01`. Replace everything after the `parent` field with:
```json
	"name": "Guard 01",
	"factory": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entityblueprint",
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
					"x": 12.1,
					"y": 1.8,
					"z": 0
				}
			}
		},
		"RepositoryId": {
			"type": "ZGuid",
			"value": "16c1020a-98dc-46d6-a992-3212b6e8a5de"
		},
		"m_OutfitRepositoryID": {
			"type": "ZGuid",
			"value": "f0a52fef-608a-4fa8-9fd6-bd5c15506188"
		},
		"m_nOutfitVariation": {
			"type": "int32",
			"value": 0
		},
		"m_sActorName": {
			"type": "ZString",
			"value": "Zaheer Pasha"
		},
		"m_nOutfitCharset": {
			"type": "int32",
			"value": 0
		},
		"m_nWeaponIndex": {
			"type": "int32",
			"value": 1
		},
		"m_nGrenadeIndex": {
			"type": "int32",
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
		],
		"Replicable": [
			"fffffffffffffffe"
		]
	}
}
```
The outfit is one for guards, so that already makes him a guard: he reacts to crimes, and he shoots. `m_nWeaponIndex` and `m_nGrenadeIndex` choose what he carries from the list of the outfit.

Then make a copy of him, named `Guard 02`. These are the differences:

| Guard | `RepositoryId` | `m_sActorName` | Position | `m_nOutfitVariation` | `z` rotation |
|---|---|---|---|---|---|
| `Guard 01` | `16c1020a-98dc-46d6-a992-3212b6e8a5de` | `Zaheer Pasha` | `12.1, 1.8, 0` | `0` | `90` |
| `Guard 02` | `18c92a85-067f-465f-9dad-e526ee1d5077` | `Sayyed Arif` | `12.1, -1.8, 0` | `1` | `90` |

They don't have a drama, so they stay where they are.

![sequences_guards.jpg](/img/customcampaigns/sequences_guards.jpg)

## Adding the sequence
A sequence has a lot of entities, so we won't make them all by hand. Download the [seq_modtown_intro.entity.json](/files/customcampaigns/seq_modtown_intro.entity.json) file, and save it outside of your mod folder, as we only need it to copy from. Open it in GlacierKit.

In the tree, right-click on the `SEQ_Modtown_Intro Origin` node and click `Clipboard > Copy`. In the `scenario_modtown.entity.json` file, right-click on the `Scenario_Modtown > CutScenes` node and click `Clipboard > Paste`.

### Pointing it to the guards
The sequence doesn't know our guards yet. In the pasted `SEQ_Modtown_Intro` node, click on the `EntityTrack_Guard 01` node, and set its `m_targetEntity` to the id of the `NPCs > Guard 01` entity:
```json
		"m_targetEntity": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Guard 01]",
			"postInit": true
		},
```
Do the same for `EntityTrack_Guard 02` with the id of `Guard 02`.

## Starting it with the mission
Nothing plays the sequence yet. The game has a template that plays one as soon as 47 is in the scene.

Right-click on the `CutScenes` node and create an entity named `Intro Director`. Replace everything after the `parent` field with:
```json
	"name": "Intro Director",
	"factory": "[assembly:/_pro/design/screenplay/sequence.template?/herospawnsequencedirector.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/screenplay/sequence.template?/herospawnsequencedirector.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rSpawner": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Outside]",
			"postInit": true
		},
		"m_aSequences": {
			"type": "TArray<SEntityTemplateReference>",
			"value": ["[ID OF SEQ_Modtown_Intro]"],
			"postInit": true
		},
		"m_bOriginalCameraDisabled": {
			"type": "bool",
			"value": false
		},
		"m_nPriority": {
			"type": "uint32",
			"value": 200
		}
	}
}
```
* `m_rSpawner` is the `HeroSpawn` entity where 47 starts, which is named `Outside` in our scenario.
* `m_aSequences` is the list of sequences to play.

If your mission has more than one starting location, create a director for each of them, with its own sequence.

Press the save button, redeploy, relaunch, and start the mission. The intro should play, and after 13 seconds you should be in control of 47.

## How it works
Look around in the `SEQ_Modtown_Intro` node to see how it's made. All the times are in ticks, and there are 1048576 ticks in a second.

### The cuts
The items of the `Active Camera Track` are the three shots:

| Time | Camera | What we see |
|---|---|---|
| 0 to 3.5 seconds | `Cam_Town` | The building, with Super Targetman and Super Sidekick on their way to the desk |
| 3.5 to 10.5 seconds | `Cam_Guards` | The two guards |
| 10.5 to 13 seconds | `Cam_47` | 47, who has just arrived |

![sequences_intro_town.jpg](/img/customcampaigns/sequences_intro_town.jpg)

The last shot is from behind 47, close to where the normal camera is, so that it changes over smoothly.

### The guards
A guard has two things on the timeline.

The animation track plays two animations from the game, one after the other. While one guard complains with `angry_gesture_7sec_02`, the other one does `angry_listen_01`.

The trajectory track puts them where we need them. While they talk they stand in front of each other, but that isn't where they stand guard. So the track has two items:

| Item | Time | Where |
|---|---|---|
| `Talking Spot` | 0 to 10.5 seconds | Next to the building, facing each other |
| `Own Spot` | 10.5 to 13 seconds | At their place beside the door |

When a sequence is over, the NPCs go back to where they were before it. If that happens while the player is looking, they jump. That is why `Own Spot` begins at the same moment as the shot of 47, with the building behind the camera: they are back at the door before anyone can see it.

### The other NPCs
The mission is already running during the intro. Super Targetman and the civilians simply go on with their dramas, so they need nothing in the sequence.

### Without control of 47
`m_bCanBeInterrupted` and `m_bLetterbox` of the `ZSequenceEntity` say whether the player can skip it, and whether it has black bars. The Blender tutorial explains how to [start at once, without control of 47](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#1-start-at-once-without-control-of-47), and how to [fade out the black bars](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#2-fade-out-the-black-bars).

## Making your own
Changing the curves by hand gets old quickly. With the Blender add-on, you can import the sequence with the level around it, move the cameras, change the cuts and the animations, and export it again. Follow these parts of the [Editing Camera Sequences](/docs/modding/hitman/tools/blender/tutorials/editing_sequences) tutorial:

1. [Load the level with NavKit](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#2-load-the-level-with-navkit), so that you can see what the cameras see.
2. [Import the sequences](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#3-import-the-sequences). Choose the `scenario_modtown.entity.json` file.
3. [Edit the cameras](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#5-edit-the-cameras), and [change the timing and the cuts](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#6-change-the-timing-and-the-cuts).
4. [Export](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#8-export) it.

It also has a complete example of [a new camera intro for 47](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#example-a-new-camera-intro-for-47), and of [cutting to two characters talking](/docs/modding/hitman/tools/blender/tutorials/editing_sequences#3-cut-to-two-characters-talking).

## Playing a sequence later
A sequence doesn't have to be an intro. Signal the `Start` pin of the `ZSequenceEntity`, for instance from `OnTrue` of a [trigger volume](trigger_volumes.md), and it plays at that moment. Its `Stopped` pin fires when it's over.

## If it doesn't play
* Check that `m_rSpawner` of the `Intro Director` is the `HeroSpawn` that you start at, and that `m_aSequences` has the id of the `SEQ_Modtown_Intro` node, and not the one of `SEQ_Modtown_Intro Origin`.
* If the guards aren't in the shot, check the `m_targetEntity` of their `EntityTrack` groups.
* If the guards are invisible, check that their outfit is in the `outfits_modtown.entity.json` file.

## Making a new release
We've added a lot, so now would be a good time to make a new GitHub release. Follow a similar procedure as we did on the [Committing to GitHub](github_commit.md) page.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
Our mission now has a beginning, objectives, and a town full of NPCs. On the last page, we'll make the campaign complete in online mode with a Peacock plugin.
