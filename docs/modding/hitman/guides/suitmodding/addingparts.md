---
sidebar_position: 2
description: Patching suits with new parts
---

# Patching Suits With New Parts

For this tutorial, we will go over patching new parts to an outfit, like a hat or sunglasses. In broad steps, this is what we will do:

- Start our project
- Find an outfit we want to modify
- Find something interesting to add to it
- Open the outfit's entity with GlacierKit and add the new pieces
- Package it all up in an SMF mod

Before continuing, please make sure you have all the tools in the [requirements](.) section. Ideally, you should get your feet wet with [basic retexturing](basicretexture.md) first to acclimate yourself to these tools.

And make sure you have enabled the **developer mode** in Simple Mod Framework. To do this, open Simple Mod Framework, go to the **Settings** page, and turn on **Enable mod developer mode**. This will come with a few benefits, such as being able to edit the mod manifest directly in SMF.

## Set Up the Project

Firstly let's set up our project. We have already explained how to set up a mod project in the [previous chapter](basicretexture.md), but we will reiterate it here to make sure it sticks.

Open **GlacierKit**. The first (top) tab will open automatically. Click **Create a local mod**.

For **Mod ID** you can enter `MyName.AbsoSuitGlasses`.

For **Mod name** you can enter `Absolution Suit with Glasses`.

For **Author(s)** you can enter your name.

Click **Create** and wait for the project to set up.

## Find a Suit to Modify

You can find all of 47's outfits in GlacierKit by opening the **Game content** tab and searching for `agent47_outfits.template?/outfit`. This folder contains all of 47's outfits.

We are only looking for templates, so you can click the **Filter** dropdown and choose **Templates**.

For this tutorial we will be focusing on the Absolution Suit with Gloves which in the files is called `outfit_agent47_absolution_gloves_heroa_v0.entitytemplate`. You can find it in the list or search for it explicitly.

Click it to open the resource overview, then click **Open in editor**. The outfit is open as a tab, we will return to it later. You can close the resource overview tab now.

## Decide What to Add

Finding accessories, clothing, and so on to use in your outfits can be as easy as finding an outfit in the game, searching for it in GlacierKit and opening the outfit's `template`. From there, you can simply copy and paste the part entity to your own outfit. You can also look for the raw models (so-called `PRIM` files).

However, that is a little advanced for your first time, so for this tutorial, we will be adding a pair of sunglasses to the Absolution Suit. The easiest way to do that would be to copy and paste from another outfit. We will be using the Italian Suit's sunglasses.

## Open the Source Outfit

In the files the Italian Suit is called `outfit_agent47_sapienza_heroa_v0.entitytemplate`. You can find it in the `agent47_outfits.template?/outfit` folder or search for it explicitly. Click it in the search results, and in the resource overview click **Open in editor**. You can then close the resource overview tab.

In the tree, expand the parent entity named `OUTFIT_Agent47_Sapienza_HeroA_V0`. We're looking for the sunglasses, which can be found lower in the tree. In this case, the entity is named `Part_Glasses`. By clicking on it, the entity's details will appear in the right tab, like this:

```json
{
  "parent": "623a89a45e4ace1f",
  "name": "Part_Glasses",
  "factory": "[modules:/zbodypartentity.class].pc_entitytype",
  "blueprint": "[modules:/zbodypartentity.class].pc_entityblueprint",
  "properties": {
    "m_pMeshResource": {
      "type": "ZRuntimeResourceID",
      "value": {
        "id": "[assembly:/_pro/characters/assets/hero/agent47/geometry/male_reg_agent47_sapienza.wl2?/glasses.weightedprim](bodypart).pc_weightedprim",
        "type": "normal"
      }
    },
    "m_IsHiddenInVR": {
      "type": "bool",
      "value": true
    }
  }
}
```

This is a very simple and straight-forward entity called a *zbodypartentity*. All it does is make sure a model follows a skeleton rig, the rig being defined in the outfit itself.

It has only two properties. `m_IsHiddenInVR` is self-explanatory; VR users shouldn't see the glasses in front of their face. `m_pMeshResource` dictates what model the bodypart entity should use, which in this case is the Italian Suit's aviator sunglasses. By editing the `id` parameter, you can use any `PRIM` as a body part as long as it's rigged to a skeleton. We can tell by the ending `.pc_weightedprim` that this is a model rigged to a skeleton, or *weighted*.

Nice, this is what we're looking for.

Right-click Part_Glasses in the tree, and mouse over **Clipboard**. Click **Copy**. The whole entity is now in your clipboard, and you can paste it into any text editor if you want to save it for later.

## Open the Destination Outfit

Go back to the Absolution Suit tab.

With the Part_Glasses entity you copied in your clipboard, right-click the root entity `OUTFIT_Agent47_Absolution_Gloves_HeroA_V0`, mouse over **Clipboard** and click **Paste**. Expand the entity and look in the tree, and you should now see the Part_Glasses entity attached further down.

There is one final step before we're done. The root entity has an array of body parts that it should render. We'll need to add the sunglasses to this array for the body part to show up in-game.

Right-click Part_Glasses and click **Copy ID**. Now, click the root entity `OUTFIT_Agent47_Absolution_Gloves_HeroA_V0` and scroll down until you find `m_aBodyParts`. Here, you will find all the body part pieces the outfit is made of. 47's head, hands, jacket, pants, shoes, etc.

Add a comma to the last body part in the array, press enter to make a new line, press double quote (two will appear and your text cursor will be inside them), and paste in the ID of the Part_Glasses entity that you just copied. Make sure it's enclosed in quotes like all the others. Finally, ensure it says *Valid entity* just above the editing panel and not *Invalid entity*.

Now that the sunglasses body part is in the array, click the diskette save button (or press CTRL-S) on the Absolution suit entity's tab.

The file browser will open your project folder. Right-click and create a new folder, call it `content`. Open the `content` folder. Name the file `absolution_glasses` and save it.

## Finish Our SMF Mod

You can now close the open tabs in GlacierKit. Click the **Files** tab to the left, at the very top. Click `manifest.json`.

:::tip Manifest validation

We first hand recommend you edit manifests with GlacierKit as it has a built-in schema for error checking and assistance. If you know what you are doing and prefer to edit the manifest in something like VS Code you may want to use a schema by inserting the following line at the top of the JSON object:

`"$schema": "https://raw.githubusercontent.com/hitman-rs/simple-mod-framework/refs/heads/main/docs/.gitbook/assets/manifest-schema.json"`

:::

To deploy the mod, we need to set up the content folder. Compare your current manifest with this:

```json
{
  "id": "MyName.AbsoSuitGlasses",
  "name": "Absolution Suit with Glasses",
  "description": "Makes the Absolution Suit much cooler.",
  "authors": ["My Name"],
  "version": "0.1.0",
  "frameworkVersion": "3.0.0",
  "url": null,
  "conditions": { "supportedGames": ["h3"] },
  "data": {
    "contentFolders": [
      "content"
    ]
  }
}
```

What you have to do is add the `data` object, and the `contentFolders` array under it. Thanks to the schema, whenever you write a comma and write a double quote, GlacierKit will help you by suggesting the possible valid keys you can create. This is a feature known as **IntelliSense**.

Save your manifest after making these changes.

That's all we need. Next, start Simple Mod Framework and go to the **Mods** page. From there, you'll want to find your mod in the list under Available Mods and click **Enable**, then **Apply Mods**, and watch it work for a moment. When it says **Deployment successful**, start up the game.

Go into pre-planning at any level you like and choose the Absolution Suit with Gloves. Finally, start the level, and if you did everything right, the fruits of your labor should be before your eyes!

![Agent 47 in his bespoke Absolution style black suit, with new, modded dark aviator sunglasses.](/img/suitmodding/addingparts/endresult.jpg)

And that is how to patch an outfit to add new body parts. Of course, as you can also remove body parts, the combination of these principles is the foundation for composing entirely new outfits. We will soon go over the best practices for making new and exciting outfits.

## Make a Git Commit

We covered this in the [previous chapter](basicretexture.md), but we will reiterate it here to make sure it sticks.

When you have verified that your mod works, open up GlacierKit again. Open your project.

Click the 2nd tab from the top, **Git**.

If you are not familiar with Git, it is a [version control system](https://en.wikipedia.org/wiki/Version_control). You can think of it like the history of your project. Whenever you make a new feature, improve something or fix something, you should go into the Git tab and **commit your change**.

If you are smart about making commits for your changes, you will have a history of your project over time, and with the power of Git you can **effectively go backwards and forwards in time**.

Another upside is you can easily set up a GitHub repository for your mod and users will be automatically notified when a new update has come out.

For now, since our mod is complete, choose **New feature** as Type, and in **Message** you can type "Initial release". To make our mod ready for primetime, check the **Breaking change** box. Now click **Commit locally**.

## Addendum

If you have any doubts or difficulties with adding certain things to your outfits, the best question you can ask is, _"how are IOI doing it?"_ You can learn a lot by opening `template` files in GlacierKit and studying the makeup of the outfit. Do not be afraid to open the game content tab, search for an outfit, and study any `template` files you find.

Something else you can do is search for models named after articles of clothing, such as jacket, shirt, pants, shoes, etc. From there, you can select a model that seems interesting, and in the preview, you can see what the clothing looks like, and if you want to incorporate it into an outfit, you can see how IOI implemented the model by looking at the **Reverse references**. You should see a list of outfit files. By opening any of them and looking in the tree, you can find the clothing's entity.

In seasons 2 and 3 of Hitman, IO switched to a more templated model of building outfits. Rather than having a body part entity in the outfit pointing to a model, they will usually have an entity pointing to a jacket template, which contains the model, cloth collisions, materials, and many other things, all in one, to streamline their development of outfits. These can by and large be found under the `assembly:/_pro/characters/templates/_part_library/` folder.

It is also worth mentioning that seasons 2 and 3 have a different skeleton compared to season 1. So, introducing models from season 1 to an outfit built on a season 2 or 3 skeleton, or vice versa, will look completely bizarre and broken. There are ways to get around that by converting the model to a new skeleton with [Rebone](/docs/modding/hitman/tools/rebone.md), but that is for advanced users.

And one final note on models and templates: you can use any that the game has, from any level. The game's files are split in [partitions](/docs/modding/hitman/guides/locating_locations.md), and a starter suit would normally only have access to those that are always loaded, but Simple Mod Framework makes sure that everything your outfit uses is loaded with it, so partitions are usually not a consideration that has to be made when developing mods.

The one exception are files that IOI have deleted in an update of the game. To use one of those, add it to `restoreResources` in the `data` of your manifest:

```json
    "data": {
        "contentFolders": ["content"],
        "restoreResources": ["0049F083DC18CC1F"]
    }
```

It is an array, so it can take more than one entry, and each can be a hash or a path. If you are attempting to use a deleted resource, both GlacierKit and Simple Mod Framework will raise a warning.
