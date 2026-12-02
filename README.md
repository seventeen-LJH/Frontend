# 简历上传页（Finish! Upload Your Resume）

一个基于 React + Vite 实现的简历上传步骤页，还原了左右分栏布局、虚线拖拽上传区、主次按钮与三步进度指示器，并支持点击选择文件、拖拽上传、文件名展示与移动端上下堆叠。

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | React 18.3.1 |
| 构建工具 | Vite 5.4.21 |
| 插件 | @vitejs/plugin-react 4.7.0 |
| 样式 | 原生 CSS（CSS 变量 + 媒体查询） |
| 图标 | 内联 SVG（无外部图标库） |

## 功能特性

- 点击或键盘（Enter / Space）操作拖拽区，打开系统文件选择框。
- 支持拖拽文件到上传区，拖拽经过时边框变实线、背景高亮。
- 上传后显示文件名列表，文件名过长自动省略，可点击 × 移除。
- Last step / Finish 按钮具备 hover、active、focus-visible 状态。
- 底部三步进度指示器，当前为第 3 步。
- 响应式：880px 以下左右两栏变为上下结构，480px 以下进一步压缩间距与字号。

## 目录结构

```
.
├── index.html                      # HTML 入口
├── package.json                    # 依赖与脚本
├── package-lock.json               # 依赖版本锁定
├── vite.config.js                  # Vite 配置（端口 5173）
├── .gitignore                      # Git 忽略规则
└── src
    ├── main.jsx                    # React 入口
    ├── App.jsx                     # 页面容器（左右两栏）
    ├── index.css                   # 全局样式、CSS 变量、reset
    ├── App.css                     # 布局、卡片、拖拽区、按钮、进度、响应式
    └── components
        ├── IntroPanel.jsx          # 左侧标题、说明文案、插画容器
        ├── IntroIllustration.jsx   # 左侧内联 SVG 插画
        └── UploadCard.jsx          # 上传卡片与全部交互逻辑
```

## 环境要求

- Node.js 18 及以上（开发时使用 Node v24.11.1 验证通过）
- npm 9 及以上（开发时使用 npm 11.6.2）
- 现代浏览器：Chrome、Edge、Firefox、Safari

检查本地环境：

```bash
node -v
npm -v
```

## 从远程仓库部署到本地的完整流程

### 1. 准备仓库地址

在 GitHub、GitLab、Gitee 等平台打开项目页面，复制仓库地址，例如：

```
https://github.com/<用户名>/<仓库名>.git
```

### 2. 克隆仓库到本地

```bash
git clone https://github.com/<用户名>/<仓库名>.git
```

如需克隆到指定目录：

```bash
git clone https://github.com/<用户名>/<仓库名>.git resume-upload-page
```

### 3. 进入项目目录

```bash
cd resume-upload-page
```

如果仓库根目录下还有一层同名文件夹，请继续进入下一层，直到能看到 `package.json` 为止。

### 4. 安装依赖

`node_modules` 不会随仓库提交，必须本地安装：

```bash
npm install
```

如需严格按 `package-lock.json` 的版本安装（推荐 CI 或多人协作场景）：

```bash
npm ci
```

国内网络较慢时可切换到镜像源后重试：

```bash
npm install --registry=https://registry.npmmirror.com
```

### 5. 启动开发服务器

```bash
npm run dev
```

终端出现以下内容表示启动成功：

```
VITE v5.4.21  ready in 543 ms
➜  Local:   http://localhost:5173/
```

### 6. 浏览器访问

打开 `http://localhost:5173/` 即可看到页面。修改 `src/` 下的代码后会自动热更新，无需手动刷新。

### 7. （可选）生产构建与本地预览

```bash
npm run build
npm run preview
```

构建产物输出到 `dist/` 目录，`npm run preview` 默认通过 `http://localhost:4173/` 预览生产版本。

### 8. 后续更新代码

```bash
git pull
npm install
npm run dev
```

仅在 `package.json` 依赖发生变化时才需要重新执行 `npm install`。

## 可用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器（默认 5173 端口） |
| `npm run build` | 构建生产版本到 `dist/` |
| `npm run preview` | 本地预览生产构建结果 |

## 页面交互说明

1. **选择文件**：点击虚线区域，在系统文件选择框中选择 `.pdf`、`.doc`、`.docx` 文件；支持多选。
2. **拖拽上传**：将文件拖入虚线区域，区域高亮后松开鼠标即可加入列表。
3. **文件名展示**：选中文件后，卡片内显示文件名条目；重名文件不会重复添加。
4. **移除文件**：点击条目右侧的 × 按钮删除该文件。
5. **按钮状态**：两个按钮均支持悬停变色、按下轻微下沉与键盘聚焦轮廓。

## 响应式说明

| 屏幕宽度 | 布局 |
| --- | --- |
| 大于 880px | 左侧文案与插画、右侧上传卡片，左右两栏 |
| 480px – 880px | 上下结构，插画居中缩小，卡片占满内容宽度 |
| 小于 480px | 上下结构，进一步压缩字号、卡片内边距与按钮间距 |

## 部署到静态托管平台（可选）

项目是纯静态单页应用，`npm run build` 后可直接托管 `dist/`：

- **Vercel / Netlify**：构建命令填 `npm run build`，输出目录填 `dist`。
- **GitHub Pages**：如部署在子路径（`https://<用户名>.github.io/<仓库名>/`），需在 `vite.config.js` 中增加 `base: '/<仓库名>/'`，再重新构建并发布 `dist/`。
- **Nginx 等服务器**：将 `dist/` 内文件上传到站点根目录即可。

## 常见问题

**1. `npm install` 安装缓慢或失败**

切换镜像源后重试：

```bash
npm config set registry https://registry.npmmirror.com
```

**2. 5173 端口被占用**

指定其他端口启动：

```bash
npm run dev -- --port 5174
```

**3. 修改代码后页面没有更新**

- 确认终端中的 Vite 进程仍在运行。
- 删除浏览器缓存或强制刷新（Ctrl + F5）。
- 删除 `node_modules` 与 `package-lock.json` 后重新 `npm install`。

**4. 克隆后页面空白或报错**

通常是未安装依赖导致，请在项目根目录执行 `npm install` 后重新 `npm run dev`。
