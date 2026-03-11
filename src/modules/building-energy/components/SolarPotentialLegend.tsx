import { solarPotentialLegend } from "@/config/buildingEnergy/solar-legend";

export function SolarPotentialLegend() {
  return (
    <section className="legend-card" aria-label="光伏潜力图例">
      <div className="legend-header">
        <span className="legend-title">光伏潜力</span>
        <span className="legend-unit">单位：kWh</span>
      </div>

      <ul className="legend-list">
        {solarPotentialLegend.map((item) => (
          <li className="legend-item" key={item.label}>
            <span
              className="legend-swatch"
              style={{
                backgroundColor: `rgb(${item.color.join(",")})`,
              }}
            />
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
