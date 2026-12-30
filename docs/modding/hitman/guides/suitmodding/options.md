---
sidebar_position: 7
description: Going into options patches for mods
---

# Options Patches

## Introduction

Options are a way to let the user of your mod tweak their experience. For an outfit mod this might be different colors, gloves, accessories and so on. This is achieved by segmenting different entities and patches into different content folders, and by way of options, selectively applying them.

Let us take our [Street Smart](./newoutfit.md) outfit and introduce a pair of gloves to it, with an option.

## Preparing

Open the project in GlacierKit.

Right click `MyName.StreetSmart` and create a new folder called `patches`. In that folder, make a folder called `gloves`. In that folder, make a folder called `leather`.

That's `patches` ➡ `gloves` ➡ `leather`.

:::info The order of folders

Simple Mod Framework first applies the content folders in the `data` of the manifest itself, and then those of the options, in the order that the options have in the manifest. So an option can patch the entities in your base `content` folder. If a patch depends on another patch, put its option after the other one.

:::

Next, we can prepare our manifest. Open your `manifest.json`, and after `data`, make a new array called `options`. `options` is an array of objects, and our option will look like this:

```json
  "options": [
    {
      "id": "gloves",
      "type": "selection",
      "name": "Gloves",
      "defaultValue": "no-gloves",
      "options": [
        {
          "id": "no-gloves",
          "name": "No gloves"
        },
        {
          "id": "leather-gloves",
          "name": "Leather gloves",
          "data": {
            "contentFolders": ["patches/gloves/leather"]
          }
        }
      ]
    }
  ]
```

Let's break it down.

- `id` - The name by which SMF remembers what the user picked. The user doesn't see it. Don't change it once you have released your mod, or users lose their choice.
- `type` - This is a `selection`, from which the user picks exactly one. The other types you will use most are `boolean`, which can be turned on or off, `color` and `number`, which let the user pick a value, and `optionGroup`, which puts several options together under a heading. `conditional` is a little complicated, but makes an option apply if, as an example, a particular mod is also enabled.
- `name` - What the user sees. You can also add a `description`.
- `defaultValue` - The `id` of the choice that is picked by default.
- `options` - The things to choose from.

Another interesting property is `image` which will display an image for your choice. For instance `"image": "leather_gloves.jpg"` will show the `leather_gloves.jpg` file in the mod folder.

The `data` of a choice can have the same things as the `data` of the manifest itself, including `contentFolders` and `blobFolders`. You may have noticed that "No gloves" doesn't have any. This is because the base outfit doesn't have gloves, so we don't have to patch it. We only have to supply the `contentFolders` for our leather gloves.

## Making the Patch

Now that the manifest is finished let's patch our outfit in GlacierKit.

With your mod selected as the project, go to the **Files** tab. Right click `outfit_street_smart.entity.json` in the `content` folder, and click **Patch This Entity**. The outfit opens in a new tab called *Patch to outfit_street_smart.entity.json*. What you change here is saved as a patch, and the outfit itself stays as it is.

Expand the root outfit and click `Hands`.

I already have a pair of gloves picked out I will show you here. Change the entity name from `Hands` to `Gloves_Leather`. Replace the factory and blueprint as below and introduce a `Diffuse_Color_01_Value` property with the `#2e2e2e` color. Feel free to copy below:

```json
  "factory": "[assembly:/_pro/characters/templates/_part_library/male_apparel/male_reg_apparel_hands.template?/gloves_leather.entitytemplate].pc_entitytype",
  "blueprint": "[assembly:/_pro/characters/templates/_part_library/male_apparel/male_reg_apparel_hands.template?/gloves_leather.entitytemplate].pc_entityblueprint",
  "properties": {
    "Diffuse_Color_01_Value": {
      "type": "SColorRGB",
      "value": "#2e2e2e"
    }
  }
```

That's all we need to do, so click the diskette save button on the tab. Navigate to your mod folder, go into `patches` ➡ `gloves` ➡ `leather`. Save as `leather_gloves`.

If you want to make more patches after this, close the tab and use **Patch This Entity** on the outfit again for each one. Otherwise the next patch would also have the changes of the last.

:::tip Changing a patch later

To open the patch of one of your own entities again, GlacierKit needs to know the files of your mod. For that, **Enable SMF integration** must be on in *GlacierKit settings*.

:::

## Applying and testing

Open Simple Mod Framework now and enable your mod on the **Mods** page if you haven't. Then click the gear next to it and make sure **Leather gloves** is picked. Click **Apply Mods** after this.

Now start the game and double check that the leather gloves have applied.

![47 wearing his leather gloves.](/img/suitmodding/options/gloves_applied.jpg)

If you want you can try turning off the leather gloves option, re-applying your mod and double checking that you have normal hands when the option is not selected.

By leveraging the options system you can introduce wide swathes of configuration to your mods!

## Substitution options

:::info

See also the Simple Mod Framework documentation on [content file substitution](https://simple-mod-framework.gitbook.io/docs/content-file-substitution).

:::

Options can also substitute parameters in content files and entities, in a find-and-replace manner.

We can allow mod users to pick their own glove colors by adding a color option to our manifest like this.

```json
  "options": [
    {
      "id": "gloves",
      "type": "selection",
      "name": "Gloves",
      "defaultValue": "no-gloves",
      "options": [
        {
          "id": "no-gloves",
          "name": "No gloves"
        },
        {
          "id": "leather-gloves",
          "name": "Leather gloves",
          "data": {
            "contentFolders": ["patches/gloves/leather"]
          }
        }
      ]
    },
    {
      "name": "Glove color",
      "id": "glove-color",
      "type": "color",
      "defaultValue": "#2e2e2e"
    }
  ]
```

Open the glove patch with GlacierKit, click the gloves body part and change the `Diffuse_Color_01_Value` value from `"#2e2e2e"` to `"#{option:glove-color}"`.

![The color option in Simple Mod Framework.](/img/suitmodding/options/color_option.png)

Save your change, open Simple Mod Framework, and before deploying the mod go into the mod options and change the color of the gloves with the color picker.

![Gloves colored red.](/img/suitmodding/options/colored_gloves.png)

Different option types will set different values. See the Simple Mod Framework documentation for more.
