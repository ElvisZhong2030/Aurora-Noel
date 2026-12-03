# Aurora Noël · 极光圣诞树

浏览器中的互动冬夜场景。React 19.1.1、Three.js r181、Vite 6.4.1。无需后端。

## 运行

- **离线体验**　用桌面 Chrome 或 Edge 双击交付的独立 `index.html`。本地模型、WASM、程序化场景和两首合成曲目都在文件内。在右下角启用摄像头并允许访问。
- **Netlify**　解压部署包，将直接含有 `index.html`、`assets`、`hands` 和 `licenses` 的目录上传至 Netlify 的手动部署入口。
- **低配模式**　在页面地址末尾添加 `?lite`。该模式降低渲染分辨率、雪山细分、雪量和 Bloom 分辨率。

## 源码开发

使用 Node.js 22 或更新版本。在解压后的仓库中运行以下命令。

```sh
npm ci
npm run dev
```

生产构建与手势时序测试：

```sh
node scripts/test-gestures.mjs
npm run build
```

`dist/` 为静态部署目录，`offline/index.html` 为独立离线文件。构建会校验已随仓库分发的模型，并从锁定的 MediaPipe 包复制配套 WASM 与加载器。

## 交互

拖动轨道相机，滚轮或双指缩放，在画布上静按约 0.22 秒，枝叶消隐，星光、礼盒和彩球向四周散开，螺旋灯带和树顶星继续发光。松手时，粒子沿弧线回流并重新聚成圣诞树。左侧切换树形与漂浮模式。场景布置可调节粒子数量、两种主配色与两类装饰的数量。

相册初次使用时会显示八幅原版冬夜卡片。相册支持多选或拖入 JPG、PNG、WEBP。浏览器通过 IndexedDB 保存照片原件。鼠标悬停可将相框拉近，手势模式下以食指瞄准、捏合抓取、松开归位。照片按浏览器和页面来源分别保存，移动离线文件或清理浏览器数据可能影响访问。

点击播放按钮启动原声。点击封面或曲名可以输入允许跨域读取的音频直链，失败后切回本地曲目。外链音乐需要网络。

启用摄像头后，食指控制光标，张掌绽放粒子，握拳结束张掌状态。捏合使用拇指和食指距离除以掌宽，进入和退出阈值分别为 0.35 和 0.60，确认与释放均需 60 ms。握拳持续 120 ms 且至少 3 帧后确认。预览可收起，关闭摄像头会释放媒体轨道。视频帧在本地推理，优先使用 Worker。

## 模块

| 文件 | 职责 |
| --- | --- |
| src/stage.js、tree.js、original-tree.js、landscape.js | 相机、后期、树形、装饰、极光、地形、飘雪 |
| src/album.js | IndexedDB、图片解码、独立 PMREM 反射环境、相框定位 |
| src/audio.js | 原创合成音乐、外链回退与频谱分析 |
| src/hands.js、hand-worker.js、hand-gestures.js | 摄像头生命周期、本地模型与手势过滤 |
| src/App.jsx、style.css | 中文界面、布置面板、相册与响应式布局 |
| scripts/offline.mjs | 内联应用代码、样式、手势资源和许可文本 |

托管页面的摄像头要求 HTTPS 或 localhost。独立文件模式取决于浏览器的本地文件权限策略。运行三维场景需要 WebGL 2。60 fps 为目标，实际表现取决于分辨率、GPU、相册规模与手势推理负载。

第三方资源来源和许可见 `public/licenses/`。

## 移植来源

圣诞树直接采用 aurora-noel.pages.dev 的授权场景模块。original-tree.js 包含原版树枝、针叶、灯带、树顶星、礼盒、彩球、粒子着色器和动画。tree.js 负责场景坐标、界面配置以及长按绽放与回位。原始构建文件名和哈希记录在 public/licenses/NOTICES.txt。