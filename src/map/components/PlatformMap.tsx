import { useState } from "react";
import DeckGL from "@deck.gl/react";
import type { Layer, MapViewState, PickingInfo, ViewStateChangeParameters } from "@deck.gl/core";
import { Map } from "react-map-gl/maplibre";
import { defaultViewState } from "@/map/constants/defaultViewState";
import type { BuildingSolarFeature } from "@/types/building-energy";

type PlatformMapProps = {
  layers: Layer[];
  hoveredBuilding: BuildingSolarFeature | null;
  onViewStateChange?: (params: ViewStateChangeParameters) => void;
};

const mapStyle = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";

export function PlatformMap({
  layers,
  hoveredBuilding,
  onViewStateChange,
}: PlatformMapProps) {
  const [viewState, setViewState] = useState<MapViewState>(defaultViewState);

  return (
    <div className="map-panel">
      <DeckGL
        controller
        layers={layers}
        initialViewState={defaultViewState}
        viewState={viewState}
        onViewStateChange={(params) => {
          setViewState(params.viewState as MapViewState);
          onViewStateChange?.(params);
        }}
        getTooltip={(info: PickingInfo<BuildingSolarFeature>) => {
          if (!info.object) {
            return null;
          }

          return {
            html: `
              <div class="map-tooltip">
                <div class="map-tooltip-title">${info.object.buildingName ?? "未命名建筑"}</div>
                <div>光伏潜力：${
                  info.object.solarPotential !== null
                    ? `${info.object.solarPotential.toLocaleString("zh-CN")} kWh`
                    : "暂无数据"
                }</div>
              </div>
            `,
          };
        }}
      >
        <Map reuseMaps mapStyle={mapStyle} />
      </DeckGL>

      {hoveredBuilding ? (
        <div className="map-floating-indicator">
          当前高亮：{hoveredBuilding.buildingName ?? hoveredBuilding.id}
        </div>
      ) : null}
    </div>
  );
}
