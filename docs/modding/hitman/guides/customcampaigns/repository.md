---
sidebar_position: 5
description: Repository File
---

# Repository File

For this tutorial, we will go over creating a repository file.

## Repository File brief overview

The repository stores metadata about various things in Hitman: World of Assassination, from starting locations to NPCs, to weapons.

For our purposes we will just be adding a new starting location for now. 

## With the Campaign Editor
1. On the `Campaigns` page, click on the image of the `Bank` mission to open it, and go to `Planning`.
2. Click `New starting location`, enter `CEO's Office`, and click `Add`. As it's the first one, it's also the default one.
3. Click on the description, and change it to `47 has made his way to the CEO's office.`
4. Give it an image, like you did for the campaign. Here is an example that you can use:  
   ![bank_tile_template.jpg](/img/customcampaigns/bank_tile_template.jpg)
5. Click `Save`.

![editor_starting_location.jpg](/img/customcampaigns/editor_starting_location.jpg)

On the right, there is its `Repository` UUID. When we make the scene, 47's spawn point there gets the same one. Click on it to copy it. You can always find it here again, or on the `UUIDs` page.

The editor has added the starting location to the repository, the [unlockables](unlockables.md), the [planning contract](planning_contract.md) and the [mission contract](mission_contract.md).

:::info Under the hood
The rest of this page shows what's in the repository file. If you've used the editor, there's nothing left to do here. To do it by hand instead, follow these steps.
:::

## Creating a repository file
In GlacierKit, switch back to the `Files` tab, right-click on the `shared` folder and create a new file named `hitman_campaign_demo.repository.json`. (The exact filename doesn't really matter, as long as it ends with `.repository.json`, but for this tutorial we'll use `hitman_campaign_demo.repository.json`).

## Modifying the repository file
In GlacierKit, click on the `hitman_campaign_demo.repository.json` file. You will see the repository editor:  
![repository.jpg](/img/customcampaigns/repository.jpg)
Click on the `New item` button, click on the new item that appears, and replace the contents in the text area with this:

```json
{
    "Image": "images/entrances/bank/bank_entrance_ceo.jpg",
    "Name_LOC": "UI_STARTING_LOCATION_BANK_CEO_OFFICE_DEFAULT_NAME",
    "Name": "Bank CEO Office Starting Location",
    "Description": "UI_STARTING_LOCATION_BANK_CEO_OFFICE_DESC"
}
```
You should now see your custom starting location's repository entry.  
![repository_ceo_office.jpg](/img/customcampaigns/repository_ceo_office.jpg)

`Name_LOC` and `Description` are the keys of two texts. Add them to the `localisation` section of the `manifest.json` file:
```json
"UI_STARTING_LOCATION_BANK_CEO_OFFICE_DEFAULT_NAME": { "english": "CEO's Office" },
"UI_STARTING_LOCATION_BANK_CEO_OFFICE_DESC": { "english": "47 has made his way to the CEO's office." }
```

Note the new starting location's repository entry's new UUID, just above the Editor text area. We will need that for the next step, so let's keep this file open so we can access it easily later.

Click the save icon.

## Create the starting location image
In the `blobs/images/` folder, create a new folder named `entrances`. In that folder create a new folder named `bank`. Inside that folder create a new image named `bank_entrance_ceo.jpg`.
![bank_tile_template.jpg](/img/customcampaigns/bank_tile_template.jpg)
> Here is an example you can use for the `bank_entrance_ceo.jpg` file

## Next Steps
Now that we have a repository entry for our new starting location, we need to set it as unlocked to be able to use it.