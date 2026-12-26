---
sidebar_position: 2
title: API
description: Search HITMAN resources by hash or path, inspect package history, browse repository entries, compare archives and export JSON or CSV with the HitmanDB API.
---

# API

Use the HitmanDB API to find a resource, look up the archives that contain it, browse repository entries or compare two packages.
The API reports historical archive membership. It does not resolve which patch takes precedence in an installed game.

**Base URL** `https://hitmandb.glaciermodding.org/api`

Send HTTP `GET` requests with URL-encoded query parameters and no request body.
Responses are JSON except for CSV exports. Endpoint names are relative to the base URL. HTTP examples include the `/api` prefix.

## Search

`GET /search`

Search by hash alone if you don't know the resource type. Add a type to narrow the lookup.

```sh
curl 'https://hitmandb.glaciermodding.org/api/search?q=003B993A25498AE6&type=AIBB'
```

One database snapshot returned this response.

```json
{
  "total": 1,
  "offset": 0,
  "limit": 50,
  "results": [
    {
      "hash": "003B993A25498AE6",
      "type": "AIBB",
      "path": "[assembly:/ai/behaviortrees/custom/ambientlookathitman.aibt].pc_entityblueprint",
      "markedDynamic": false,
      "packageSetId": 3911,
      "resourcePackages": [539, 554, 662]
    }
  ]
}
```

Keep hashes as strings to preserve leading zeros. An empty `path` means the path is unknown.
`markedDynamic` indicates whether the resource occurs in a dynamic RPKG.
`packageSetId` identifies a group of packages. Use the individual IDs in `resourcePackages` for lookups and comparisons.

### Pagination

Search and comparison results are ordered by type, then hash. `total` counts all matches before pagination.
`offset` skips a number of rows, starting at zero. `limit` defaults to 50 and accepts 0 through 250.
Use `limit=0` to request only the count. For pages of 50, use offsets 0, 50, 100 and so on until you reach `total`.

### Filters

All search parameters are optional. Repeat a filter marked **Yes** to match any of its values.
Different filters must match together. For example, this finds TEMP or TBLU resources with unknown paths in HITMAN 3 archives associated with Dartmoor.

```text
GET /api/search?game=h3&location=Dartmoor&type=TEMP&type=TBLU&known=no
```

| Parameter | Repeat | Meaning |
| --- | --- | --- |
| `q` | No | Exactly 16 hexadecimal digits match a hash. Other text matches a literal substring of `HASH.TYPE` or the path, ignoring ASCII case. Maximum 2,048 bytes. |
| `type` | Yes | [Resource type](../glacier2/fileformats.md), such as `TEMP`. Omit to include all types. |
| `known` | No | `yes` for known paths or `no` for missing paths. |
| `dynamic` | No | `yes` for resources in any dynamic RPKG or `no` for all others. |
| `game` | Yes | Game key from the catalog, such as `h2` or `h3`. |
| `version` | Yes | Version label without the leading `v`, such as `3.300.0`. |
| `release` | Yes | Game key, a space and the version label, such as `h1 1.1.2 (hotfix 2)`. |
| `store` | Yes | Storefront key, such as `steam`. |
| `location` | Yes | Archive location name, such as `Miami`. Shared archives may cover several locations. |
| `location_key` | Yes | The chunk's `locationKey` value. |
| `archive` | Yes | Archive filename, such as `chunk0.rpkg`. |
| `kind` | No | Use `base`, `patch`, `dlc`, `language` or `dynamic`. |
| `serverVersion` | Yes | Server version for a dynamic archive, such as `7.3.446`. |
| `build` | No | Zero-based index into `builds`. |
| `package` | No | Zero-based index into `packages`. |
| `exclusive` | No | `one` for resources recorded in one game or `multi` for multiple games across the full index. |
| `status` | No | `present` (default) or `DEL` for explicit patch deletions. Deletions have no original type, so the server ignores `type` for these records. |
| `et` | No | Matches a normalized Elusive Target codename in known paths. A match does not confirm ownership or availability. |

## Browse folders

`GET /tree`

Omit `folder` to browse the root. The tree accepts the same [filters](#filters) as search.
Keep those filters when opening a folder so its contents match the count shown in the parent.

```text
GET /api/tree?type=AIBB&limit=1
```

The same database snapshot returned this root folder.

```json
{
  "total": 1,
  "folderCount": 1,
  "fileCount": 0,
  "folders": [
    { "name": "assembly:", "folder": "assembly:/", "count": 1 }
  ],
  "results": [],
  "offset": 0,
  "limit": 1
}
```

Display each folder's `name` and pass its URL-encoded `folder` value to the next request.
For example, `assembly:/` becomes `assembly%3A%2F`. Keep the trailing slash.
Use the special value `unknown` to list resources with no known path.

```text
GET /api/tree?type=AIBB&limit=1&folder=assembly%3A%2F
GET /api/tree?folder=unknown&limit=1
```

- `folders` lists immediate subfolders. Each `count` includes matching resources at every depth below that subfolder.
- `results` lists resources directly in the current folder, using the same objects as search.
- `folderCount` and `fileCount` count immediate subfolders and direct resources before pagination.
- `total` counts matching resources in the current folder and all descendants.

The server applies `offset` and `limit` independently to both lists. With `limit=50`, a page can contain up to 50 folders and 50 resources.
Advance `offset` by the page size until it reaches the larger of `folderCount` and `fileCount`.
An empty `results` array can still accompany a page of folders, as in the example above.

## Look up one resource

`GET /resources/{type}/{hash}`

```text
GET /api/resources/AIBB/003B993A25498AE6
```

Returns a single resource object with the same fields as a search result.
A valid type and hash pair with no matching record returns HTTP 404.
Use search if you only have a hash.

## Catalog and package history

`GET /catalog` returns the metadata used by the site, including `dynamicCount`.
Fetch an individual section to reduce the response size.

| Endpoint | Contents |
| --- | --- |
| `/versions` | Executable groups as `[game, version]` pairs. |
| `/builds` | Build records with a `versionId`, package IDs and available distribution details. |
| `/releases` | Release records including version variants and dates where known. |
| `/linked` | Release labels grouped by build index. |
| `/packages` | Each entry is `[chunkId, presentCount, deletionCount]`. |
| `/chunks` | Archive names and location keys. |
| `/locations` | Location metadata grouped by game. |
| `/targets` | Elusive Target metadata. |
| `/stats` | Resource statistics by type. |

To find the archives for a resource, use each package ID as an index into the same catalog snapshot.
This example uses the parsed `catalog` and a search `result`.

```js
const archives = result.resourcePackages.map(id => {
  const [chunkId] = catalog.packages[id]
  return catalog.chunks[chunkId].name
})
```

To find the builds containing a package, look for its ID in each build's `resourcePackages`.
Use `catalog.versions[build.versionId]` to identify the game and executable version.
An archive name can occur in many builds, so use package IDs when comparing revisions.

### Dynamic RPKGs

The catalog appends dynamic builds and packages after regular ones. `dynamicBuildStart` and `dynamicPackageStart` give the first dynamic index in each array. Use the global indexes for API requests, including comparisons. A dynamic build's `dynamicBuildId` is local to the dynamic metadata.

Dynamic builds have `storefront: "dynamic"`, a `serverVersion` and global `resourcePackages` IDs. Check `linked` for associated client releases. A server version may have multiple client releases or no known match.

```text
GET /api/search?kind=dynamic&serverVersion=7.3.446&type=REPO
```

Use `kind=dynamic` to require a matching dynamic archive. Use `dynamic=yes` to find resources that occur in any dynamic archive, even when another filter selects a regular archive. A shared resource appears once with its full package list. `dynamicCount` counts resources marked dynamic across the index.

### Repository statistics

`GET /catalog` includes `repositoryStats` keyed by game. For example, one database snapshot returned the following value for `repositoryStats.h3`.

```json
{
  "uniqueIds": 17510,
  "revisions": 22081,
  "snapshots": 35
}
```

The counts include regular and dynamic archives. Each game counts distinct GUIDs, distinct entry revisions and distinct sets of revisions. Multiple archives with identical entries count as one snapshot in these statistics. The same GUID or revision can appear in several games.

`repositoryMediaIndexed` is true when the current image index contains at least one matching URL. It does not guarantee that every image is available.

## Compare packages

`GET /compare?a=539&b=554&mode=add`

Choose package IDs from the catalog. Treat `a` as the starting package and `b` as the destination.
All three parameters are required. The response uses the search format and supports the same filters and pagination.

| Mode | Returns |
| --- | --- |
| `add` | Resources present in B only. |
| `lost` | Resources present in A only. |
| `same` | Resources present in both packages. This does not compare file contents. |
| `del` | Explicit deletion records in B, regardless of membership in A. |

## Repository browser

### Choose a snapshot

`GET /repository/snapshots` returns an array of archive records. Filter by `game`, `source` (`regular` or `dynamic`), `archive` or `build`. The first three filters can be repeated.

```text
GET /api/repository/snapshots?game=h3&source=regular
```

One record from the array looks like this.

```json
{
  "id": 0,
  "build": 732,
  "package": 631,
  "archive": "chunk0.rpkg",
  "game": "h3",
  "source": "regular",
  "content": 0
}
```

Pass `id` as `snapshot`. The `build` and `package` values index the catalog. Multiple records can share the same extracted `content`. Fetch the catalog and snapshot list again after a database rebuild because numeric IDs can change.

### Find entries

```text
GET /api/repository/categories?snapshot=0
GET /api/repository/entries?snapshot=0&category=NPC&field=name&q=Bob
```

The categories endpoint maps category names to counts for the whole snapshot. The entries endpoint returns `total`, `offset`, `limit` and `results` ordered by GUID. It uses the same [pagination limits](#pagination) as resource search. Each summary includes `id` (GUID), `name`, `category`, `revision` and `images`. The `images` object maps REPO paths to HITMAPS URLs or `null` when no URL is indexed.

| Parameter | Meaning |
| --- | --- |
| `snapshot` | Required snapshot ID from `GET /repository/snapshots`. |
| `category` | Exact category name. Repeat to include multiple categories. |
| `q` | Literal search text, up to 512 bytes. ASCII case is ignored. |
| `field` | `name` searches GUIDs, names and categories. `json` also searches entry JSON. `gfxi` searches for an exact 16-digit hexadecimal GFXI hash using the [ORES mapping rules](#ores-image-mappings). The default `all` combines these searches. |
| `image` | `any` requires an image path. `none` requires no paths. `available` requires at least one indexed URL. `unavailable` requires paths but no indexed URLs. Omit to include all entries. |

### Inspect an entry

Replace `{guid}` with an entry's `id`. For example, these requests inspect the same entry in two snapshots.

```text
GET /api/repository/entries/001047b5-d151-44e2-9e94-1b22d3bd50ee?snapshot=0
GET /api/repository/entries/001047b5-d151-44e2-9e94-1b22d3bd50ee/compare?before=0&after=1
```

| GET endpoint | Response |
| --- | --- |
| `/repository/entries/{guid}?snapshot=0` | Summary plus `snapshot`, original `entry` JSON, ORES image `mappings` and resolved `resources`. Each mapping includes `image`, `hash`, `path` and `archive`, plus `oresHash` and `oresPath` when available. See [ORES image mappings](#ores-image-mappings). |
| `/repository/entries/{guid}/references?snapshot=0` | `incoming` and `outgoing` arrays of related entries with ID, name, category and revision. Filter with `q` and repeatable `category`. |
| `/repository/entries/{guid}/history` | Array of `snapshot` and `revision` pairs ordered by snapshot ID. Filter by `game`, `source` or `archive`. Use catalog dates for chronological order. |
| `/repository/entries/{guid}/compare?before=0&after=1` | `before` and `after` details plus a JSON Patch array in `changes`. A missing side is `null`. Both missing returns HTTP 404. |

#### ORES image mappings

In each object in `mappings`, `image` is the REPO image path. The `hash` and `path` fields describe the GFXI resource. The optional `oresHash` identifies the ORES resource that maps the image path to that GFXI hash. Both hashes are strings.

The optional `oresPath` field gives the resource path for `oresHash`. HashSearch omits `oresPath` if the source hash is unavailable or its path is unknown. A mapping can therefore include `oresHash` without `oresPath`.

For example, `GET /api/repository/entries/0363dbda-6bf3-4b4d-aa27-499d008dbecc?snapshot=272` returned this mapping in one database snapshot.

```json
{
  "image": "images/entrances/skunk_entrance_outbreak.jpg",
  "hash": "005DAFFEEC7600CB",
  "path": "[assembly:/_pro/online/default/cloudstorage/resources/images/entrances/skunk_entrance_outbreak.jpg].pc_gfx",
  "archive": "chunk0.rpkg",
  "oresHash": "00858D45F5F9E3CA",
  "oresPath": "[assembly:/_pro/online/default/offlineconfig/config.blobs].pc_blobs"
}
```

Use `GET /api/resources/ORES/00858D45F5F9E3CA` to look up the source resource. If HashSearch cannot verify a unique source hash, it omits `oresHash`. In that case, search for `type=ORES` using the snapshot's `build` and the mapping's `archive`.

For each REPO image path, the API checks RPKGs in the selected build in this order.

1. The selected snapshot's RPKG.
2. Earlier patches of the same base RPKG, from highest to lowest patch number.
3. The base RPKG, if a patch was selected.
4. RPKGs from other archive families in the same build, in alphabetical filename order.

The lookup stops at the first archive with a mapping for that image path. Entry details return each distinct GFXI `hash` and `path` pair from that archive once. The `archive` field identifies the RPKG that supplied the ORES mapping. Comparisons resolve each snapshot independently.

For example, selecting `chunk0patch3.rpkg` checks that archive first, then `chunk0patch2.rpkg`, `chunk0patch1.rpkg` and `chunk0.rpkg` before trying other archive families. The API skips newer patches such as `chunk0patch4.rpkg`. Selecting `chunk0.rpkg` directly skips all of its patches.

GFXI searches and [filtered repository exports](#repository-entries) resolve the source archive before matching the requested hash. If patch 2 supplies a mapping, a hash found only in patch 1 will not match that image with `field=gfxi`.

## Export JSON and CSV

Both export endpoints stream all matching rows in one HTTP response and ignore `limit` and `offset`. Set `format=json` for a JSON array or `format=csv` for CSV. CSV is the default. An empty result produces `[]` or just the CSV header.

### Resources and comparisons

`GET /export` accepts [search filters](#filters). Include `a`, `b` and `mode` to export a [package comparison](#compare-packages).

| Export | Parameters | Contents |
| --- | --- | --- |
| JSON · Full resources | `format=json&view=full` | The same objects as in the `results` array from `search` or `compare`, including `markedDynamic`, `packageSetId` and `resourcePackages`. |
| JSON · Summary | `format=json` | Each object contains `hash`, `type`, `path` and `resourcePackageCount`. This is the default JSON view, equivalent to `view=summary`. |
| CSV · Summary | `format=csv` | Columns `hash,type,path,packageSetId`. CSV is the default when `format` is omitted. |

Use `view=full` only with `format=json`. A full export with CSV or without an explicit format returns HTTP 400.

#### Resource search

These requests export the same resource in both JSON views.

```sh
curl -f 'https://hitmandb.glaciermodding.org/api/export?format=json&view=full&q=003B993A25498AE6' -o resources-full.json
curl -f 'https://hitmandb.glaciermodding.org/api/export?format=json&q=003B993A25498AE6' -o resources.json
```

The full export includes the complete list of package IDs.

```json
[
  {
    "hash": "003B993A25498AE6",
    "type": "AIBB",
    "path": "[assembly:/ai/behaviortrees/custom/ambientlookathitman.aibt].pc_entityblueprint",
    "markedDynamic": false,
    "packageSetId": 3911,
    "resourcePackages": [539, 554, 662]
  }
]
```

The summary counts all packages containing the resource, even when a filter selects a single package.

```json
[
  {
    "hash": "003B993A25498AE6",
    "type": "AIBB",
    "path": "[assembly:/ai/behaviortrees/custom/ambientlookathitman.aibt].pc_entityblueprint",
    "resourcePackageCount": 3
  }
]
```

#### Package comparison

These requests export resources present in package 554 and absent from package 539. Both JSON views and CSV support all four [comparison modes](#compare-packages).

```sh
curl -f 'https://hitmandb.glaciermodding.org/api/export?format=json&view=full&a=539&b=554&mode=add' -o added-full.json
curl -f 'https://hitmandb.glaciermodding.org/api/export?format=csv&a=539&b=554&mode=add' -o added.csv
```

The comparison determines which resources appear in the export. The full `resourcePackages` list can include other packages, such as 662 in this example.

```json
[
  {
    "hash": "0049FF7C86D55948",
    "type": "GFXV",
    "path": "[assembly:/_pro/video/s2_elusivetargets/skittlebomb/skittlebomb.lvid].pc_gfxv",
    "markedDynamic": false,
    "packageSetId": 22452,
    "resourcePackages": [554, 662]
  }
]
```

### Repository entries

`GET /repository/export` requires `snapshot` and accepts the same [entry filters](#find-entries). Choose the export format and view with the following parameters.

| Export | Parameters | Contents |
| --- | --- | --- |
| JSON · Full entries | `format=json&view=full` | Original REPO objects with `ID_` and all nested properties. Each object matches the `entry` field returned by [entry details](#inspect-an-entry). |
| JSON · Summary | `format=json` | Entry summaries with GUID, name, category, revision and image URLs. This is the default JSON view, equivalent to `view=summary`. |
| CSV · Summary | `format=csv` | Columns `GUID,Name,Category`. CSV is the default when `format` is omitted. |

Use `view=full` only with `format=json`. Specifying `view=full` with CSV or omitting `format` when requesting full entries returns HTTP 400.

The following requests export the same entry in both JSON views and a separate CSV of all NPCs in the snapshot.

```sh
curl -f 'https://hitmandb.glaciermodding.org/api/repository/export?snapshot=0&format=json&view=full&q=001047b5-d151-44e2-9e94-1b22d3bd50ee&field=name' -o entries-full.json
curl -f 'https://hitmandb.glaciermodding.org/api/repository/export?snapshot=0&format=json&q=001047b5-d151-44e2-9e94-1b22d3bd50ee&field=name' -o entries.json
curl -f 'https://hitmandb.glaciermodding.org/api/repository/export?snapshot=0&format=csv&category=NPC' -o npcs.csv
```

The full export preserves the original property names and values.

```json
[
  {
    "Name": "map_areadiscovered_snowcrane_robotsurgerycontrol",
    "PersistentBoolId": "AD_SNOWCRANE_ROBOTIC_SURGERY_CONTROL",
    "ID_": "001047b5-d151-44e2-9e94-1b22d3bd50ee"
  }
]
```

The summary export returns the same entry with HitmanDB metadata.

```json
[
  {
    "id": "001047b5-d151-44e2-9e94-1b22d3bd50ee",
    "name": "map_areadiscovered_snowcrane_robotsurgerycontrol",
    "category": "Map Area",
    "revision": 4,
    "images": {}
  }
]
```

## Health and image refresh

`GET /health` is served at the HashSearch server root, outside `/api`. A reverse proxy may expose only the API routes. This example uses the default local port.

```sh
curl -f 'http://127.0.0.1:8000/health'
```

Before the first successful refresh, the server can already have bundled image URLs.

```json
{
  "status": "ok",
  "schema": 4,
  "entries": 1776889,
  "mediaPaths": 6491,
  "mediaDirectories": 0,
  "mediaLastRefresh": 0
}
```

- `schema` is the database schema version. Schema 4 adds source ORES hashes to image mappings. Server operators upgrading from schema 3 must rebuild the database. `entries` counts indexed resource records.
- `mediaPaths` counts REPO image paths with indexed URLs, including bundled matches.
- `mediaDirectories` counts nonempty directory listings fetched in the last successful refresh cycle.
- `mediaLastRefresh` is that cycle's Unix timestamp in seconds, or `0` before the first successful refresh since startup.

By default HashSearch refreshes HITMAPS listings in the background at startup and every six hours. A failed directory lookup preserves its previous listing. Each Repository export uses one image index for the entire download.

## Errors

An empty search returns HTTP 200 with `total: 0` and `results: []`.
Invalid parameters such as `limit=251` return HTTP 400 with a JSON error.

```json
{ "error": "Invalid limit" }
```

Resource queries reject more than 300 parameters. An invalid snapshot ID or export format returns HTTP 400. An entry missing from the requested snapshot returns HTTP 404. A database request failure returns HTTP 500.
Check the HTTP status before parsing a response, especially when expecting CSV.

## Migrating from POST /search

Replace the JSON request body with query parameters on `GET /api/search`.
You no longer need to set `Content-Length`.

| Previous field | New parameter |
| --- | --- |
| `search_term` | `q` |
| `resource_type` | `type`. Omit for the former `any` option. |
| `number_of_results` | `limit`. The maximum is now 250. |
| `page_number` | `offset`. Multiply the zero-based page number by the page size to get the first row. |

Replace `result.string` with `result.path`. Read matching resources from `results` and the full match count from `total`.
