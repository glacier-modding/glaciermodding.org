---
sidebar_position: 4
description:  Menu Map Setup and Main Menu Files
---

# Menu Map Setup and Main Menu Files

Now we'll add a mission to the campaign: a new one in the bank in New York. For this tutorial, we will also go over patching the MenuMapSetup files, which define the planning contracts for the scenes.

## With the Campaign Editor
1. On the `Campaigns` page, click `New mission`.
2. For the name, enter `Bank`. The editor also uses it for the path of the scene and the names of the files, so a short name is best. We'll change the title later.
3. For the destination, choose `New York (LOCATION_GREEDY_RACCOON)`, and click `Add`.
4. Click `Save`.

![editor_new_mission.jpg](/img/customcampaigns/editor_new_mission.jpg)

That's everything for this page, and a good part of the next ones. The editor has made the MenuMapSetup file, the patch for the main menu, the [planning contract](planning_contract.md) and the [mission contract](mission_contract.md), and it has added the mission to the campaign.

:::info Under the hood
The rest of this page shows what's in the MenuMapSetup file and in the patch for the main menu. If you've used the editor, there's nothing left to do here. To do it by hand instead, follow these steps.
:::

## Creating the MenuMapSetup file

In GlacierKit, on the `Files` tab, right-click on the `shared` folder and click `New File`. Name it `menumapsetup_hitman_campaign_demo.entity.json` or something similar.

Click on this new file and switch to the `Metadata` tab. Let's give this file a `Factory` and `Blueprint`. For the `Factory`, let's use:  
`[assembly:/_pro/scenes/bricks/menumapsetup_hitman_campaign_demo.brick].pc_entitytype`  
This text is an IOI string: the path of the file. The game itself uses a hexadecimal value made from it (a "hash"). Simple Mod Framework makes that for you when it deploys the mod, so we can use the paths, which are easier to read.  

For the Blueprint, let's use:  
`[assembly:/_pro/scenes/bricks/menumapsetup_hitman_campaign_demo.brick].pc_entityblueprint`

Let's also make sure the `Entity Type` dropdown is set to `Brick`. 

Switch to the Tree tab. Right-click on the root `Scene` node, and click `Create Entity` and give the new entity the name `MenuMapSetup_HitmanCampaignDemo`. Then right-click on that node and click `Create Entity` and give that new entity the name `Scene_Bank`.

Copy this json snippet:
```json
	"factory": "[assembly:/templates/ui/mapexportentities.template?/menumap.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/ui/mapexportentities.template?/menumap.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_pMetaDataResource": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "",
				"type": "normal"
			}
		}
	}
```
Delete the `factory` and `blueprint` lines and paste this in under the name line.

The whole entity json should now look something like this:
```json
{
	"parent": "[SOME ENTITY ID]",
	"name": "Scene_Bank",
	"factory": "[assembly:/templates/ui/mapexportentities.template?/menumap.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/ui/mapexportentities.template?/menumap.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_pMetaDataResource": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "",
				"type": "normal"
			}
		}
	}
}
```
Now that we have a menumap entity, we need to set the `id` field of the `m_pMetaDataResource` property. This value is a hexadecimal representation of the hashed value of an IOI string for a planning contract. We will need to set this to the hashed value of our new planning contract.

Let's use the IOI string `(planning_contract) greedy bank`. The planning contract's file will be named by the hash, so we use the hash here as well.

> The text can be anything, as long as no other mod uses the same one. The editor uses `(planning_contract)`, the name of the mod, and the name of the mission, so its hash is a different one.

## Getting the hash for an IOI string
GlacierKit has a handy tool to get the hashed value of an IOI string, in hexadecimal (Hex) and decimal format. Switch to the `Text tools` tab on the left sidebar.

In the `Hash calculator` text field enter `(planning_contract) greedy bank`.

In the `Hex` field it will now have your hashed IOI string in hexadecimal format: `0027913897DEC7E8`. Click the copy icon next to it.

## Using the hashed value
Going back to the `menumapsetup_hitman_campaign_demo.entity.json` file, in the `id` field, paste in your hashed value.

The `Scene_Bank` node should now look like this:
```json
{
	"parent": "[SOME ENTITY VALUE]",
	"name": "Scene_Bank",
	"factory": "[assembly:/templates/ui/mapexportentities.template?/menumap.entitytemplate].pc_entitytype",
	"blueprint": "[assembly:/templates/ui/mapexportentities.template?/menumap.entitytemplate].pc_entityblueprint",
	"properties": {
		"m_pMetaDataResource": {
			"type": "ZRuntimeResourceID",
			"value": {
				"id": "0027913897DEC7E8",
				"type": "normal"
			}
		}
	}
}
```

Click the save icon on the `menumapsetup_hitman_campaign_demo.entity.json` file or press `Ctrl + S`.

## Patching the `mainmenu` entity

Now we have a menumapsetup brick, but the game has not been told to use it yet. To get the game to use it, we can patch the `mainmenu` entity.

In GlacierKit, on the `Game content` tab, search for `mainmenu`, and click on the `mainmenu.entity.entitytemplate` file.

On the right panel, click the `Open in editor` button.

On the `Metadata` tab, click the `Add an entry` button under `External scenes`. Enter:
`[assembly:/_pro/scenes/bricks/menumapsetup_hitman_campaign_demo.brick].pc_entitytype`  
and press the `Continue` button.

Click the save button. Navigate to the `shared` folder and enter the name `mainmenu`.

Click the `Save` button.

## Next Steps
Now that the Menu Map Setup file has been created and the main menu is using it, let's give the mission a starting location. 