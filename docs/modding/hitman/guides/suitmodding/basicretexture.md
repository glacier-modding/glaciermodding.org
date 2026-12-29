---
sidebar_position: 1
description: Basic Retexture
---

# Basic Retexture

For this tutorial, we will go over a basic texture override for a suit. In broad steps, this is what we will do:

-   Extract the texture we're looking for with GlacierKit
-   Make our changes to the texture
-   Come up with a new path for our texture (so we don't overwrite stock assets; that's bad practice!)
-   Open the suit's outfit entity with GlacierKit and override the suit's stock texture with our custom texture
-   Package it all up in an SMF mod

Before continuing, please make sure you have all the tools in the [requirements](.)!

And make sure you have enabled the **developer mode** in Simple Mod Framework. To do this, open Simple Mod Framework, go to the **Settings** page, and turn on **Enable mod developer mode**. This will come with a few benefits, such as being able to edit the mod manifest directly in SMF.

## Outfits

First we should cover what an outfit *actually is*.

Character models in Glacier are not one whole model. Instead, characters are built piecemeal in an *outfit entity*. Head, hands, top, bottom, shoes. That goes for NPC actors as well as 47. We can alter these outfits and even make our own.

So the outfit is what actually renders the model pieces onto a skinned skeleton.

There are also character sets (charsets), they host the outfits under them as variations. We will get back to this later, you don't need to worry about it right now.

## Textures

Hitman uses a physically based rendering pipeline, and the models use 3 or more textures: a **diffuse map**, a **specular map** and a **normal map**, and sometimes an **emissive map**.

The diffuse map can basically be said to be the base color of the model. The specular map is how it reflects light, and the normal map is, in essence, how shadows fall on the model. Normal maps are used to fake detail on low-polygon models in video games. And emissive maps make things glow, such as walkie-talkies, and computer screens.

In this example, we will be changing the **diffuse map**.

## Extract Texture

Begin by opening GlacierKit. Go to the **Game content** tab, 2nd from the top that looks like an archive box.

Now we need to find the suit that we're looking for. You can find all of 47's outfits in GlacierKit by opening the **Game content** tab and searching for `agent47_outfits.template?`. This folder contains all of 47's outfits.

For this tutorial we will be focusing on the Casual Suit with Gloves which in the files is called `outfit_agent47_bangkok_gloves_heroa_v0.entitytemplate`. Scroll past all the charsets in the list to find it.

:::caution Actor and HeroA

In the list, you will find two versions of the suit: one called *actor* and one called *heroa*. You will always want to edit the HeroA version; this is the suit you actually wear for gameplay. The Actor version of an outfit is used for NPCs, cutscenes and things of that nature.

:::

Click `outfit_agent47_bangkok_gloves_heroa_v0.entitytemplate` in the list to open its overview.

The `References` tab on the right side will show information about the file you've selected. You will find everything the template file makes use of, including the texture we're looking for.

:::info Assembly Paths

What you are seeing is a list of obfuscated hashes and their decoded **assembly paths**—basically, where they are in IOI's internal filing system.

:::

The file we are looking for is `00E99B14303AC484.TEXT 5F [assembly:/_pro/characters/assets/hero/agent47/textures/male_reg_agent47_bangkok_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex`, and this is the diffuse texture we want. You should find this a little more than halfway down the list. Click it when you find it.

![The shirt diffuse texture opened](/img/suitmodding/basicretexture/shirt_texture.png)

Click **Extract as PNG**. Place it somewhere that's easy to get to. GlacierKit saves two files: `00E99B14303AC484.texture.png`, which is the texture itself, and `00E99B14303AC484.texture.json`, which tells Simple Mod Framework how to turn the picture back into a texture of the game. Keep both.

:::info TEXT and TEXD

Glacier 2's textures always come in pairs: the `TEXT` contains a scaled down version of the texture for fast streaming, and the `TEXD` contains the full sized texture. Both files have their own [mipmaps](https://en.wikipedia.org/wiki/Mipmap). GlacierKit reads both when it extracts a texture, and Simple Mod Framework makes both when it deploys your mod, so you only work with one picture.

:::

## Edit the Texture

Open the .png in your favorite image editing program and get creative. Edit it to your hearts content and save it when you're done. Keep it a PNG.

## Make up New Paths

Now we have the suit's diffuse texture and we've made our changes to it. Is it time to bring it back into the game? Not quite; simply **replacing** stock assets is a dirty way of doing things, and the consequences of doing so can be difficult to anticipate. If it happens that another item in the game uses the texture, things can look really crazy in ways that you didn't intend. The correct procedure is to introduce it to the game as a new texture and edit the outfit to use our new texture.

So we need a new path for the `TEXT` and a new one for the `TEXD`. Consider the ones we've extracted. Their assembly paths are, respectively:

-   \[assembly:/\_pro/characters/assets/hero/agent47/textures/male_reg_agent47_bangkok_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex
-   \[assembly:/\_pro/characters/assets/hero/agent47/textures/male_reg_agent47_bangkok_shirt.texture?/diffuse_a.tex](ascolormap).pc_mipblock1

We can use these assembly paths to come up with some of our own. You don't _have_ to; you can make up any path, but why deviate from the norm that IOI has set up? So let's tweak these paths to make our own assembly paths. Here's an example:

-   \[assembly:/\_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex
-   \[assembly:/\_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_mipblock1

Rename the two files to `my_cool_and_awesome_shirt.texture.png` and `my_cool_and_awesome_shirt.texture.json`. The names can be anything, as long as they are the same up to `.texture`.

Open `my_cool_and_awesome_shirt.texture.json` in a text editor. The `text` and `texd` are the paths of the texture you extracted. Replace them with the new ones, and leave the rest as it is:

```json
    "text": "[assembly:/_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex",
    "texd": "[assembly:/_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_mipblock1",
```

This means that Simple Mod Framework, when applying the mod, will convert our .png to a new `TEXT` and `TEXD` with these paths. Great!

:::info Hashes

The game itself doesn't use the paths, but a number made from each, a **hash**. Simple Mod Framework and GlacierKit make the hashes for you. If you ever need one yourself, use the **Hash calculator** in GlacierKit's `Text tools` tab, and copy the **Hex** field.

:::

## Patch the Texture Change in the Outfit

Now that we have an entirely new texture, it's time to use it.

Let us first set up our mod project. Navigate to your Simple Mod Framework folder and open the `Mods` folder. Create a new folder in here called **MyName.MyCoolShirt**. *(The folder must have the same name as the mod's ID, which is your username, a period, and the mod's name, no spaces.)* Go into this folder and create a folder called **content**. 

To recap, that folder structure is MyName.MyCoolShirt ➡ content.

Open GlacierKit. We will need to select this mod folder. In the **Files** tab at the top, click the big button labeled **Select a project**. Navigate to the **MyName.MyCoolShirt** folder you just made and select it.

Go to the **Game content** tab, second from the top that looks like a box. Remember what the Casual Suit was called? That's right, `bangkok_gloves`—enter that into the search box and hit enter. In the tree you will find `outfit_agent47_bangkok_gloves_heroa_v0.entitytemplate`. Click it and you will see a bunch of information about it. Click the **Open in editor** button.

Expand the root OUTFIT entity in the tree. What you see in the tree is what makes up the outfit. Model parts, material overrides, cloth collisions, and things like that.

For this tutorial, you're looking for the entity named `male_reg_agent47_bangkok_shirt`, it's further down in the tree. Click on it.

You'll see the entity's info on the screen on the right in standard JSON format. We're looking to place a texture override object inside `properties`. Feel free to copy the following:

```json
        "Texture2D_01": {
	        "type": "ZRuntimeResourceID",
	        "value": {
	    	    "id": "[assembly:/_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex",
	    	    "type": "normal"
	        }
        },
        "Texture2D_01_enab": {
	        "type": "bool",
	        "value": true
        },
```

You recognize that path in the `id` parameter, right? That's right, it's our new `TEXT` path! Paste the code snippet directly after the `"ConstantVector1D_06_Value_op"` property closes.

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
				"rotation": {
					"x": -0.0,
					"y": 0.0,
					"z": -0.0
				},
				"position": {
					"x": 0.0,
					"y": 0.0,
					"z": 0.0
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
				"id": "[assembly:/_pro/characters/assets/hero/agent47/textures/my_cool_and_awesome_shirt.texture?/diffuse_a.tex](ascolormap).pc_tex",
				"type": "normal"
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

These are all the changes we need to make. If you look at the open tab at the top of the window now, you have a diskette save button. Click the button, go into your **content** folder, and we will save our file. You can call it `myawesomeshirt`. This will make a patch file for the entity.

We have our new texture, its `.texture.json` file, and our entity patch. The last step is getting it into the game.

## Making Our SMF Mod

In GlacierKit, click the **Files** tab to the left, at the very top. Right click the **MyName.MyCoolShirt** folder and click **New File**. Call it **manifest.json** and hit enter. Click the file to open it.

Paste the following info into it. If GlacierKit asks for permission to access your clipboard, click **Allow**.

```json
{
    "$schema": "https://raw.githubusercontent.com/hitman-rs/simple-mod-framework/main/docs/.gitbook/assets/manifest-schema.json",
    "id": "MyName.MyCoolShirt",
    "name": "My Cool Shirt",
    "description": "Makes the Casual Suit totally rad.",
    "authors": ["My Name"],
    "version": "1.0.0",
    "frameworkVersion": "3.0.2",
    "url": null,
    "conditions": { "supportedGames": ["h3"] },
    "data": {
        "contentFolders": ["content"]
    }
}
```

:::tip VSCode Schema

If you edit the manifest with GlacierKit or Visual Studio Code, they will use the schema you imported with the first line to help you validate your manifest. That is, if you make any errors or write anything invalid, the editor can point it out to you. This is why we first recommend VSCode or GlacierKit as editors.

:::

`frameworkVersion` is the version of the framework you are currently using. At the time of writing, the latest version is 3.0.2. A mod can't be used with an older version than this.

`url` is where the mod can be downloaded, which SMF uses to look for updates. Keep it `null` until you have released the mod.

`contentFolders` in the manifest tells Simple Mod Framework what folders will be used for mod content.

Move the two texture files you created earlier into the content folder. So when all is said and done, this should be the tree structure of your mod:

```
📁MyName.MyCoolShirt
├── 📁content
│   ├── my_cool_and_awesome_shirt.texture.json
│   ├── my_cool_and_awesome_shirt.texture.png
│   └── myawesomeshirt.entity.patch.json
├── manifest.json
└── project.json
```

That's all we need. Start Simple Mod Framework and go to the **Mods** page. Find your mod in the list under Available Mods and click **Enable**, then **Apply Mods** and watch it work for a moment. When it says **Deployment successful**, start up the game.

Go into pre-planning at any level you like and choose the Casual Suit with Gloves. Start the level, and if you did everything right, the fruits of your labor should be before your eyes!

![Agent 47 wearing a very dashing, modded, floral patterned shirt.](/img/suitmodding/basicretexture/endresult.jpg)

You can now zip up your SMF mod and release it into the world. You're a mod author now.
