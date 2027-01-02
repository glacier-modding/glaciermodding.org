---
sidebar_position: 26
description: NPCs who see through a disguise
---

# Enforcers

A disguise shouldn't solve everything. An **enforcer** is an NPC who knows their colleagues, and notices when 47 is only pretending to be one of them. On the minimap and in instinct mode, they have a white dot. For this tutorial, we will add some staff to Modtown, with one enforcer for the staff and one for the guards.

## Adding the staff
The staff uses an outfit of the same mission as the guards. In GlacierKit, open the `outfits_gecko.brick` file from the `Game content` tab. Copy the node of the outfit with the id `a745ca17-3a7e-4c15-8219-6a5d6245ac7f`, and paste it on the `Scene` node of your `outfits_modtown.entity.json` file. It has the profession that is already allowed in the house, `Penthouse Staff Profession`.

Then add three NPCs, in the same way as on the [Adding Civilians](civilians.md) page, each with their own loop:

| NPC | `RepositoryId` | `m_sActorName` | `m_nOutfitVariation` |
|---|---|---|---|
| `Staff 01` | `b74aa702-d3e5-47fd-9f8a-da58a9588249` | `Irfaan Zamani` | `0` |
| `Staff 02` | `99217f25-11ba-4f3d-a12d-88a8cbac8fda` | `In'aam Mahdavi` | `2` |
| `Staff 03` | `44d00ab7-7d51-4cd4-b78f-f4e2ec0d312c` | `Muayid Sofran` | `1` |

These are the places that they go to:

| NPC | Act | Position | `z` rotation | Time |
|---|---|---|---|---|
| `Staff 01` | `stand_tablet_work` | `17.5, -2.5, 0` | `90` | 25 seconds |
| `Staff 01` | `stand_phone_text` | `13, 6.5, 0` | `180` | 20 seconds |
| `Staff 02` | `stand_armscrossed` | `17.6, 22.6, 0` | `0` | 40 seconds |
| `Staff 02` | `stand_look_up` | `21, 28, 0` | `180` | 10 seconds |
| `Staff 03` | `stand_tablet_work` | `12.7, -2.3, 0` | `-90` | 12 seconds |
| `Staff 03` | `stand_armscrossed` | `7, 9, 0` | `180` | 15 seconds |
| `Staff 03` | `stand_tablet_work` | `7, -8, 0` | `0` | 15 seconds |

`Staff 02` is for the reception, which we'll add on the [Frisk Zones](frisk_zones.md) page. Leave them out until then.

## Making an enforcer
All it takes is one property on the NPC. Add this to the `properties` of `Staff 03`:
```json
"m_aEnforcedOutfits": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Penthouse Staff Profession]"],
	"postInit": true
}
```

It's a list of professions, so an NPC can be an enforcer for several disguises. Here it means: when 47 is dressed as staff, `Staff 03` gets suspicious.

`Staff 03` walks around the house, which makes it harder to stay in there. An enforcer who moves is more interesting than one who doesn't, because 47 has to pay attention to where they are.

## An enforcer for the guards
`Guard 07` does the same for the guards. They walk between the hostile area and the town:

| Act | Position | `z` rotation | Time |
|---|---|---|---|
| `1` | `48.2, -28.5, 0` | `-90` | 12 seconds |
| `2` | `41.5, -18, 0` | `180` | 12 seconds |
| `3` | `26, -35, 0` | `90` | 12 seconds |

Their `RepositoryId` is `67c09403-7c10-4f26-8135-783d862f356c`, and the `m_sActorName` is `Anwaar Barakat`. Add the property with their own profession:
```json
"m_aEnforcedOutfits": {
	"type": "TArray<SEntityTemplateReference>",
	"value": ["[ID OF Penthouse Guard Profession]"],
	"postInit": true
}
```

Only make a few NPCs enforcers. If everyone is one, disguises are useless.

## A disguise without enforcers
What about the clothes of Super Sidekick? Nobody would dare to question him, so this is the best disguise in Modtown: he may go everywhere, isn't searched, and has no enforcers. To make up for that, it's the hardest one to get, as he's almost always with Super Targetman.

### Letting 47 wear them
So far, 47 can't take his clothes, as the outfit is only made for an NPC. Download [outfit_agent47_super_sidekick_v0.entity.json](/files/customcampaigns/outfit_agent47_super_sidekick_v0.entity.json), which is the same outfit with 47's head, and save it to the `modland/Outfits` folder.

Then change these files:

1. In `charset_super_sidekick.entity.json`, there is a variation for `Actor`, which the NPC uses, and one for `HeroA`, which 47 uses. Change the `m_Outfit` of the one in `HeroA` to:
   `[assembly:/_pro/characters/templates/hitman_campaign_demo/outfit_agent47_super_sidekick_heroa_v0.entitytemplate].pc_entitytemplate`
2. In the repository, set `HeroDisguiseAvailable` of `Outfit Super Sidekick` to `true`, and `Image` to a picture of it.
3. In `outfits_modtown.entity.json`, add this to the `properties` of the `Super Sidekick` node:
```json
"m_bHeroDisguiseAvailable": {
	"type": "bool",
	"value": true
}
```

4. In the same node, `m_rNameTextResource` is the name that the prompt shows. Use a path of your own there, such as `[assembly:/localization/hitman_campaign_demo/modtown.sweetmenutext?/outfit_super_sidekick_name.sweetline].pc_sweetline`. In the `manifest.json` file, add that path to `localisedLines`, with `UI_MODTOWN_OUTFIT_SUPER_SIDEKICK`, and a text for that key to `localisation`. There is more about this on the [Luring an NPC with a Phone](phone_meeting.md) page.

### A profession of his own
An outfit without a profession isn't allowed anywhere. We don't want to use the one of the guards or the staff, because then he'd have their enforcers, too. So we take one that nobody else in Modtown has.

In `outfits_modtown.entity.json`, create two entities in the `Super Sidekick` node. The first one is `Keyword_Prof_Class_Default`:
```json
	"name": "Keyword_Prof_Class_Default",
	"factory": "[assembly:/_pro/design/gamecore/keywords/keywordgenericprofessionclasses.template?/keyword_prof_class_default.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/gamecore/keywords/keywordgenericprofessionclasses.template?/keyword_prof_class_default.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aHolders": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Super Sidekick]"
			],
			"postInit": true
		}
	}
}
```

And the second one is `Super Sidekick Outfit Profession`:
```json
	"name": "Super Sidekick Outfit Profession",
	"factory": "[assembly:/_pro/design/actor/profession.template?/prof_golden_unique.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/profession.template?/prof_golden_unique.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_aHolders": {
			"type": "TArray<SEntityTemplateReference>",
			"value": [
				"[ID OF Super Sidekick]"
			],
			"postInit": true
		}
	}
}
```

`m_aHolders` is the outfit that has this profession. In the scenario, the zones need to know it as well. In the `AI > Professions` node of `scenario_modtown.entity.json`, create an entity named `Super Sidekick Profession`, with the same template:
```json
	"name": "Super Sidekick Profession",
	"factory": "[assembly:/_pro/design/actor/profession.template?/prof_golden_unique.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/_pro/design/actor/profession.template?/prof_golden_unique.entitytemplate].pc_entityblueprint"
}
```

Then add it to the `m_AllowedProfessions` of the `House Zone Rule` and the `Guardhouse Zone Rule`. As it isn't in the `m_aEnforcedOutfits` of anyone, nobody sees through it.

> Changing clothes in front of someone still isn't a good idea. If anyone sees it, they know that it's 47.

## Testing
Redeploy, and start the mission. Take the clothes of a member of the staff, and look for `Staff 03`. They should have a white dot above their head. When you stay in their sight, the detection meter fills up.

![enforcers.jpg](/img/customcampaigns/enforcers.jpg)

Here, that has already happened: `Staff 03` has recognized 47, and called the guards.

If nobody is suspicious, check that the profession in the list is the one of the outfit that 47 is wearing, and not the one of the enforcer.

To compare your files with a working example, look at [scenario_modtown.entity.json](https://github.com/dbierek/HitmanCampaignDemo/blob/main/modland/scenario_modtown.entity.json) in the Hitman Campaign Demo mod.

## Next Steps
An enforcer is coming, and there is nowhere to go? On the next page, we'll give 47 a way to blend in.
