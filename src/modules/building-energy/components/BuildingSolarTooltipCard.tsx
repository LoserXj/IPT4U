import type { BuildingSolarFeature } from "@/types/building-energy";

type BuildingSolarTooltipCardProps = {
  building: BuildingSolarFeature | null;
};

export function BuildingSolarTooltipCard({
  building,
}: BuildingSolarTooltipCardProps) {
  return (
    <section className="info-card" aria-live="polite">
      <div className="info-card-header">
        <span className="info-card-kicker">悬停信息</span>
        <h3>{building?.buildingName ?? "未选中建筑"}</h3>
      </div>

      <dl className="info-grid">
        <div>
          <dt>光伏潜力</dt>
          <dd>
            {building?.solarPotential !== null && building?.solarPotential !== undefined
              ? `${building.solarPotential.toLocaleString("zh-CN")} kWh`
              : "暂无数据"}
          </dd>
        </div>
        <div>
          <dt>标识</dt>
          <dd>{building?.id ?? "-"}</dd>
        </div>
      </dl>
    </section>
  );
}
