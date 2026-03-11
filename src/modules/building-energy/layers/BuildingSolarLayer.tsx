import { GeoJsonLayer } from "@deck.gl/layers";
import type { Layer } from "@deck.gl/core";
import type { PickingInfo } from "@deck.gl/core";
import type { Feature, MultiPolygon, Polygon } from "geojson";
import type { BuildingSolarFeature, BuildingSolarGeoJsonCollection } from "@/types/building-energy";
import { getSolarPotentialColor } from "@/modules/building-energy/utils/solarColorScale";

type BuildingSolarLayerOptions = {
  data: BuildingSolarGeoJsonCollection;
  hoveredBuildingId: string | null;
  onHover: (info: PickingInfo<BuildingSolarFeature>) => void;
};

export function createBuildingSolarLayer({
  data,
  hoveredBuildingId,
  onHover,
}: BuildingSolarLayerOptions): Layer {
  return new GeoJsonLayer({
    id: "building-solar-layer",
    data,
    pickable: true,
    stroked: true,
    filled: true,
    extruded: true,
    wireframe: false,
    getElevation: (feature) => {
      const currentFeature = feature as Feature<
        Polygon | MultiPolygon,
        BuildingSolarFeature
      >;

      if (currentFeature.properties?.solarPotential === null) {
        return 12;
      }

      return Math.max(18, (currentFeature.properties?.solarPotential ?? 0) / 22);
    },
    getFillColor: (feature) => {
      const currentFeature = feature as Feature<
        Polygon | MultiPolygon,
        BuildingSolarFeature
      >;
      return getSolarPotentialColor(currentFeature.properties?.solarPotential ?? null);
    },
    getLineColor: (feature) => {
      const currentFeature = feature as Feature<
        Polygon | MultiPolygon,
        BuildingSolarFeature
      >;
      return currentFeature.properties?.id === hoveredBuildingId
        ? [255, 245, 225]
        : [250, 250, 250];
    },
    getLineWidth: (feature) => {
      const currentFeature = feature as Feature<
        Polygon | MultiPolygon,
        BuildingSolarFeature
      >;
      return currentFeature.properties?.id === hoveredBuildingId ? 3 : 1;
    },
    lineWidthUnits: "pixels",
    opacity: 0.92,
    autoHighlight: true,
    highlightColor: [255, 255, 255, 32],
    onHover: (info) => {
      const hoveredFeature = info.object as
        | Feature<Polygon | MultiPolygon, BuildingSolarFeature>
        | undefined;

      onHover({
        ...info,
        object: hoveredFeature?.properties
          ? {
              id: hoveredFeature.properties.id,
              buildingName: hoveredFeature.properties.buildingName,
              solarPotential: hoveredFeature.properties.solarPotential,
              geometry: hoveredFeature.geometry,
              rawProperties: hoveredFeature.properties.rawProperties,
            }
          : undefined,
      });
    },
  });
}
