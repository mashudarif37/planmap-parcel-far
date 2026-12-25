# planmap-parcel-far

Add floor-area ratio to parcels. Requires Node.js 18+.

## Install from GitHub

Replace `OWNER` with the GitHub account hosting this repository.

```sh
npm install --global github:OWNER/planmap-parcel-far
```

## Use with QGIS

Export your layer as GeoJSON, then run

```sh
planmap-parcel-far building_m2 site_m2 < layer.geojson > result.geojson
```

Both fields must use the same area unit. Invalid inputs produce null. Replaces the far field.

Open the resulting GeoJSON in QGIS.
