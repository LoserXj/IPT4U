# IPT4U 能源可视化展示平台

这是一个按工程化方式设计的能源可视化展示平台仓库。当前阶段先完成平台级架构设计，并优先推进“建筑能源板块”的首页开发。

## 当前已明确的业务范围

平台当前包含以下板块：

- 建筑能源板块
- 道路板块
- 基础设施板块
- 模型后端功能展示板块
- 数据集板块

当前优先级最高的是建筑能源板块，第一期首页用于展示建筑光伏潜力。

## 当前已明确的数据条件

- 数据格式：`GeoJSON`
- `geometry`：建筑足迹，类型为 `Polygon`
- `eff`：建筑光伏潜力，单位为 `kWh`

## 第一阶段页面目标

建筑能源首页需要先实现以下能力：

- 在地图上渲染建筑面数据
- 按建筑光伏潜力进行可视化表达
- 鼠标悬停时展示建筑光伏潜力等属性信息
- 形成后续多板块扩展的统一前端骨架

## 文档入口

- 平台总体架构文档：[docs/architecture.md](/Users/sustech_xujian/Desktop/IPT4U/docs/architecture.md)
- 建筑能源首页开发设计文档：[docs/building-energy-homepage-design.md](/Users/sustech_xujian/Desktop/IPT4U/docs/building-energy-homepage-design.md)

## 仓库原则

- 先设计平台骨架，再逐步补充各板块需求
- 先确定共享层和扩展层，再进入页面开发
- 先完成建筑能源首页，再逐步推进其他板块
- 所有新增文档与实现优先使用中文
