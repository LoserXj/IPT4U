import { useMemo, useState } from "react";
import type { PickingInfo } from "@deck.gl/core";
import buildingSolarSource from "@/modules/building-energy/data/sample-buildings.json";
import {
  adaptBuildingSolarCollection,
  toBuildingSolarGeoJsonCollection,
} from "@/adapters/buildingEnergy/buildingSolarAdapter";
import { BuildingSolarTooltipCard } from "@/modules/building-energy/components/BuildingSolarTooltipCard";
import { SolarPotentialLegend } from "@/modules/building-energy/components/SolarPotentialLegend";
import { createBuildingSolarLayer } from "@/modules/building-energy/layers/BuildingSolarLayer";
import { PlatformMap } from "@/map/components/PlatformMap";
import type { BuildingSolarFeature, BuildingSourceCollection } from "@/types/building-energy";

export function BuildingEnergyHomePage() {
  const buildings = useMemo(
    () => adaptBuildingSolarCollection(buildingSolarSource as BuildingSourceCollection),
    [],
  );
  const geoJsonBuildings = useMemo(
    () => toBuildingSolarGeoJsonCollection(buildingSolarSource as BuildingSourceCollection),
    [],
  );
  const [hoveredBuilding, setHoveredBuilding] = useState<BuildingSolarFeature | null>(null);

  const layers = useMemo(
    () => [
      createBuildingSolarLayer({
        data: geoJsonBuildings,
        hoveredBuildingId: hoveredBuilding?.id ?? null,
        onHover: (info: PickingInfo<BuildingSolarFeature>) => {
          setHoveredBuilding(info.object ?? null);
        },
      }),
    ],
    [geoJsonBuildings, hoveredBuilding?.id],
  );

  return (
    <section className="dashboard-page">
      <header className="page-hero">
        <div>
          <p className="section-kicker">建筑能源板块</p>
          <h2>建筑光伏潜力总览</h2>
          <p className="page-description">
            当前首页以建筑足迹 GeoJSON 为输入，基于 <code>eff</code> 字段展示建筑光伏潜力，
            并以统一地图骨架承接后续筛选、详情、指标切换和跨板块扩展。
          </p>
        </div>

        <div className="stat-strip">
          <article className="stat-card">
            <span>建筑数量</span>
            <strong>{buildings.length}</strong>
          </article>
          <article className="stat-card">
            <span>最高潜力</span>
            <strong>
              {Math.max(...buildings.map((item) => item.solarPotential ?? 0)).toLocaleString("zh-CN")} kWh
            </strong>
          </article>
        </div>
      </header>

      <div className="dashboard-grid">
        <div className="dashboard-map-column">
          <PlatformMap layers={layers} hoveredBuilding={hoveredBuilding} />
        </div>

        <div className="dashboard-side-column">
          <SolarPotentialLegend />
          <BuildingSolarTooltipCard building={hoveredBuilding} />

          <section className="info-card">
            <div className="info-card-header">
              <span className="info-card-kicker">后续扩展</span>
              <h3>当前页面预留</h3>
            </div>
            <ul className="bullet-list">
              <li>建筑点击详情面板</li>
              <li>指标切换与图层开关</li>
              <li>区域筛选与统计联动</li>
              <li>后端接口接入与真实数据替换</li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
