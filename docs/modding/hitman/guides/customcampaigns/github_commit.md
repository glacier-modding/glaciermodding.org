---
sidebar_position: 3
description: Saving your work with Git, and making a release
---

# Saving Your Work with Git

We've made our first changes, so it's a good time to save them with Git. For this tutorial, we will make a commit, put it on GitHub, and look at the release that it makes.

> This is the only page of this guide that is about Git. After this, you'll just repeat the two steps from [Making a commit](#making-a-commit) whenever you've got something working.

If you'd rather use another Git tool, commit and push your changes with that, and use the same messages as here.

## Making a commit
A commit is a snapshot of your mod, with a short message that says what has changed.

In GlacierKit, open the `Git` tab on the left sidebar. At the top, it lists all the files that have changed since the last commit: green ones are new, purple ones have been modified, and red ones have been removed.

1. Choose what kind of change it is, and describe it:
   * For the `Type`, choose `New feature`.
   * For the `Message`, enter `add the campaign menu`. Start with a lowercase letter.
2. Click the `Commit and sync` button.

GlacierKit now saves the snapshot, and uploads it to GitHub. The commit appears in the `History` list below.

### Which button?

| Button | What it does | When to use it |
|---|---|---|
| `Commit locally` | Saves the snapshot on your computer only | For every small step that works. You can make as many as you like. |
| `Commit and sync` | Saves the snapshot, and uploads it to GitHub with all the earlier ones | When something is finished, and you want a new version of the mod |

If you only have local commits left to upload, click the `Sync with cloud repository` button above the history.

### Which type?

| Type | For |
|---|---|
| `New feature` | Something new, such as a mission or an NPC |
| `Improvement` | Making something better that was already there |
| `Fix` | Repairing something that didn't work |
| `Refactor`, `Chore` | Changes that a player doesn't notice |

The type and the message end up in the changelog of your mod, so write them for your players. Only tick `Breaking change` for the first finished version of your mod, which makes it version `1.0.0`, or for changes that make it incompatible with other mods.

## Looking at the release
A few minutes after you sync, GitHub has made a new version of your mod by itself. Go to your repository on [github.com](https://github.com), and look at `Releases` on the right side of the page. It has the changelog, and a `mod.framework.zip` file which players can install with Simple Mod Framework.

You don't have to do anything for this. The template updates the version number and the link in the `manifest.json` file too. It does that in a commit of its own, named `chore: mod update`, which GlacierKit downloads the next time that you sync.

> No release? On the page of your repository, click on the `Actions` tab. If there is a red cross, click on it to see what went wrong. Most of the time, it's a mistake in the `manifest.json` file.

## Making the mod public
Your repository is private at first, so only you can see its releases. When you want to share the campaign, open the `Settings` tab of your repository on GitHub, scroll down to `Danger Zone`, and click `Change visibility`. The name of that section sounds worse than it is: everyone can then see your files, but only you can change them.

Players can only download your mod, and get its updates, when the repository is public.

## When something breaks
Sooner or later, a mission will crash after a change. That's what the commits are for:

1. Look at the list of changed files on the `Git` tab. If the last commit worked, the problem is in one of those.
2. To compare a file with an earlier version, open it on your repository's page on GitHub, and click `History`. Click on a commit to see exactly which lines have changed.
3. To get the earlier version back, click on the `<>` button next to the commit in that list, and copy the contents to your own file.

So commit often. A commit after each step that works means there is only a little to search through.

## Working with others
For a mod that you make on your own, you don't need anything else. If you work on one with other people, or want to keep an unfinished part away from the next release, you can use branches: separate versions of your mod that you can merge later. Choose `Create new branch` from the `Branch` list on the `Git` tab to make one. The [Contributing to GitHub Projects](/docs/modding/github) page explains how that works, and what a pull request is.

## Next Steps

Now that we have saved our changes and made a release, let's create the MenuMapSetup and use it in the main menu.
