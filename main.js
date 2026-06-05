// ─── Electron 主进程入口 ───────────────────────────────────────────────────────
// Electron 应用由两个进程组成：
//   主进程（main.js）：负责创建窗口、管理系统资源，相当于 Node.js 后端
//   渲染进程（index.html）：负责显示界面，相当于浏览器前端
// 这个文件就是主进程。

// 从 electron 包中解构出三个核心 API：
//   app          → 控制应用生命周期（启动、退出、激活）
//   BrowserWindow → 创建和管理原生窗口
//   Menu         → 控制应用菜单栏
const { app, BrowserWindow, Menu } = require('electron')

// Node.js 内置模块，用于处理文件路径（这里暂时备用，后续可用于拼接本地文件路径）
const path = require('path')

// ─── 创建窗口函数 ───────────────────────────────────────────────────────────────
function createWindow() {
  // new BrowserWindow() 创建一个原生操作系统窗口
  // 传入的对象是窗口配置项
  const win = new BrowserWindow({
    width: 1440,          // 初始宽度（像素）
    height: 900,          // 初始高度（像素）
    minWidth: 960,        // 最小宽度，用户拖拽不能小于这个值
    minHeight: 640,       // 最小高度
    title: '飞机大战',    // 窗口标题（macOS 标题栏和 Dock 显示的名字）
    backgroundColor: '#00000e', // 窗口背景色，在页面加载完成前显示，避免白屏闪烁

    // macOS 专属：隐藏标题栏但保留红绿灯按钮（关闭/最小化/全屏），
    // 窗口内容区域会延伸到顶部，产生沉浸式效果
    titleBarStyle: 'hiddenInset',

    // webPreferences 控制渲染进程（网页）的权限和安全设置
    webPreferences: {
      // nodeIntegration: false → 渲染进程中禁止直接使用 require() 等 Node.js API
      // 这是安全最佳实践，防止恶意网页访问系统资源
      nodeIntegration: false,

      // contextIsolation: true → 主进程和渲染进程的 JS 上下文完全隔离
      // 配合 nodeIntegration: false 一起用，是现代 Electron 的安全标准
      contextIsolation: true,

      // webSecurity: false → 关闭同源策略限制
      // 这里开启是为了让游戏能通过 file:// 协议加载本地 models/ 目录下的 GLB 文件
      // 注意：生产环境应尽量避免关闭，或改用 protocol.registerFileProtocol 代替
      webSecurity: false,
    },
  })

  // 把应用菜单栏设为 null，即隐藏菜单栏（游戏不需要"文件/编辑/帮助"这些菜单）
  Menu.setApplicationMenu(null)

  // 让窗口加载本地的 index.html 文件作为页面内容
  // loadFile 会自动把路径转成 file:// 协议的 URL
  win.loadFile('index.html')

  // 打开开发者工具（调试时开启，发布时注释掉）
  win.webContents.openDevTools()
}

// ─── 应用生命周期 ────────────────────────────────────────────────────────────────
// app.whenReady() 返回一个 Promise，在 Electron 初始化完成、可以创建窗口时 resolve
// 必须等 ready 之后才能调用 new BrowserWindow()，否则会报错
app.whenReady().then(() => {
  createWindow() // 应用就绪后立刻创建游戏窗口

  // macOS 特有行为：用户点击 Dock 图标时触发 activate 事件
  // 如果此时没有任何窗口（比如用户之前关掉了窗口），就重新创建一个
  // Windows/Linux 不需要这个处理，因为关闭窗口就等于退出应用
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// 监听"所有窗口都被关闭"事件
// macOS 惯例：关闭所有窗口后应用仍然留在后台（Dock 图标还在），所以用 darwin 判断跳过
// Windows 和 Linux：关闭所有窗口后直接退出进程
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
