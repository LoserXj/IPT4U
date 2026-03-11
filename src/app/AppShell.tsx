import { NavLink, Outlet } from "react-router-dom";
import clsx from "clsx";
import { moduleNavigationItems } from "@/config/navigation";

export function AppShell() {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="brand-block">
          <p className="brand-kicker">IPT4U</p>
          <h1>能源可视化展示平台</h1>
          <p className="brand-description">
            面向建筑、道路、基础设施与模型能力展示的统一可视化平台骨架。
          </p>
        </div>

        <nav className="nav-list" aria-label="平台模块导航">
          {moduleNavigationItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                clsx("nav-item", isActive && "nav-item-active")
              }
              to={item.to}
              end={item.to === "/"}
            >
              <span className="nav-title">{item.label}</span>
              <span className="nav-description">{item.description}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
