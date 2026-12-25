---
sidebar_position: 2
description: An introductory modding guide that will show you how to swap 47's Signature Suit with an NPC.
---

# NPC Swap Guide

## Recommended Reading

-   [Glacier 2 Modding Basics](/docs/glacier2/glacier_game_overview.md)
-   [Chunk Data](/docs/modding/hitman/guides/locating_locations.md)

## Requirements

-   [GlacierKit](/glacierkit)
-   [Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework)
-   A program to extract and archive ZIP files (such as 7-Zip)

## Background

Replacing an outfit requires you to identify an outfit to be replaced as well as an outfit to be replaced by. For the purpose of this tutorial, we will attempt to replace 47’s Signature Suit with that of Silvio Caruso, who is already present in the game's files.
We will change the outfit with [GlacierKit](/glacierkit), and add it to the game with [Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework), which generates the files that the game loads and puts them in the right folder.

Every outfit in the game has its own TEMP/TBLU combo. TEMP files are **Templates** whereas TBLU files are **Template Blueprints**. Note that these files don't actually contain the _assets_ of the character's outfit, such as models, textures, etc. These files merely tell the game which assets to use (hence why they're called "templates", or "TEMP" for short). Therefore, this tutorial only covers replacing outfits that are already present in the game's files, and not custom outfits that have to be imported.

## Chunk Basics

You will notice from [Glacier 2 Modding Basics](/docs/glacier2/glacier_game_overview.md) that the game's data is split into "chunks" numbered chunk0 to chunk27. Also, all chunks will have additional patch chunks (e.g., chunk0patch2). Generally, these chunk files correspond to a location in the game and hold the content that is specific to that level. However, some chunk files contain assets used in most levels and will therefore always be loaded (e.g., chunk0).

For example, if we look at the [Chunk Data](/docs/modding/hitman/guides/locating_locations.md), we can see that the content for the Paris level is located in `chunk27`. We can also see that Season 1 is `chunk21`, and Legacy is `chunk8`. Finally, we have `chunk1` (Base) and `chunk0` (Dubai/Boot). When the game loads a level, it will only load the content needed for that specific level, but the chunks will also be accessed in a specific order. To visualize the relationship between chunks, we can use the [Hitman 3 Chunk Hierarchy flowchart](/img/chunkdata/chunk_data_diagram.svg) (which was created by Oakheart, based on an earlier chart by invalid). So, if we follow along with the flowchart (starting with chunk27), we can see that the chunks for Paris would be accessed in the following order:

> chunk27 (Paris) -> chunk21 (Season 1) -> chunk8 (Legacy) -> chunk1 (Base) -> chunk0 (Boot).

Note that while chunk0 can be accessed _from_ anywhere, it is a one-way street; chunks higher in the hierarchy cannot access chunks lower in the hierarchy. The lower the chunk _number_, the higher it is in the chunk _hierarchy_. Therefore, while chunk1 can access chunk0, chunk0 can not access chunk1, because chunk1 (Level 1) is lower in the hierarchy than chunk0 (Level 0). Furthermore, chunks cannot access adjacent chunks. So, as we can see from the flowchart, chunk12 can not access chunk11, but it can access chunk9.

If that all sounds a bit too confusing, don't worry. Simple Mod Framework makes sure that the game can load everything your mod uses, so you only need this to know where to look for files.

Using these resources, we can begin to get an idea of where to look for Silvio Caruso's TEMP/TBLU files. We can see that the assets for Sapienza are in chunk26, and since that's a Hitman 1 location, chunk8 (Legacy) and chunk21 (Season1) may also have what we're looking for. Finally, chunk0 (Boot) and chunk1 (Base) are definitely worth checking as well, as these are essentially "main" chunks.

Another hint: most (if not all) outfit TEMP/TBLU files start with the string `outfit_` typically followed by the level's name/codename or character's name, and end with the string `.pc_entitytemplate`. While it is important to note that this will only be true for outfits we have the paths for, you are unlikely to run into issues as we do have the paths for almost all of them.

Therefore, we need to identify which `outfit_*****.pc_entitytemplate` file belongs to Silvio Caruso, and we know it's probably in either chunk0 (Boot), chunk1 (Base), chunk8 (Legacy), chunk21 (Season 1), or chunk26 (Sapienza).

## Finding the Correct Files

[GlacierKit](/glacierkit) allows us to search the game's files. Go to the `Game content` tab, and type what you are looking for in the search box. The results are shown as a tree of folders.

There are two ways to find the correct files. You can search for them yourself, or you can use community-made resources to quickly find the correct files. Using the community-made resources will save you time as most of the work has been done for you. Note that while this is easier, you will skip some valuable steps in the modding process, which might be useful to know if you decide to make more complex mods. Therefore, if you are creating your first Hitman mod, you are recommended to try and find the correct files yourself.

### Finding the Correct Files (Using Community Resources)

Now, while we _could_ search for the files manually, it isn't strictly necessary. Instead, we can use HMBM47's [Hitman 3 Outfits Spreadsheet](https://docs.google.com/spreadsheets/d/e/2PACX-1vRDiyiqdRebu0Olvvkr20CDhh6ANxu7FOQZ_O-1YHFN9e6kh0WmpbwDYbfgzevSvc3fO4_4Exu1fmQH/pubhtml#). We also have grappigegovert (who created the original outfit list) and 2kpr (who compiled a list of the NPCs by their names, their outfits, their pieces, etc.) to thank for this wonderful resource.

If we access the `Outfits by Character Name` section of the spreadsheet, we can see each NPC's in-game name is located in the `Name` column on the right, while their outfit's filename is in the `Outfit` column. So, if we simply search for `Silvio Caruso` and then check the `Outfit` column, we can see the filename we're looking for is `outfit_silviocarusso_actor_v0`.

If we now go back to GlacierKit and search for `outfit_silviocarusso_actor_v0`, we get the file `outfit_silviocarusso_actor_v0.entitytemplate`.

It is important to note that in some cases, the path of a file is not known, and this applies to all files in general. Such files can only be found by their hash. In our case, however, the path of Caruso's outfit is known, so we can find it without issue.

### Finding the Correct Files (Manually)

When creating your first Hitman mod, finding the correct files to modify is arguably the biggest initial challenge. So, knowing how to utilize the search function is key.

If we search for `outfit_`, we get all the files that have this in their path. Set the filter next to the search box to `Templates`, so that only entities are shown. If we then look in the folder `_pro/characters/templates/sapiensa`, one of the results is:

> `[assembly:/_pro/characters/templates/sapiensa/char_sapienza_unique.template?/outfit_`**francescadesantis**`_actor_v0.entitytemplate].pc_entitytemplate`

By name alone, we can derive that this has to be Francesca De Santis' outfit, but she's not who we're looking for. Logically, you would expect the string `outfit_silviocaruso` to give you Silvio Caruso’s files. However, searching for this doesn’t give any results, meaning the outfit file doesn't match Silvio Caruso’s name (or at least not exactly). Therefore, his outfit must use a different name.

Let's take another look at De Santis' outfit string, since Caruso's probably follows a similar pattern:

> `[assembly:/_pro/characters/templates/sapiensa/`**char_sapienza_unique.template**`?/outfit_francescadesantis_actor_v0.entitytemplate].pc_entitytemplate`

It seems all unique characters (i.e. not generic guards or civilians) in Sapienza should contain the `char_sapienza_unique` string, which we can use to search. Searching for this string yields a decent number of results: the priest, the red plumber, the street performer, the caddie, and:

> `[assembly:/_pro/characters/templates/sapiensa/char_sapienza_unique.template?/charset_silviocaru`**ss**`o.entitytemplate].pc_entitytype`

So it looks like his name is misspelled with an extra "S" in the game's files, which is why `outfit_silviocaruso` was not returning any results.
We're getting close, but we need to find the files starting with `outfit_` as the files starting with `charset_` will not work for what we are trying to do.
So let's try searching `outfit_silviocarusso` (now that we know it includes an extra "S").

Bingo! There he is.

## After Finding the Correct Files

Silvio Caruso has two outfit variants, as indicated by `_v0` and `_v1` in the filenames. Remember that these files contain references to the components that are used for a certain outfit. Therefore, by clicking the `v1` variant and looking at the `References` on the right side, we can see what the outfit consists of. In this case, we can see the entry:

`[assembly:/_pro/characters/assets/workers/scientist_01/geometry/malereg_`**hazmatsuit**`_01.wl2?/shoes.weightedprim](bodypart).pc_weightedprim`

This shows us that the v1 variant is Silvio Caruso in a hazmat suit. Therefore, v0 must be his standard suit simply because it's the only other option. However, to make sure, we can click the v0 file and examine its references as well. v0 makes no mention of a hazmat suit, but does reference other components we know to be part of Caruso's standard suit, like "cigarettepack," "pullover," and "necklace."

## Creating the Mod Folder

Go to the `Mods` folder of Simple Mod Framework, and create a new folder named `HitmanModder.SilvioCarusoSwap`. This is the ID of our mod: your username, a period, and the name of the mod without spaces. Inside this folder, create a folder named `content`. All files that change the game go in there.

## Extracting the File

In GlacierKit, click `outfit_silviocarusso_actor_v0.entitytemplate`, and click `Extract as QuickEntity JSON`. Save it in the `content` folder as `silvio_caruso.entity.json`. You can name it whatever you'd like, but make sure it ends with `.entity.json`.

This one file is all we need. The models and textures that the outfit uses are already in the game, and Simple Mod Framework makes sure that they are loaded wherever 47 can wear the suit.

## Finding the Suit to Replace

Every entity in the game has a **factory** (the TEMP file) and a **blueprint** (the TBLU file). A mod that has an entity with the same factory and blueprint as one of the game replaces it. So to put Caruso in the place of the Signature Suit, we give Caruso's outfit the factory and blueprint of the Signature Suit.

### Manually

All of 47's suits begin with the string `outfit_agent47`, so you can search for that in GlacierKit. Many of the filenames will match up with the suit's in-game name, but many will not. Some suits have their own codenames\*, and some use the codename for the level they're from\*\*. Finally, you'll notice that many suits have both an `actor` and a `heroa` variant. The actor variants are for NPCs, while the heroa variant is specifically for 47, so you'll always want to use the heroa variants when creating NPC or outfit swaps.

In this case, the default Signature Suit is fairly easy to find, as it matches up with the in-game name (`outfit_agent47_signaturesuit_heroa_v0`). Click it to see its hash, which is `00FF8C6314EA882E`. This is the factory. Among its references is the file with the same name that ends in `.pc_entityblueprint`. This is the blueprint, and its hash is `0046BB3BE76661CC`. Make a note of both.

### Using Community Resources

Alternatively, we can use HMBM47's [Hitman 3 Outfits Spreadsheet](https://docs.google.com/spreadsheets/d/e/2PACX-1vRDiyiqdRebu0Olvvkr20CDhh6ANxu7FOQZ_O-1YHFN9e6kh0WmpbwDYbfgzevSvc3fO4_4Exu1fmQH/pubhtml#), only this time, we'll access the `chunk0 47 Base Suits` section. As before, we'll see each suit's in-game name in the `Name` column, and the suit's filename in the `Outfit` column. If we search for `Signature Suit`, we can determine which is the default version and which is the gloved version by looking at either the `Notes` column, or the filename in the `Outfit` column. The `TEMP` column has `00FF8C6314EA882E.TEMP`, so the factory is `00FF8C6314EA882E`. The `TBLU` column has `0046BB3BE76661CC.TBLU`, so the blueprint is `0046BB3BE76661CC`.

## Modifying the File

In GlacierKit, go to the `Files` tab, click `Select a project` and select the `HitmanModder.SilvioCarusoSwap` folder. Click `silvio_caruso.entity.json` to open it, and go to its `Metadata` tab.

Replace what is in `Factory` with `00FF8C6314EA882E`, and what is in `Blueprint` with `0046BB3BE76661CC`. Then save the file.

If you open the file in a text editor instead, these are the `factory` and `blueprint` near the top of the file, not the ones further down:

```json
    "factory": "00FF8C6314EA882E",
    "blueprint": "0046BB3BE76661CC",
```

## Creating a Mod Using Simple Mod Framework

There's only one step left, and that's creating the mod's manifest for [Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework) (which will hereon be referred to as "SMF"). As the name implies, the manifest includes information such as the mod's name, author's name, version number, content folder(s), etc.

In GlacierKit's `Files` tab, right click the `HitmanModder.SilvioCarusoSwap` folder, click `New File`, and name it `manifest.json`. Open it and paste this:

```json
{
    "$schema": "https://raw.githubusercontent.com/hitman-rs/simple-mod-framework/main/docs/.gitbook/assets/manifest-schema.json",
    "id": "HitmanModder.SilvioCarusoSwap",
    "name": "Silvio Caruso Swap",
    "description": "Swaps 47's Signature Suit with Silvio Caruso.",
    "authors": ["HitmanModder"],
    "version": "1.0.0",
    "frameworkVersion": "3.0.2",
    "url": null,
    "conditions": { "supportedGames": ["h3"] },
    "data": {
        "contentFolders": ["content"]
    }
}
```

You can change the id, name, description, and authors to your liking. If you change the id, give the mod's folder the same name. Just make sure to only modify the text within the quotation marks. This needs to follow proper JSON syntax, including all quotation marks, commas, brackets, etc.

`frameworkVersion` is the version of SMF that the mod is made for. As of this writing, the current version is 3.0.2. `url` is where your mod can be downloaded, and stays `null` until you have released it.

Your mod should now look like this:

```
📁HitmanModder.SilvioCarusoSwap
├── 📁content
│   └── silvio_caruso.entity.json
└── manifest.json
```

Save the manifest.json file, open SMF, and go to the `Mods` page. If your `manifest.json` was set up correctly, you should see your mod listed under `Available Mods`. If it's missing, there must be an issue with your `manifest.json`, so you would need to go back and compare it with the example.

If your mod appears on the list, all you need to do is click the `Enable` button next to it, and then the `Apply Mods` button. This will deploy your mod, and any other mods you have enabled. The only thing left to do is launch Hitman 3, and load into a level with 47's Signature Suit. If you've done everything correctly, Silvio Caruso will be in 47's place.

Congrats! You are now an official modder :)

## Sharing a Mod

If you have followed the instructions above correctly, you should now have a folder with your mod in the `Mods` folder of SMF. To share this mod, simply add the `HitmanModder.SilvioCarusoSwap` folder to a ZIP file. This ZIP file can now be shared with friends or uploaded to [Nexus Mods](https://www.nexusmods.com/hitman3). To install your mod, the end user only needs to click `Add a Mod` in SMF and choose the ZIP file.

When uploading mods to Nexus Mods, there are a few things to keep in mind. First, you'll want to make sure that what you're uploading is unique and has not already been released by another modder. For example, since azirus3 has already uploaded an NPC swap pack that includes Silvio Caruso, we probably wouldn't want to upload our swap as a stand-alone mod. Also, you'll want to consider if what you're releasing will need its own stand-alone page and will appeal to as many users as possible. For example, if we were to create a number of small suit modifications and release them all as separate mods, it could lead to a lot of clutter (think ReShade presets). But if we were to collect all those modifications and release them as a single mod, not only would it make things less cluttered, but it would also be easier for the end user as everything would be available in one place.

Of course, you are free to release whatever you'd like as long as it doesn't break any rules or include other people's work without their permission. These are only guidelines for those new to the modding scene.

## TL;DR

1. Make a folder for your mod in SMF's `Mods` folder, with a `content` folder in it.
2. In GlacierKit, find the outfit\_\*\*\*\*\*\* file for the outfit/NPC you're looking for.
3. Extract it as QuickEntity JSON to the `content` folder.
4. Find the factory (TEMP) and blueprint (TBLU) of the suit you want to replace.
5. Open the outfit's \*\*\*\*\*\*.entity.json and replace its factory and blueprint with the ones you found in step 4.
6. Add a manifest.json.
7. Enable the mod in SMF and then click `Apply Mods`.

## Credits

`Metaphoria` - Tutorial author.

`Oakheart` - Editing, conversion to markdown, and the V2 chunk flowchart.

`invalid` - Original chunk flowchart, on which V2 was based.

`Notex`, `REDACTED`, [and all RPKG contributors](https://github.com/glacier-modding/RPKG-Tool/graphs/contributors) - RPKG Tool.

`Atampy26` - Simple Mod Framework, QuickEntity, and GlacierKit.

`HMBM47` - Hitman 3 Outfits spreadsheet. The original lists were created by grappigegovert and 2kpr, which were then formatted, expanded, organized, and later added to by HMBM47.

`grappigegovert`- Original outfit list.

`2kpr` - Compiled a list of the NPCs by their names, their outfits, their pieces, etc.

[All contributors to glaciermodding.org](https://github.com/glacier-modding/glaciermodding.org/graphs/contributors)

## Suit Codenames

```
birthsuit = Premiere White Suit
lifesuit = Crimson Red Suit
deathsuit = Ultimate Black Suit
[colour]specialsuit = All Platform Specific Suits (e.g. blackspecialsuit = The Black Streak)
hotsummersuit = Summer Suave Suit
newzealandsuit = Tactical Wetsuit
northamericasuit = Suburban Suit
northseasuit = Tuxedo and Mask
outdoor = Snow Festival Suit/Intro Suit
prologue = Tactical Turtleneck
s1challengesnormalall = Classic All-Black Suit
s1elusive = Black Winter Suit
s2elusivesa1 = The Undying Look
s2elusive15 = Casual Undercover
snakecharmer = The Cashmerian
spring_break = Blue Flamingo Suit
wolverine = Subject 47
summersuit = Summer Sightseeing Suit
```

## Suit Level Codename Examples

```
bulldog = Dartmoor (e.g. outfit_agent47_bulldog_heroa_v0 = Classic Cut Long Coat Suit)
fox = Berlin (e.g. outfit_agent47_fox_gloves_heroa_v0 = Number Six with Gloves)
stingray = Haven Island (stingray_heroa = The Tropical Islander, stingray_reward = The Tropical Suit)
```
