---
sidebar_position: 4
title: Music
description: Using your own music in a mission
---

# Music
For this tutorial, we will play our own music in a mission, instead of the music of the game.

You need [FFmpeg](https://ffmpeg.org/download.html) for this. Only use music that you're allowed to share, as it's a part of
your mod.

## Adding the music
1. Go to *Media* > *Music*, and click *Add music*.
2. Choose your file. Any common format works, such as WAV, MP3 or FLAC.
3. Click *Save*.

![Music of the mod, with its IDs](/img/hitman_campaign_editor/music.jpg)

The editor makes everything that the game needs to play it. At its end, the music starts again, so a file that loops well
sounds best. It follows the volume of the music in the game's options.

## Playing it in the mission
The scene decides which music plays. Click on the ID next to *Start* to copy it. In GlacierKit, use it as the
`Composition_PlayEvent` of the music collector, as shown on the
[Adding Level Music](/docs/modding/hitman/guides/customcampaigns/level_music#using-your-own-music) page.

The ID next to *Stop* is for the event that fades the music out.

Simple Mod Framework only puts music into the game that a scene uses. Listen to it in the game before you release your mod.
