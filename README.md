# planmap-parcel-far

Add floor-area ratio to parcels. Requires Node.js 18+.

## How it works

```text
Total floor area  ÷  site area  →  far on each parcel
```

![A parcel with 750 m² of floor area on a 500 m² site has a floor-area ratio of 1.5.](docs/example.png)

## Install from GitHub

```sh
npm install --global github:mashudarif37/planmap-parcel-far
```

## Use with QGIS

Export your layer as GeoJSON, then run

```sh
planmap-parcel-far building_m2 site_m2 < layer.geojson > result.geojson
```

Both fields must use the same area unit. Invalid inputs produce null. Replaces the far field.

Open the resulting GeoJSON in QGIS.
