---
sidebar_position: 2
title: Cutscenes
description: Adding cutscenes and mission briefings from your own videos, with subtitles
---

# Cutscenes
For this tutorial, we will add a video of our own, give it subtitles, and show it between two missions or as a briefing.

You need [FFmpeg](https://ffmpeg.org/download.html) for this. If the editor doesn't find it, choose it in *Options* > *Editor*.

## Adding a video
1. Go to *Media* > *Cutscenes*, and click *New cutscene*.
2. Choose your video. Any common format works, such as MP4 or MKV.

The editor converts it to the format of the game, with 1920 × 1080 pixels and 30 pictures per second. One minute takes about
100 MB, so keep it short.

## Adding subtitles
Click on the cutscene to see its subtitles below it. To write them while you watch:

1. Play the video, and pause it where someone starts to talk.
2. Click *Add a line here*, and write the text in the table. *Who* is the name that shows before it.
3. Play on until they've finished, and click *End the line here*.

![A cutscene with its subtitles on the timeline](/img/hitman_campaign_editor/cutscene.jpg)

You can also drag a line on the timeline to move it, or drag its edges to change when it starts and ends. If you have the
subtitles already, click *Use a file* and choose an SRT or VTT file.

Pick another language at the top right to translate them.

## Showing it in the game

| Where | How |
|---|---|
| Between the missions of a campaign | In *Campaigns*, click *Add a cutscene*, and choose it. |
| As the briefing of a mission | Open the mission, and click *Add a briefing video* below the briefing. |

Both also let you add a new video right there. For a briefing, choose *A video from my computer…*. *Edit the subtitles* then
takes you to its subtitles.

![A mission with a briefing video](/img/hitman_campaign_editor/briefing_video.jpg)

The cutscenes of the game work here too. To see them, click *From the game* on the *Cutscenes* page, and click on one to play
it.

![The cutscenes of the game](/img/hitman_campaign_editor/videos_game.jpg)

Save, deploy the mod, and watch the cutscene in the game before you release it. The preview in the editor only shows what the
editor has converted.

For a cutscene that plays inside of a mission, see [Adding an Intro Sequence](/docs/modding/hitman/guides/customcampaigns/sequences) and
[Exit Cutscenes](/docs/modding/hitman/guides/customcampaigns/exit_cutscenes).
