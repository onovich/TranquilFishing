《静谧垂钓》项目交接文档

1. 项目英文名

Project Name: TranquilFishing Simulator (简写: TranquilFishing)

2. 需求设计文档

2.1 核心玩法循环

游戏采用类似《星露谷物语》(Stardew Valley) 的钓鱼机制，核心循环分为四个阶段：

抛竿 (Casting)：玩家点击屏幕水面区域进行抛竿。

等待 (Waiting)：浮漂在水面随波浪浮动，程序设置随机定时器（2~7秒）。

咬钩 (Bite)：浮漂猛烈下沉，屏幕出现高亮提示，玩家需在规定时间（当前为2秒）内点击屏幕响应。

溜鱼 (Reeling/QTE)：进入拉力控制小游戏。玩家通过长按/松开屏幕控制力度条（白色指示器），需将其尽可能保持在鱼的活动区域（绿色区间）内。进度条涨满则捕获成功，清零则鱼逃跑。

2.2 系统设计

图鉴/背包系统：记录玩家每次成功捕获的物品，包含名称、重量、稀有度、价值、描述及对应的 Emoji 图标。

经济系统：捕获成功后获得对应价值的“金币”。

鱼类数据库 (Fish Database)：内置 8 种物品，分为垃圾、普通、稀有、史诗、传说五个稀有度等级。难度值（Difficulty）从 0.1 到 5.0 不等，直接影响 QTE 阶段鱼的移动速度、变向频率及容错区间大小。

3. 开发文档

3.1 技术栈

前端结构：单文件 HTML (Single-file HTML)

渲染层：HTML5 <canvas> API（原生 2D 绘图接口）

UI层：Tailwind CSS (通过 CDN 引入，负责响应式布局、玻璃拟物态 UI 和动画)

逻辑层：Vanilla JavaScript (原生 JS，无框架)

3.2 核心架构

状态机 (State Machine)：游戏由全局状态 GAME_STATE 驱动，包含 IDLE, CASTING, WAITING, BITE, REELING, SHOW_RESULT 6 个状态。

游戏主循环：依赖 requestAnimationFrame 驱动的 gameLoop(currentTime)，负责清屏、背景绘制、逻辑更新（抛竿插值、浮漂动画、物理引擎计算）。

物理手感系统 (QTE Phase)：

玩家控制：基于加速度 (playerAcceleration)、减速度 (playerDeceleration) 和摩擦力 (playerFriction) 模拟真实的拖拽手感。

AI游动：基于难度值生成的平滑随机游走（类似简化的柏林噪声），带边界反弹。

输入系统适配：使用统一的 Pointer Events (pointerdown, pointerup, pointercancel) 替代传统的 Mouse/Touch 事件，并在 CSS 中设置 touch-action: none 完美兼容移动端长按操作。

4. 美术约束

目前项目采用零外部资产的轻量化策略，所有的视觉元素均通过代码生成，后续若要替换/升级美术，请遵循以下约束：

画布渲染 (Canvas)：

背景（天空、山脉、水面）使用 Canvas 的 createLinearGradient 实现渐变。水面反光使用随机生成的半透明白色矩形。

钓竿和浮漂由基础图形（线条、贝塞尔曲线、圆弧）拼接而成。钓竿的弯曲通过 quadraticCurveTo 动态计算曲率。

约束：若需替换为 Sprite 贴图，请确保使用预加载机制（Preload），并在 window.onload 之后再启动游戏循环，且需处理图片跨域问题。

UI 设计 (DOM 层)：

使用 Tailwind CSS 的玻璃拟物态风格 (bg-black/40, backdrop-blur-md)。

游戏内的鱼类图像目前采用Emoji 字符（如 🐟, 🐠, 👢），这保证了单文件运行且加载极快。

约束：UI 层与 Canvas 层是通过 CSS absolute 叠加的。游戏操作区域的 UI 必须设置 pointer-events: none，需要交互的按钮（如背包）需单独设置 pointer-events: auto，以免阻挡底层的抛竿/溜鱼判定。

5. TODO (待办事项)

[ ] 数据持久化：目前刷新页面会丢失金币和捕获记录。需引入 localStorage 保存 money, totalCatches, 和 inventory。

[ ] 音频系统：添加背景环境音效（流水、鸟鸣）和交互音效（抛竿入水“噗通”声、咬钩警告音、收线齿轮声）。

[ ] 商店系统：允许玩家花费金币购买/升级钓竿（改变物理参数，如增加 playerFriction 或扩大 fishZoneSize）。

[ ] 水面特效优化：增加随机的鱼跃出水面动画或更复杂的水波纹 Shader 效果。

[ ] 美术资产替换：将现有的 Emoji 和 Canvas 原生绘图替换为精美的 2D 像素风或手绘风 Sprite 图片集。

6. 项目启动方式

本项目为极简的前端单文件架构，无任何后端依赖，无打包构建流程。

本地预览：直接双击 fishing_game.html 文件，使用任何现代浏览器（Chrome, Edge, Safari, Firefox）打开即可体验。

移动端调试：可使用 VS Code 的 Live Server 插件启动，保证手机和电脑在同一局域网下，通过手机浏览器访问内网 IP 即可进行触摸和长按的真机测试。

部署上线：将 fishing_game.html 托管至任何静态网页服务器（如 GitHub Pages, Vercel, Netlify, 或 Nginx）即可对外发布。