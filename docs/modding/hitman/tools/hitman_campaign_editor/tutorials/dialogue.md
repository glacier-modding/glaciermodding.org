---
sidebar_position: 3
title: Dialogue
description: Finding and changing what people say in missions, and adding your own recordings
---

# Dialogue
For this tutorial, we will find a line of the game by its subtitles, change it, and then add a recording of our own.

You need [FFmpeg](https://ffmpeg.org/download.html) for adding recordings.

## Finding a line
Go to *Media* > *In-game dialogue*. *In this mod* has the dialogue of your mod, and *From the game* has everything that people
say in the game and that has subtitles. Type some words of the subtitles into the search, or pick a place to only see what
people say there.

![Searching the dialogue of the game](/img/hitman_campaign_editor/game_dialogue.jpg)

Click on a line to hear it. The timeline shows when each subtitle appears. Drag it or its edges to change that, and change the
text in the table.

The game's files stay as they are. What you change gets saved in your mod, and *Use the game's again* takes it out.

## Replacing a recording
1. Click on the line, and then on *Use my own recording*.
2. Choose your file. Any common format works, such as WAV, MP3 or FLAC.
3. Check the subtitles, as they stay the same.

The lips of the character still move like they did for the old recording.

## Adding new dialogue
1. Click *New dialogue*, and choose your recording.
2. Add the subtitles on the timeline.
3. For *Who says it*, choose what fits. It decides how the recording sounds in the game, and how loud it is.
4. Click *Save*.

![New dialogue with its subtitles](/img/hitman_campaign_editor/dialogue.jpg)

Nobody says it yet, as that's up to the scene. Click on the *ID* to copy it, and use it in GlacierKit as the `m_pAudioEvent` of
an `actoroneliner` entity, as shown at [Pins That Affect NPCs](/docs/modding/hitman/guides/customcampaigns/npc_pins).
[Luring an NPC with a Phone](/docs/modding/hitman/guides/customcampaigns/phone_meeting) has an example with a phone call.

Simple Mod Framework only puts dialogue into the game that a scene uses. Listen to it in the game before you release your mod.
