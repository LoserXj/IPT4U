import type {
  BuildingSolarFeature,
  BuildingSolarGeoJsonCollection,
  BuildingSourceCollection,
} from "@/types/building-energy";

function toNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

export function adaptBuildingSolarCollection(
  source: BuildingSourceCollection,
): BuildingSolarFeature[] {
  return source.features.map((feature, index) => {
    const buildingName =
      typeof feature.properties?.name === "string" && feature.properties.name.trim().length > 0
        ? feature.properties.name
        : null;

    return {
      id: String(feature.id ?? buildingName ?? `building-${index + 1}`),
      geometry: feature.geometry,
      solarPotential: toNumber(feature.properties?.eff),
      buildingName,
      rawProperties: feature.properties ?? {},
    };
  });
}

export function toBuildingSolarGeoJsonCollection(
  source: BuildingSourceCollection,
): BuildingSolarGeoJsonCollection {
  return {
    type: "FeatureCollection",
    features: adaptBuildingSolarCollection(source).map((feature) => ({
      type: "Feature",
      geometry: feature.geometry,
      properties: {
        id: feature.id,
        solarPotential: feature.solarPotential,
        buildingName: feature.buildingName,
        rawProperties: feature.rawProperties,
      },
    })),
  };
}
