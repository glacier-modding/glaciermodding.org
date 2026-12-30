---
sidebar_position: 6
description: Using Outfit Helper to change material values in-engine
---

# SDK Outfit Helper

:::info

Outfit Helper was made during a period of time where the ZHMModSDK's editor could not edit outfits that 47 was currently wearing. You can do this now, but Outfit Helper still has utility in certain cases, and so the mod and guide will remain.

:::

**Outfit Helper** is a helper mod developed to be used in tandem with the [ZHMModSDK](https://github.com/OrfeasZ/ZHMModSDK)'s Editor. It will primarily help you tweak material entity values in-engine, but can also be used to position, rotate and scale models that use attachers. Make sure the SDK is installed into your game first.

## Preparing Outfit Helper

[Download Outfit Helper](https://github.com/JojjeE/outfithelper/releases/latest/download/mod.framework.zip) here and install it like any other SMF mod, with **Add a Mod**.

Add the mod to your load order and click the **cogwheel button** to go to the mod options.

Simply change the factory and blueprint to *your custom outfit's* factory and blueprint, and deploy the Outfit Helper along with your mod.

## Usage

With your mod and the Outfit Helper both deployed, start the game. Make sure that the Editor is active in the ZHMModSDK. Go into the Dubai level and go into the shortcut staircase right next to the start of the mission. You will find the outfit there.

Open GlacierKit, open your mod project and open your outfit entity.

Now, in-game in the Editor, click the **hammer and wrench** button to rebuild the entity tree. Now click the floor of the room you are in, and close the open **Geometry** folder in the list. You will find **Outfit Helper** in the list now. Expand it and you can see the parts that your outfit is made of. If you click a body part template or a material entity, you can freely adjust the material values on the right of the screen.

![Changing material values in-engine using the ZHMModSDK editor](/img/suitmodding/outfithelper/outfithelper.jpg)

As mentioned you can also move, rotate and scale anything that uses an *Attacher*. Press TAB to change gizmo from position, to rotation, to scale.

All values you change will be sent to GlacierKit and updated accordingly. If you are happy, save the outfit in GlacierKit.

Outfit Helper can be very useful to help you determine good values for your wet logic lerps!
