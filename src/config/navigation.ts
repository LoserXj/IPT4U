export const moduleNavigationItems = [
  {
    to: "/",
    label: "建筑能源",
    description: "当前优先模块，先展示建筑光伏潜力。",
  },
  {
    to: "/roads",
    label: "道路",
    description: "保留一级入口，等待后续需求定义。",
  },
  {
    to: "/infrastructure",
    label: "基础设施",
    description: "保留一级入口，等待后续需求定义。",
  },
  {
    to: "/model-showcase",
    label: "模型后端能力",
    description: "展示模型与后端能力的统一入口。",
  },
  {
    to: "/datasets",
    label: "数据集",
    description: "平台数据资源与数据说明入口。",
  },
] as const;
