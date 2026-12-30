---
sidebar_position: 1
description: Getting started with modding suits
---

# Getting started

In this category you will find a series of guides related to altering, and even adding new, suits for Hitman: World of Assassination. These guides are presented in order of beginner to expert, starting with simple retexturing jobs, escalating to swapping different parts, to editing parts in Blender and introducing them to Glacier 2 as entirely new models, and going into how to make a suit addon mod for [The Peacock Project](https://thepeacockproject.org/), meaning your custom suit will be _added_ to the game, and not replace any existing suits.

We recommend that you start at the beginning and work your way up, as the early guides have tips for best practices and good habits to form, and the later guides will assume that you have a good grasp of the fundamentals.

## Requirements

This is a list of tools that are essential for any kind of Hitman modding. The tutorials will assume you have them installed and will ask you to make frequent use of them.

- [Simple Mod Framework](https://github.com/hitman-rs/simple-mod-framework/releases/latest)
  - It is prudent to enable developer mode in SMF by going to **Settings** and checking **Enable mod developer mode**.
- [GlacierKit](https://github.com/atampy25/glacierkit/releases/latest)
  - GlacierKit should automatically detect your Hitman installation. Double-check this in the settings (the gear button), if you have multiple installations you can select which one to work with here.
- [Git](https://git-scm.com/install/)
  - GlacierKit uses Git to keep track of your mod's changes over time. Using your project with Git will make it easy to upload to GitHub and integrate with Simple Mod Framework's update checking.
- A program to read and edit JSON files ([VSCode](https://code.visualstudio.com/Download) is recommended, but any basic code editor will suffice. GlacierKit can also handle JSON files if you can't bother downloading anything else.)
- A program to extract and archive ZIP files (such as [7-Zip](https://www.7-zip.org/))

And before you continue on, if you are using Windows, please make sure to [enable file extensions in Windows File Explorer](https://www.google.com/search?q=windows%20file%20explorer%20show%20file%20extensions) as this is _essential_ for the work ahead!
