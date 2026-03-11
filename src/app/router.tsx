import { createHashRouter } from "react-router-dom";
import { AppShell } from "@/app/AppShell";
import { BuildingEnergyHomePage } from "@/pages/building-energy/BuildingEnergyHomePage";
import { PlaceholderPage } from "@/pages/shared/PlaceholderPage";

export const router = createHashRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <BuildingEnergyHomePage />,
      },
      {
        path: "roads",
        element: <PlaceholderPage title="道路板块" description="需求文档待补充，当前保留为一级入口。" />,
      },
      {
        path: "infrastructure",
        element: <PlaceholderPage title="基础设施板块" description="需求文档待补充，当前保留为一级入口。" />,
      },
      {
        path: "model-showcase",
        element: <PlaceholderPage title="模型后端功能展示板块" description="当前保留模型能力展示入口，后续补详细设计。" />,
      },
      {
        path: "datasets",
        element: <PlaceholderPage title="数据集板块" description="当前保留数据集入口，后续补充数据说明与展示设计。" />,
      },
    ],
  },
]);
