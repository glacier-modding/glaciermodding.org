---
sidebar_position: 0
description: Creating a Campaign Mod
---

# Creating a Campaign Mod

First, we need a mod to put our campaign in. GlacierKit can make one for us, with the Simple Mod Framework mod template.

Note: Custom campaign mods only work in Offline mode or can be set up to work with [Peacock](https://thepeacockproject.org/).

In this example we will be creating a custom campaign named `Hitman Campaign Demo`.

## What are Git and GitHub?
Git keeps the history of your mod. Each time you get something working, you save a snapshot of all the files, which is called a commit. GitHub is a website that keeps a copy of those snapshots online, so it's also a backup. With the mod template, it even makes the download of your mod for you, and Simple Mod Framework tells your players when there is a new version.

> **Never used Git before? Don't worry, it's not too difficult.** GlacierKit has buttons for everything that this guide needs. You don't have to learn any commands, and once it's set up, saving your work is a matter of typing a short message and clicking a button.

It's worth it, because Hitman modding involves a lot of details, and if any of them are incorrect, the mod may not deploy, or the mission may crash. If you commit every time something works, you can always look back at the last version that worked, and see what is different since then.

> Already have a repository, or prefer your own Git tools? See [If you already use Git](#if-you-already-use-git).

## Setting up
You only have to do this once.

1. Create an account on [github.com](https://github.com/signup) if you don't have one already.
2. Install Git, which GlacierKit uses in the background. On Windows, download the installer from the [Git for Windows](https://git-scm.com/download/win) page and run it. It asks a lot of questions, but you can leave them all as they are and keep clicking `Next`. On Linux, install the `git` package of your distribution.
3. Git puts a name and an email address on every commit, so it needs to know yours. Open a terminal (on Windows, search for `Terminal` in the start menu), and enter these two lines, with your own name and email address:
   ```batch
   git config --global user.name "Hitman Modder"
   git config --global user.email "you@example.com"
   ```
   It doesn't have to be your real name. Anyone who can see your repository can see the email address, so if you'd rather keep yours private, use the `noreply` address from the [email settings](https://github.com/settings/emails) of your GitHub account.
4. Deploy with Simple Mod Framework at least once, even if you don't have any mods yet, so that GlacierKit knows where to find it.
5. Open GlacierKit. If it was already open while you installed Git, restart it. On the `GlacierKit settings` tab, click on your copy of HITMAN 3 if it isn't selected yet.

## Creating the mod
Open the `Files` tab of GlacierKit. If another project is open, click on its path at the top of the panel to see where to choose one.

1. Click the `Set up GitHub` button. It shows a code. Copy it, click `Log in`, and enter the code on the GitHub page that opens. If you've done this before, you won't see this button.
2. Click the `Create a GitHub mod` button.
3. For the `Mod ID`, enter `HitmanModder.HitmanCampaignDemo`, with your own name in place of `HitmanModder`.
4. For the `Mod name`, enter `Hitman Campaign Demo`, or the name of your own campaign.
5. For the `Author(s)`, enter your name.
6. Click the `Create` button.

That's it! GlacierKit has made a repository for your mod on your GitHub account, put a copy of it in the `Mods` folder of Simple Mod Framework, and opened it.

> The new repository is private, so nobody else can see it yet. We'll make it public when the campaign is ready to be shared.

> If you'd like to try things out without GitHub first, click `Create a local mod` instead. You can always put it on GitHub later, with the `Upload to GitHub` button on the `Git` tab.

## If you already use Git
You don't have to use GlacierKit for this. Make your commits with whatever you prefer: the command line, GitHub Desktop, or your editor. Whenever this guide says to commit, just do it your own way.

We do still recommend the [smf-mod template](https://github.com/hitman-rs/smf-mod), as it's what makes the releases, the changelogs and the update notices of your mod work.

* **For a new mod**, click `Use this template` on the [template's page](https://github.com/hitman-rs/smf-mod), and clone your new repository to `[SMF DIRECTORY]/Mods`. The folder has to have the same name as the `id` of the mod, such as `HitmanModder.HitmanCampaignDemo`. Then run `.github\setup` in it, which sets up the formatting and a merge driver for entity files.
* **For a mod that already has a repository**, open its folder in GlacierKit, and on the `Git` tab, click `Use template locally`. This adds the template to your mod in a commit, and your history stays as it is. The [README of the template](https://github.com/hitman-rs/smf-mod#transferring-an-existing-mod) explains how to do it by hand.

The template makes a release for each push to `main` with a `feat` or `fix` commit in it. Its README describes how to use branches to put more changes in one release.

## Next Steps

Now you should have a local copy of your mod, ready to be deployed using `Simple Mod Framework`. It won't do anything yet though, so lets get some things setup in the `manifest.json` file.
