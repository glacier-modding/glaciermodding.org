---
sidebar_position: 17
description: Using pins to change what an NPC does and to react to it
---

# Pins That Affect NPCs

In the dramas, we used pins to go from one act to the next. For this tutorial, we will use pins to change how Super Targetman behaves, and to notice when something happens to him.

## How pins reach an NPC
You might expect to signal a pin on the NPC entity itself, but the game hardly ever does that. Instead, it uses small helper entities. Each one has a property that points to an NPC, or to a role in a drama, and pins that do one thing to that NPC, or tell when something happens to them.

So there are always two steps:
1. Create the helper entity, and point it to the NPC or the role.
2. Connect it: from a pin that fires at the right moment to the helper's input pin, or from the helper's output pin to something else.

These are the most useful ones:

| Entity | Points to the NPC with | Input pins | Output pins |
|---|---|---|---|
| `[modules:/zaimodifierrole.class]` | `m_pRole` | `Set`, `Clear` | |
| `[modules:/zaimodifieractor.class]` | `m_pActor` | `Set`, `Clear` | |
| `[modules:/zspeakentity_sounddef.class]` | `m_rActor` | `Start`, `Stop` | `Completed`, `Aborted` |
| `[modules:/zactordeathentity.class]` | `m_rActor` | `KillActor`, `KillByAccident`, `KillUnnoticed` | `OnDead`, `OnPacified`, `OnBodyHidden` |
| `vri_male_walkfast` and other `vri_` templates | `m_rActor` | `Set` | |
| `[modules:/zactorkeywordproxyentity.class]` | `m_rActor` | `AddKeyword`, `RemoveKeyword` | |
| `[modules:/zactoritemaction.class]` | `m_pActor` | `SetItem`, `Drop`, `Holster`, `AddToInventory` and more | `OnGetItem`, `OnNoItem` |
| `[modules:/zvipcontrollerentity.class]` | `m_rVIP` | `Evacuate` | `OnEvacuationStarted`, `OnEvacuationStandDown` |

To see all the pins of an entity, search for it on the [Pins](../pins.mdx) page. In GlacierKit, you can also right-click on an entity in the tree and click `Help`.

The examples below use the `Super Targetman Nervous` drama from the [Creating Dramas](dramas.md) page. In that drama, Super Targetman is busy, so let's make it look that way.

## Ignoring distractions
An AI modifier turns off some of the NPC's reactions. We'll use one so that Super Targetman doesn't care about coins while he is nervous.

Right-click on the `Super Targetman Nervous` node and create an entity named `Nervous AI Modifier`. Click on it and replace everything after the `parent` field with:
```json
	"name": "Nervous AI Modifier",
	"factory": "[modules:/zaimodifierrole.class].pc_entitytype",
	"blueprint": "[modules:/zaimodifierrole.class].pc_entityblueprint",
	"properties": {
		"m_pRole": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Nervous Role]",
			"postInit": true
		},
		"m_bIgnoreDistractions": {
			"type": "bool",
			"value": true
		},
		"m_bIgnoreLowNoise": {
			"type": "bool",
			"value": true
		},
		"m_bSuppressSocialGreeting": {
			"type": "bool",
			"value": true
		}
	}
}
```
Replace `[ID OF Nervous Role]` with the id of that entity.

It doesn't do anything yet. Something has to signal `Set` to turn it on, and `Clear` to turn it off. The start and the end of the drama are good moments for that, so click on the `Nervous Proxy` node, and change its `events` to:
```json
"events": {
	"OnStart": {
		"Start": ["[ID OF Nervous Act 1]"],
		"Set": ["[ID OF Nervous AI Modifier]"]
	},
	"OnDone": {
		"Clear": ["[ID OF Nervous AI Modifier]"]
	}
}
```
> If you've added `SetFalse` to `OnDone` on the [Creating Dramas](dramas.md) page, keep it next to `Clear`.

These are some of the other things that an AI modifier can turn off. They are all of the type `bool`:

| Property | The NPC ignores |
|---|---|
| `m_bIgnoreDistractions` | Distractions, like coins |
| `m_bIgnoreLowNoise` | Quiet noises |
| `m_bIgnoreSillyHitman` | 47 behaving strangely |
| `m_bIgnoreAnnoyingHitman` | 47 being annoying, for instance by standing too close |
| `m_bIgnoreWeapons` | Weapons |
| `m_bIgnoreDeadBodies` | Dead bodies |
| `m_bIgnoreAccidents` | Accidents |
| `m_bIgnoreLockdown` | A lockdown |

If the NPC should behave like this outside of a drama as well, use `[modules:/zaimodifieractor.class]`, and point `m_pActor` to the NPC instead.

## Making an NPC say something
Every voice in the game has short lines for all kinds of situations. A `zspeakentity_sounddef` entity plays one of them.

In the `Super Targetman Nervous` node, create an entity named `Nervous Speak` and replace everything after the `parent` field with:
```json
	"name": "Nervous Speak",
	"factory": "[modules:/zspeakentity_sounddef.class].pc_entitytype",
	"blueprint": "[modules:/zspeakentity_sounddef.class].pc_entityblueprint",
	"properties": {
		"m_eSoundDef": {
			"type": "EActorSoundDefs",
			"value": "Gen_CurseLow"
		},
		"m_rActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Nervous Role]",
			"postInit": true
		}
	}
}
```

We want him to say it when he gets to his first act. An act fires `OnReached` when the NPC has arrived, so click on the `Nervous Act 1` node, and change its `events` to:
```json
"events": {
	"OnReached": {
		"Start": ["[ID OF Nervous Speak]"]
	},
	"OnActTimeout": {
		"Start": ["[ID OF Nervous Act 2]"]
	}
}
```
Some other values that the game uses for `m_eSoundDef` are `Exp_ClearThroat`, `Exp_Cough`, `Exp_Think`, `Gen_Amused`, `Gen_Annoyed`, `Gen_ThumbsUp`, and `Gen_NoWay2Kidding`. The part before the `_` is the group that the line belongs to.

> The [Dialogue](#using-the-games-dialogue) section below shows how to use longer lines.

## Changing how an NPC walks
The `vri_` templates change the way that an NPC walks. Let's make Super Targetman hurry when he's nervous, and walk normally again after.

In the `Super Targetman Nervous` node, create an entity named `Walk Fast` and replace everything after the `parent` field with:
```json
	"name": "Walk Fast",
	"factory": "[assembly:/_pro/design/actor/animvariation.template?/vri_male_walkfast.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/animvariation.template?/vri_male_walkfast.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Nervous Role]",
			"postInit": true
		}
	}
}
```
And another one named `Walk Normally`:
```json
	"name": "Walk Normally",
	"factory": "[assembly:/_pro/design/actor/animvariation.template?/vri_default.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/animvariation.template?/vri_default.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_rActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman]",
			"postInit": true
		}
	}
}
```
There is no pin to turn off a walk, so we go back by setting the default one. That one points to the NPC instead of the role, because the role is empty once the drama is done.

Then add them to the `events` of the `Nervous Proxy` node:
```json
"events": {
	"OnStart": {
		"Start": ["[ID OF Nervous Act 1]"],
		"Set": ["[ID OF Nervous AI Modifier]", "[ID OF Walk Fast]"]
	},
	"OnDone": {
		"Clear": ["[ID OF Nervous AI Modifier]"],
		"Set": ["[ID OF Walk Normally]"]
	}
}
```

## Knowing when an NPC is dead or knocked out
A `zactordeathentity` works the other way around: it tells us when something has happened to the NPC.

Right-click on the `NPCs > Super Targetman` node and create an entity named `Super Targetman Death`. Replace everything after the `parent` field with:
```json
	"name": "Super Targetman Death",
	"factory": "[modules:/zactordeathentity.class].pc_entitytype",
	"blueprint": "[modules:/zactordeathentity.class].pc_entityblueprint",
	"properties": {
		"m_rActor": {
			"type": "SEntityTemplateReference",
			"value": "[ID OF Super Targetman]",
			"postInit": true
		}
	},
	"events": {
		"OnDead": {
			"SetTrue": ["[ID OF Super Targetman Is Down]"]
		},
		"OnPacified": {
			"SetTrue": ["[ID OF Super Targetman Is Down]"]
		}
	}
}
```
In the same place, create an entity named `Super Targetman Is Down`:
```json
	"name": "Super Targetman Is Down",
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
`OnDead` fires when he is killed, and `OnPacified` when he is knocked out. Either way, the mission now remembers that he is down, and anything can use that as a condition. We'll use it on the next page.

The same entity can also kill the NPC, with its `KillActor` pin. The game uses `KillByAccident` for things like a trap in the scenery, so that it counts as an accident.

## Logic between pins
You don't have to connect two entities directly. These are useful in between:

| Entity | What it does |
|---|---|
| `[assembly:/_pro/design/logic.template?/timersimple.entitytemplate]` | Waits. Signal `In`, and `Out` fires after `Delay time (ms)` milliseconds. |
| `[assembly:/_pro/design/logic/valuebool.template?/valuebool_basic.entitytemplate]` | Remembers true or false. Has `SetTrue`, `SetFalse`, `OnTrue`, and `OnFalse`. |
| `[assembly:/_pro/design/logic/valuebool.template?/valuebool_operation.entitytemplate]` | Combines the conditions in `m_aValues`, with `m_eEvaluation` set to `ALL`, `ANY`, or `NONE`. Has `OnTrue` and `OnFalse`. |
| `[assembly:/_pro/design/logic/signalpipes.template?/voidsignalonce_simple.entitytemplate]` | Lets only the first signal through, from `Signal` to `Out`. |
| `[modules:/zsignalrandomrouteentity_void.class]` | Sends a signal from `In` to a random one of `Out1`, `Out2` and so on, up to `m_nMaxOutPinNum`. |

For instance, connect the `OnActTimeout` of an act to `In` of a random route, and its `Out1` and `Out2` to the `Start` of two different acts, and the NPC does something different each time.

## Using the game's dialogue
To use a spoken line from the game, use the `[assembly:/_pro/design/actor/spsystem.template?/actoroneliner.entitytemplate]` template. Point `m_rActor` to the role, and set `m_pAudioEvent` to the line, which is a path that ends in `.sweetdialog].pc_dialogevent`. Signal `Start` to play it, and `Completed` fires when the line is over, so you can wait for it before you go on.

The easiest way to find a line is to open the scenario of a mission in GlacierKit, search for `oneliner` in the tree, and copy the `m_pAudioEvent` property. The line is spoken by the actor who recorded it, no matter which NPC you use it on.

## Testing
Press the save button, redeploy, relaunch, and start the mission. When Super Targetman gets nervous, he should walk faster and say something, and a coin shouldn't distract him.

![npc_pins_nervous.jpg](/img/customcampaigns/npc_pins_nervous.jpg)

To test one entity at a time, connect GlacierKit to the game, open the entity, right-click on the name of the pin in its `events` and click `Signal pin in-game`.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
All of this was about one NPC. On the next page, we'll add another one, and have them talk to each other.
