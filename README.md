# TranquilFishing
A Vite + React initialized repository for the TranquilFishing prototype, with GitHub Pages automation and migration-ready architecture boundaries.<br/>**这是一个基于 Vite + React 初始化的 TranquilFishing 原型仓库，已具备 GitHub Pages 自动部署与可迁移架构边界。**
## Project Status
The original single-file game is preserved at `public/game.html` and embedded in the app shell, while data/logic/view folders are prepared for progressive refactor.<br/>**原始单文件游戏已保留在 `public/game.html` 并嵌入到应用壳中，同时已建立 data/logic/view 目录用于渐进式重构。**
Current state is migration foundation instead of full logic extraction, so gameplay behavior remains stable while the structure is ready for future Unity-oriented separation.<br/>**当前状态为迁移基础搭建而非完整逻辑拆分，因此在保持玩法稳定的同时，为未来面向 Unity 的分层迁移做好了准备。**
## Tech Stack
- Vite 5 + React 18.<br/>**Vite 5 + React 18。**
- GitHub Actions with `actions/deploy-pages@v4`.<br/>**使用 `actions/deploy-pages@v4` 的 GitHub Actions 工作流。**
## Scripts
- Install dependencies: `npm install`.<br/>**安装依赖：`npm install`。**
- Local development: `npm run dev`.<br/>**本地开发：`npm run dev`。**
- Production build: `npm run build`.<br/>**生产构建：`npm run build`。**
- Local preview of build: `npm run preview`.<br/>**本地预览构建产物：`npm run preview`。**
## Deployment
GitHub Pages workflow is defined in `.github/workflows/deploy.yml` and is triggered by pushes to `main`.<br/>**GitHub Pages 工作流位于 `.github/workflows/deploy.yml`，在推送到 `main` 时自动触发。**
For repository settings, set Pages Source to `GitHub Actions` under Settings -> Pages.<br/>**请在仓库 Settings -> Pages 中将 Pages Source 设为 `GitHub Actions`。**
Expected site URL: `https://onovich.github.io/TranquilFishing/`.<br/>**预期站点地址：`https://onovich.github.io/TranquilFishing/`。**
## Directory Layout
- `origin/`: original source and design notes.<br/>**`origin/`：原始源码与设计文档。**
- `public/game.html`: preserved single-file playable prototype entry.<br/>**`public/game.html`：保留的单文件可玩原型入口。**
- `src/data/`, `src/logic/engine/`, `src/logic/hooks/`, `src/view/screens/`, `src/view/components/`: migration-oriented boundaries.<br/>**`src/data/`、`src/logic/engine/`、`src/logic/hooks/`、`src/view/screens/`、`src/view/components/`：面向迁移的分层边界。**
