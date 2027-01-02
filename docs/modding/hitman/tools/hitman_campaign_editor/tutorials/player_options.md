---
sidebar_position: 5
title: Options for Players
description: Letting players choose which parts of your mod they want
---

# Options for Players
Players can choose options for a mod in the Simple Mod Framework. For this tutorial, we will let them turn a bonus mission on.

## Adding an option
1. Go to *Options* > *Player options*, and click *New option*.
2. Choose *On or off*, enter a name, and click *Add*.
3. Write a *Description*, so that players know what it does.
4. If most players should have it, tick *On unless players turn it off*.

These are all the kinds:

| What players do | For example |
|---|---|
| On or off | Turn a bonus mission on |
| Pick one | Choose one of three targets |
| Number, text or colour | Set a value, which your files have as `#{option:the-id}` |
| Automatic | Nothing, as a condition decides, such as another mod that is installed |
| Group | See several options together |

## Choosing what belongs to it
Click *Add things*, and tick what should only be in the game with this option: missions, characters, suits, items, images,
texts, scenes, or any other file. Everything that isn't part of an option is always in the game.

![An option with a mission and a character](/img/hitman_campaign_editor/player_options.jpg)

Things that only work together, such as a suit and its unlockable, move together. For *Pick one*, every choice has a list of
its own.

When you save, the editor moves the files to a folder of the option, such as `options/bonus-mission`.

:::warning
With Peacock, the campaigns and missions come from the plugin, which is one file. So a mission that is part of an option still
shows in the menus of Peacock without it, unless you put the plugin into the option too.
:::

## Trying it out
Open your mod's settings in the Simple Mod Framework, change the option, and deploy. Try it once with the option and once
without it.
