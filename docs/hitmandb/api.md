---
sidebar_position: 2
title: API
description: Search HITMAN resources by hash or path, inspect package history, compare archives and export CSV with the HitmanDB API.
---

# API

Use the HitmanDB API to find a resource, look up the archives that contain it, or compare two packages.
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

Example response from one database snapshot:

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
`markedDynamic` indicates whether the source explicitly marks the resource as dynamic.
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
| `dynamic` | No | `yes` for explicitly marked resources or `no` for unmarked resources. |
| `game` | Yes | Game key from the catalog, such as `h2` or `h3`. |
| `version` | Yes | Version label without the leading `v`, such as `3.300.0`. |
| `release` | Yes | Game key, a space and the version label, such as `h1 1.1.2 (hotfix 2)`. |
| `store` | Yes | Storefront key, such as `steam`. |
| `location` | Yes | Archive location name, such as `Miami`. Shared archives may cover several locations. |
| `location_key` | Yes | The chunk's `locationKey` value. |
| `archive` | Yes | Archive filename, such as `chunk0.rpkg`. |
| `kind` | No | Archive category inferred from the filename. Use `base`, `patch`, `dlc` or `language`. |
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

Example root response from the same snapshot as the search example:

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
For example, given the parsed `catalog` and a search `result`:

```js
const archives = result.resourcePackages.map(id => {
  const [chunkId] = catalog.packages[id]
  return catalog.chunks[chunkId].name
})
```

To find the builds containing a package, look for its ID in each build's `resourcePackages`.
Use `catalog.versions[build.versionId]` to identify the game and executable version.
An archive name can occur in many builds, so use package IDs when comparing revisions.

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

## Export CSV

`GET /export` streams every match as `hitmandb.csv` with columns `hash,type,path,packageSetId`.
It accepts search filters and ignores pagination. Include `a`, `b` and `mode` to export a comparison.

```sh
curl 'https://hitmandb.glaciermodding.org/api/export?a=539&b=554&mode=add' -o added.csv
```

## Errors

An empty search returns HTTP 200 with `total: 0` and `results: []`.
Invalid parameters such as `limit=251` return HTTP 400 with a JSON error:

```json
{ "error": "Invalid limit" }
```

The server rejects queries with more than 300 parameters. A database request failure returns HTTP 500.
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
