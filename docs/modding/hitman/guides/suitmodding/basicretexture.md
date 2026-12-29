---
sidebar_position: 1
description: Basic Retexture
---

# Basic Retexture

For this tutorial, we will go over a basic texture override for a suit. In broad steps, this is what we will do:

- Start a mod project
- Extract the texture we're looking for with GlacierKit
- Make our changes to the texture
- Come up with a new path for our texture (so we don't overwrite stock assets; that's bad practice!)
- Open the suit's outfit entity with GlacierKit and override the suit's stock texture with our custom texture
- Save our changes to our mod project

Before continuing, please make sure you have all the tools in the [requirements](.)!

And before we start, you should start Simple Mod Framework and enable the **developer mode**. To do this, open Simple Mod Framework, click **Settings**, and then check **Enable mod developer mode**.

You should also bookmark the [Simple Mod Framework documentation](https://simple-mod-framework.gitbook.io/docs), even beginner and seasoned mod developers should refer back to it.

## Outfits

First we should cover what an outfit *actually is*.

Character models in Glacier are not one whole model. Instead, characters are built piecemeal in an *outfit entity*. Head, hands, top, bottom, shoes. That goes for NPC actors as well as 47. We can alter these outfits and even make our own.

So the outfit is what actually renders the model pieces onto a skinned skeleton.

There are also character sets (charsets), they host the outfits under them as variations. We will get back to this later, you don't need to worry about it right now.

## Textures

Hitman uses a physically based rendering pipeline, and the models use 3 or more textures: a **diffuse map**, a **specular map** and a **normal map**, and sometimes an **emissive map**.

The diffuse map can basically be said to be the base color of the model. The specular map is how it reflects light, and the normal map is, in essence, how shadows fall on the model. Normal maps are used to fake detail on low-polygon models in video games. And emissive maps make things glow, such as walkie-talkies, and computer screens.

In this example, we will be changing the **diffuse map**.

## Create Mod Project

Open **GlacierKit**. The first (top) tab will open automatically. Click **Create a local mod**.

For **Mod ID** you can enter `MyName.MyCoolShirt`.

For **Mod name** you can enter `My Cool Shirt`.

For **Author(s)** you can enter your name.

Click **Create** and wait for the project to set up.

## Extract Texture

Begin by opening GlacierKit. Go to the **Game content** tab, 2nd from the top that looks like an archive box.

Now we need to find the suit that we're looking for. You can find all of 47's outfits in GlacierKit by opening the **Game content** tab and searching for `agent47_outfits.template?/outfit`. This folder contains all of 47's outfits.

We are only looking for templates, so you can click the **Filter** dropdown and choose **Templates**.

For this tutorial we will be focusing on the Casual Suit with Gloves which in the files is called `outfit_agent47_bangkok_gloves_heroa_v0.entitytemplate`. You can find it in the list or search for it explicitly.

:::caution Actor and HeroA

You might find two versions of the suit: one called *actor* and one called *heroa*. You will always want to edit the HeroA version; this is the suit you actually wear for gameplay. Actor is used for NPCs.

:::

Click `outfit_agent47_bangkok_gloves_heroa_v0.entitytemplate` in the list to open its overview.

![The outfit's overview](/img/suitmodding/basicretexture/outfit_overview.png)

The `References` tab on the right side will show information about the file you've selected. You will find everything the template file makes use of, including the texture we're looking for.

:::info Assembly Paths

What you are seeing is a list of obfuscated hashes and their decoded **assembly paths**—basically, where they are in IOI's internal filing system.

:::

The file we are looking for is `00E99B14303AC484.TEXT 5F [assembly:/_pro/characters/assets/hero/agent47/textures/male_reg_agent47_bangkok_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex`, and this is the diffuse texture we want. You should find this a little more than halfway down the list. Click it when you find it.

![The shirt diffuse texture opened](/img/suitmodding/basicretexture/shirt_texture.png)

Click **Extract as PNG**. The file browser will open your project folder. Right-click and create a new folder, call it `content`. Open the `content` folder.
Save the texture as `my_cool_shirt_diffuse`. A `JSON` file will also ask to be saved, the file name will be automatically filled in so just click save again.

## Edit the PNG

Open the PNG in your favorite image editing program and get creative. Edit it to your hearts content and save it when you're done.

## Make up New Paths

Now we have the shirt's diffuse texture and we've made our changes to it. Is it time to deploy the mod?

Not quite; simply **replacing** stock assets is a dirty way to do things, and the consequences of doing so can be difficult to anticipate. If it happens that another item in the game uses the texture, things can look really crazy in ways that you didn't intend. The correct procedure is to introduce your assets to the game as **new assets** and edit the outfit to use our new texture.

Go back to the **Files** tab in GlacierKit, the top tab, to show your project. Exapnd the **content** folder and click the `my_cool_shirt_diffuse.texture.json` file.

Here are the contents of the file:

```json
{
  "text": "[assembly:/_pro/characters/assets/hero/agent47/textures/male_reg_agent47_bangkok_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex",
  "texd": "[assembly:/_pro/characters/assets/hero/agent47/textures/male_reg_agent47_bangkok_shirt.texture?/diffuse_a.tex](ascolormap).pc_mipblock1",
  "type": "Colour",
  "format": "BC1"
}
```

With the `text` and `texd` parameters being standard, if we apply the mod we will just replace the stock texture, which we don't want to do. So we need to come up with new paths.

A simple fix is to replace `male_reg_agent47_bangkok_shirt` with something unique like `my_cool_and_awesome_shirt`.

So change the contents of the file to:

```json
{
  "text": "[assembly:/_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex",
  "texd": "[assembly:/_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_mipblock1",
  "type": "Colour",
  "format": "BC1"
}
```

When you have done so, click save on the tab (or press CTRL-S), then close the tab (or press CTRL-W).

## Patch the Texture Change in the Outfit

Go back to the **Game content** tab, third from the top that looks like a box. You may still have the search term for the outfit put in. If you don't, search for `outfit_agent47_bangkok_gloves_heroa_v0.entitytemplate`. Click the outfit entity in the tree, and in the resource overview click **Open in editor**.

Expand the root OUTFIT entity in the tree. What you see in the tree is what makes up the outfit. Model parts, material overrides, cloth collisions, and things like that.

For this tutorial, you're looking for the entity named `male_reg_agent47_bangkok_shirt`, it's further down in the tree. Click on it.

You'll see the entity's info on the screen on the right in standard JSON format. We're looking to place a texture override object inside `properties`. Feel free to copy the following:

```json
        "Texture2D_01": {
          "type": "ZRuntimeResourceID",
          "value": {
            "resource": "[assembly:/_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex",
            "flag": "5F"
          }
        },
        "Texture2D_01_enab": {
          "type": "bool",
          "value": true
        },
```

To break down this snippet, all it does is tell the material entity that we are overriding the diffuse texture, and we supply the path to it as well.

Paste the code snippet directly after the `"ConstantVector1D_06_Value_op"` property closes.

If you've done it right, the entity should look like this:

```json
{
  "parent": "c3c9a53073fbca82",
  "name": "male_reg_agent47_bangkok_shirt",
  "factory": "[assembly:/_pro/characters/assets/hero/agent47/materials/male_reg_agent47_bangkok_shirt.mi].pc_entitytype",
  "blueprint": "[assembly:/_pro/characters/assets/hero/agent47/materials/male_reg_agent47_bangkok_shirt.mi].pc_entityblueprint",
  "properties": {
    "m_mTransform": {
      "type": "SMatrix43",
      "value": {
        "position": {
          "x": 0.0,
          "y": 0.0,
          "z": 0.0
        },
        "rotation": {
          "x": -0.0,
          "y": 0.0,
          "z": -0.0
        }
      }
    },
    "ConstantVector1D_01_Value_op": {
      "type": "IRenderMaterialEntity.EModifierOperation",
      "value": "eReplace"
    },
    "ConstantVector1D_01_Value": {
      "type": "float32",
      "value": 0.20999999344348907
    },
    "ConstantVector1D_05_Value_op": {
      "type": "IRenderMaterialEntity.EModifierOperation",
      "value": "eReplace"
    },
    "ConstantVector1D_05_Value": {
      "type": "float32",
      "value": 0.4699999988079071
    },
    "ConstantVector1D_04_Value_op": {
      "type": "IRenderMaterialEntity.EModifierOperation",
      "value": "eReplace"
    },
    "ConstantVector1D_06_Value_op": {
      "type": "IRenderMaterialEntity.EModifierOperation",
      "value": "eReplace"
    },
    "Texture2D_01": {
        "type": "ZRuntimeResourceID",
      "value": {
        "resource": "[assembly:/_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex",
        "flag": "5F"
        }
    },
    "Texture2D_01_enab": {
        "type": "bool",
        "value": true
    },
    "Clients": {
      "type": "TArray<SEntityTemplateReference>",
      "value": [
        "c3c9a53073fbca82"
      ],
      "postInit": true
    },
    "m_eidParent": {
      "type": "SEntityTemplateReference",
      "value": "c3c9a53073fbca82",
      "postInit": true
    }
  }
}
```

These are all the changes we need to make. Click the save button on the tab (or press CTRL-S). Go into your **content** folder, and we will save our file. You can call it `myawesomeshirt`. This will make a patch file for the entity.

We have our new texture and our entity patch. The last step is getting it into the game.

## Editing Our Mod Manifest

:::info JavaScript Object Notation

The manifest is a **JSON**-file, and is structured with **J**ava**S**cript **O**bject **N**otation. When speaking on JSON files, we will be using terms such as `object`, `keys` and `values`. If you are completely unfamiliar, it may be best to read a [crash course](https://www.freecodecamp.org/news/what-is-json-a-json-file-example/) on JSON. JSON is used everywhere in GlacierKit either way so it is good to know.

:::

In GlacierKit, click the **Files** tab to the left, at the very top. Click `manifest.json`.

The manifest controls a lot of things, including mod options and folders to deploy.

:::tip Manifest validation

We first hand recommend you edit manifests with GlacierKit as it has a built-in schema for error checking and assistance. If you know what you are doing and prefer to edit the manifest in something like VS Code you may want to use a schema by inserting the following line at the top of the JSON object:

`"$schema": "https://raw.githubusercontent.com/hitman-rs/simple-mod-framework/refs/heads/main/docs/.gitbook/assets/manifest-schema.json"`

:::

To deploy the texture we need to set up the content folder. Compare your current manifest with this:

```json
{
  "id": "MyName.MyCoolShirt",
  "name": "My Cool Shirt",
  "description": "A truly amazing mod",
  "authors": ["Jojje"],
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

That's all we need. Start Simple Mod Framework and click **Mods**. Find your mod in the list under Available Mods and click **Enable**, then **Apply Mods** and watch it work for a second. When it's done, close Simple Mod Framework and start up the game.

Go into pre-planning at any level you like and choose the Casual Suit with Gloves. Start the level, and if you did everything right, the fruits of your labor should be before your eyes!

![Agent 47 wearing a very dashing, modded, floral patterned shirt.](/img/suitmodding/basicretexture/endresult.jpg)

## Make a Git Commit

When you have verified that your mod works, open up GlacierKit again. Open your project.

Click the 2nd tab from the top, **Git**.

If you are not familiar with Git, it is a [version control system](https://en.wikipedia.org/wiki/Version_control). You can think of it like the history of your project. Whenever you make a new feature, improve something or fix something, you should go into the Git tab and **commit your change**.

If you are smart about making commits for your changes, you will have a history of your project over time, and with the power of Git you can **effectively go backwards and forwards in time**.

Another upside is you can easily set up a GitHub repository for your mod and users will be automatically notified when a new update has come out.

For now, since our mod is complete, choose **New feature** as Type, and in **Message** you can type "Initial release". To make our mod ready for primetime, check the **Breaking change** box. Now click **Commit locally**.
