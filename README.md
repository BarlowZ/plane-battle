# ✈ 飞机大战

基于 **Three.js** 的 3D 飞机射击游戏，同时支持 **H5 浏览器**和 **Electron 桌面端**。

![技术栈](https://img.shields.io/badge/Three.js-0.160-blue) ![Electron](https://img.shields.io/badge/Electron-28-47848F) ![平台](https://img.shields.io/badge/平台-H5%20%7C%20Desktop-green)

## 游戏截图

> 星空背景 · 3D 战机 · 爆炸粒子 · 霓虹 HUD

## 功能特性

- 🎮 **双端支持**：同一份 `index.html`，浏览器直接访问 / Electron 打包为桌面应用
- ✈ **3D 渲染**：Three.js WebGL，支持加载 GLB 模型，无模型时自动使用程序化几何体
- 🕹 **多端控制**：
  - PC：WASD / 方向键移动，空格射击
  - 移动端：左侧虚拟摇杆移动，右侧区域点击/长按射击（触屏自动启用）
- 🔫 **武器系统**：等级 ≥ 5 解锁双管射击
- 👾 **敌人 AI**：敌机随机摇摆飞行，等级 ≥ 2 开始向玩家射击追踪弹
- 💥 **爆炸粒子**：击落敌机/陨石触发粒子爆炸特效
- 🔊 **音效系统**：Web Audio API 纯代码合成，无需任何音频文件
  - 射击、爆炸、受击、升级、游戏结束各有专属音效
- 📳 **屏幕震动**：受击时相机随机抖动，冲击感十足
- 🏆 **最高分**：`localStorage` 持久化存储，破纪录时显示提示
- 🌟 **视觉效果**：星空粒子背景、引擎光晕、飞机倾斜动画、指数雾效

## 快速开始

### H5 浏览器

```bash
# 启动本地服务器（需要服务器是因为 ES Module 的跨域限制）
python3 -m http.server 8080
# 浏览器访问 http://localhost:8080
```

手机访问：确保手机与电脑在同一 WiFi，访问 `http://电脑局域网IP:8080`

### Electron 桌面端

```bash
npm install
npm start
```

## 目录结构

```
plane-battle/
├── index.html      # 游戏主体（全部逻辑在此，含详细中文注释）
├── main.js         # Electron 主进程（创建窗口）
├── package.json    # 项目配置
└── models/         # 可选：放置 .glb 格式的战机模型
    ├── player.glb  # 玩家飞机模型
    └── enemy.glb   # 敌机模型
```

## 自定义 3D 模型

在 `models/` 目录下放置 GLB 文件即可自动加载，无模型时显示程序化几何体。

推荐在 [Sketchfab](https://sketchfab.com) 搜索免费战斗机模型下载。

## 技术栈

| 技术 | 用途 |
|------|------|
| Three.js 0.160 | 3D 渲染引擎 |
| GLTFLoader / DRACOLoader | GLB 模型加载与解压 |
| Web Audio API | 程序化音效合成 |
| ES Modules + importmap | 无打包工具的模块化 |
| Electron 28 | 桌面端封装 |
| localStorage | 最高分持久化 |

## 游戏玩法

| 操作 | 效果 |
|------|------|
| WASD / 方向键 | 移动飞机 |
| 空格（长按） | 连续射击 |
| 击落敌机 | +100 分 |
| 摧毁陨石 | +50 分 |
| 每 1000 分 | 升一级，敌人更快更猛 |
| 等级 ≥ 2 | 敌机开始反击 |
| 等级 ≥ 5 | 解锁双管射击 |
