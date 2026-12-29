---
sidebar_position: 1
description: Manifest File
---

# Manifest File

For this tutorial, we will go over what to put in the Simple Mod Framework manifest file for the `Hitman Campaign Demo` mod.

The `manifest.json` is what Simple Mod Framework uses to know how to display and deploy your mod. The [Simple Mod Framework Documentation](https://simple-mod-framework.gitbook.io/docs/manifest-format) explains more about the `manifest.json` file and how to customize it in detail, but for this tutorial, let's go over a few parts that are especially relevant at the moment.

## Editing the `manifest.json` file
Using either GlacierKit or a text editor or an IDE like WebStorm, Edit the `manifest.json` file and replace the contents with this:
```json
{
  "$schema": "https://raw.githubusercontent.com/hitman-rs/simple-mod-framework/main/docs/.gitbook/assets/manifest-schema.json",
  "id": "HitmanModder.HitmanCampaignDemo",
  "name": "Hitman Campaign Demo",
  "description": "This mod is a Hitman Campaign Demo mod.",
  "authors": ["Hitman Modder"],
  "version": "0.1.0",
  "frameworkVersion": "3.0.2",
  "url": "https://github.com/HitmanModder/HitmanCampaignDemo",
  "conditions": {
    "supportedGames": ["h3"]
  },
  "data": {
    "contentFolders": ["shared"],
    "blobFolders": ["blobs"],
    "localisation": {
      "UI_HITMAN_CAMPAIGN_DEMO": { "english": "Hitman Campaign Demo" },
      "UI_STORY": { "english": "Story" },
      "UI_BANK_DESC": { "english": "I need to take out Target McTargetface." },
      "UI_BANK_TITLE": { "english": "Bank mission" },
      "UI_STARTING_LOCATION_BANK_CEO_OFFICE_DEFAULT_NAME": { "english": "CEO's Office" },
      "UI_STARTING_LOCATION_BANK_CEO_OFFICE_DESC": { "english": "47 has made his way to the CEO's office." }
    }
  }
}
```
Change `HitmanModder` in the `id` and `Hitman Modder` in the `authors` field to the name you'd like to use. The folder of the mod has to have the same name as the `id`.

Change `https://github.com/HitmanModder/HitmanCampaignDemo` in the `url` field to your repository's URL

Change `Hitman Campaign Demo` in the `name` field to your campaign's name if you wish to use a different name for your mod.

## Explanation
* We set the mod's name and other descriptive parts at the top of the file, as well as the `url` field, where Simple Mod Framework looks for updates of the mod.
* The `supportedGames` field says that the mod is for Hitman 3 (`h3`).
* Everything that the mod puts in the game is in the `data` field:
  * The value of the `contentFolders` field is the folder that we will store most of our modded files in, for instance scene entity json files.
  * The `blobFolders` is a list containing the folder that we will use to store and reference binary files like images. You can also add sounds and videos here as well, but we will just be focusing on images for now.
  * The value of the `localisation` field is an object that defines a map from keys to a map from languages to the text in that language.
* For this mod, we will not be adding any options, but if you wanted to add those, you could add an `options` field with a list of options, and each can have its own `data` with its own content folders.
* There is no need to list the game files or scenes that the mod uses. Simple Mod Framework finds the custom scenes through the mission contracts that we'll make, and makes sure that everything they use is loaded.

## Next Steps
Next, lets update the `storyconfig.json` file to add our mod's campaign to the Campaign Menu.