import type { Feature, FeatureCollection, Geometry } from 'geojson'

export interface PoiProperties {
  id: string
  name: string
  anschrift: string
  type?: string
  category?: string
}

export type PoiFeature = Feature<Geometry, PoiProperties>
export type PoiCollection = FeatureCollection<Geometry, PoiProperties>
