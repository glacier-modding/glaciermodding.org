---
sidebar_position: 2
description: Campaign Menu
---

# Campaign Menu

For this tutorial, we will go over creating a new campaign category for our example campaign.

## With the Campaign Editor
1. Open [Hitman Campaign Editor](/docs/modding/hitman/tools/hitman_campaign_editor), click `Open a mod`, and choose the folder of your mod: `[SMF DIRECTORY]/Mods/HitmanModder.HitmanCampaignDemo`.
2. Click `New campaign`, enter `Hitman Campaign Demo`, and click `Add`. The campaign appears, like in the game's menu.
3. It still needs an image. Save this one, or use your own:  
   ![campaign_demo_tile_template.jpg](/img/customcampaigns/campaign_demo_tile_template.jpg)
   Point at the tile of the campaign and click the image button on it, click `Choose a file`, and pick the image. Then click `Use this image`. You can also drop the file on the tile.
4. Click `See changes` at the bottom. It lists every file that is going to change. Then click `Save`.

![editor_campaign.jpg](/img/customcampaigns/editor_campaign.jpg)

The editor has made the files below, and also a plugin for Peacock, which is another `.js` file next to the manifest. It keeps that one up to date from now on. We'll look at it on the [Creating a Peacock Plugin](peacock_plugin.md) page.

:::info Under the hood
The rest of this page shows what's in the files. If you've used the editor, there's nothing left to do here. To do it by hand instead, follow these steps.
:::

## Creating the `storyconfig.JSON.patch.json` file
Open your mod's folder in GlacierKit, or in the text editor of your choice.

In the root folder for your mod, create a new folder named `shared`.

In the `shared` folder, create a folder named `Story Config`. In that folder create a file named `storyconfig.JSON.patch.json` and set the contents to this:

```json
{
	"id": "[assembly:/_pro/online/default/cloudstorage/resources/storyconfig.json].pc_json",
	"patch": [
		{
			"op": "add",
			"path": "/0",
			"value": {
				"Name": "UI_HITMAN_CAMPAIGN_DEMO",
				"Image": "",
				"Type": "mission",
				"Properties": {
					"BackgroundImage": "images/campaign_demo/campaign_demo_tile.jpg"
				},
				"StoryData": [
					{
						"Type": "Mission",
						"Id": "[INSERT GENERATED UUID HERE]",
						"_comment": "The bank mission for the Hitman Campaign Demo"
					}
				]
			}
		}
	]
}
```

> **_Note:_** The extension on this file is case-sensitive, so the file must end in `.JSON.patch.json`.

### Explanation:
* This is a json patch file for the `[assembly:/_pro/online/default/cloudstorage/resources/storyconfig.json].pc_json` file, which is where the campaigns are defined.
* This adds a new campaign, with the `Name` being the key of a text, `UI_HITMAN_CAMPAIGN_DEMO`.
* The name itself is a text, so add it to the `localisation` section of the `manifest.json` file:
  ```json
  "localisation": {
    "UI_HITMAN_CAMPAIGN_DEMO": { "english": "Hitman Campaign Demo" }
  }
  ```
* It sets the `BackgroundImage` for the campaign to be a custom image that will be displayed for the campaigns button on the menu.
* It also adds one mission to that campaign, with the `Id` for that mission being the `Id` defined in the metadata for the bank mission. The editor leaves the `StoryData` list empty until we add a mission.
* Replace `[INSERT GENERATED UUID HERE]` with a new UUID. You can generate one using GlacierKit in the `Text tools` section on the left sidebar:  
![/img/customcampaigns/randomUuid.jpg](/img/customcampaigns/randomUuid.jpg)

## Creating the Background Image for the custom campaign mod
Create another folder in your root folder named `blobs`. In that folder, create another folder named `images`, and in that folder, another folder named `campaign_demo`. This structure will make it more organized for when you want to add more images later. 

Create a background image and put it in your `blobs/images/campaign_demo` folder.

![campaign_demo_tile_template.jpg](/img/customcampaigns/campaign_demo_tile_template.jpg)
Here is an example you can use for the `campaign_demo_tile.jpg` file

## Next Steps

Now that we have a campaign menu set up, let's save our changes with Git. 