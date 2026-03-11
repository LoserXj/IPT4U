import type { Feature, FeatureCollection, MultiPolygon, Polygon } from "geojson";

export type BuildingSourceProperties = {
  eff?: number | string | null;
  name?: string | null;
  [key: string]: unknown;
};

export type BuildingSourceFeature = Feature<Polygon | MultiPolygon, BuildingSourceProperties>;
export type BuildingSourceCollection = FeatureCollection<
  Polygon | MultiPolygon,
  BuildingSourceProperties
>;

export type BuildingSolarFeature = {
  id: string;
  geometry: Polygon | MultiPolygon;
  solarPotential: number | null;
  buildingName: string | null;
  rawProperties: Record<string, unknown>;
};

export type BuildingSolarGeoJsonFeature = Feature<
  Polygon | MultiPolygon,
  {
    id: string;
    solarPotential: number | null;
    buildingName: string | null;
    rawProperties: Record<string, unknown>;
  }
>;

export type BuildingSolarGeoJsonCollection = FeatureCollection<
  Polygon | MultiPolygon,
  {
    id: string;
    solarPotential: number | null;
    buildingName: string | null;
    rawProperties: Record<string, unknown>;
  }
>;
