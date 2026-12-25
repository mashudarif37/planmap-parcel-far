module.exports = function transform(layer, floors, site) {
  if (layer?.type !== 'FeatureCollection' || !Array.isArray(layer.features)) {
    throw new Error('Expected a GeoJSON FeatureCollection')
  }
  return mapFeatures(layer, feature => {
    const props = feature.properties ?? {}
    const floorArea = props[floors]
    const siteArea = props[site]
    const valid = Number.isFinite(floorArea) && floorArea >= 0 && Number.isFinite(siteArea) && siteArea > 0
    return { ...feature, properties: { ...props, far: valid ? floorArea / siteArea : null } }
  })
}

function mapFeatures(layer, transform) {
  return { ...layer, features: layer.features.map(transform) }
}
