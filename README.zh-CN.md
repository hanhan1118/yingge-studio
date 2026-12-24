<div align="center">
  <a href="https://hanhan1118.github.io/yingge-studio/beat/"><img src="docs/yingge-studio.jpg" width="100%" alt="英歌习舞堂 · Yingge Studio" /></a>
  <p><a href="README.md">English</a> · <strong>简体中文</strong> · <a href="docs/controls.md">操作指南</a> · <a href="docs/engineering.md">识别原理</a> · <a href="https://github.com/hanhan1118/yingge-studio/releases/tag/v1.2.0">v1.2.0</a></p>
</div>

<a href="https://hanhan1118.github.io/yingge-studio/#practice/swing"><img align="right" width="123" height="123" src="docs/trial-qr.png" alt="扫码登录，进入左右摆槌课程" /></a>

**跟小棒学潮汕英歌舞**，看小狮子点头数拍。六节课都能先用样例体验。开启摄像头后，浏览器在本机比对 12 个关节。

**[谁慢了一拍？点这里玩八拍挑战](https://hanhan1118.github.io/yingge-studio/beat/)**　看小棒的手腕，选 A 或 B。无需登录或摄像头。

**[在线跟练](https://hanhan1118.github.io/yingge-studio/)**　扫码或点击网址，凭试用卡登录。<br>[hanhan1118.github.io/yingge-studio/](https://hanhan1118.github.io/yingge-studio/)

**无需账号**　[看八拍图解](docs/eight-beats.md) · [下载离线版](https://github.com/hanhan1118/yingge-studio/releases/latest/download/yingge-studio-offline.zip) · [运行源码](#从源码运行)

## 看得见的错拍

看右侧练习者的手腕。前半段，绿色关节跟着小棒同步移动。后半段，样例与小棒错开一拍，绿色手腕和金色参考线之间出现了明显的距离。

![样例与小棒错开一拍时，绿色手腕与金色参考线分离](docs/demo.gif)

## 认识小棒

![小棒的正面、斜侧、侧面、背面与面部特写](docs/xiaobang-views.jpg)

在 **使用指南 → 认识小棒 · 五视图** 中查看红巾、绿珠额饰、云纹绣衣与一对木槌。跟练时点 **旋转 3D 视角 → 背面**，可以从身后观察手臂和脚步。点 **回正** 返回正面。

## 快速上手

### 在线试用

[打开跟练室](https://hanhan1118.github.io/yingge-studio/)，使用试用卡登录。二维码直达第二课《左右摆槌》。每次登录有效 4 小时，结束后请点击右上角的退出按钮。请勿在 Issue 中发布登录卡或密码。

[放大二维码](docs/trial-qr.png) · [一页试用指南](docs/trial-guide.pdf) · [分享海报](docs/social-preview.jpg)

### 直接运行离线版

下载并完整解压[离线运行包](https://github.com/hanhan1118/yingge-studio/releases/latest/download/yingge-studio-offline.zip)。包内已有模型和浏览器运行文件。电脑需安装 Python 3.9+ 或 Node.js 22+。

| 系统                      | 启动方式                                                                     |
| ------------------------- | ---------------------------------------------------------------------------- |
| Windows                   | 双击 `start-windows.cmd`                                                     |
| macOS 或 Linux            | 在解压目录运行 `sh start.command`                                            |
| 任意已安装 Node.js 的系统 | 运行 `node scripts/server.mjs`，打开 [127.0.0.1:3000](http://127.0.0.1:3000) |

使用期间保持终端开启。如果下载的是 GitHub 自动生成的 Source code 压缩包，请按下方源码步骤启动。

### 试试错开一拍

在 **课程库** 选择第一课《马步架槌》，按下面的步骤复现动图。

1. 点击 **用样例体验**，等绿色骨架出现。
2. 点击双圆图标 **叠加参考骨架**，观察金色参考线。
3. 点击 **试试错开一拍**，在展臂时比较手腕的位置，再点 **恢复同步**。
4. 想自己试跳时，退出样例，点击 **开启摄像头**。正面全身入镜，清空周围障碍，空手小幅练习。感到不适请立即停止。

在本地离线版的 **练习设置** 里选择 **提前下载**，即可缓存应用、课程与模型。建议预留约 100 MB 空间。外站节目仍需联网观看。

### 从源码运行

建议使用 Node.js 24 LTS、npm 和支持 H.264 的新版桌面 Chrome 或 Edge。

```sh
git clone --depth 1 https://github.com/hanhan1118/yingge-studio.git
cd yingge-studio
npm ci
npm run dev
```

打开终端打印的本机地址，通常为 [localhost:5173](http://localhost:5173)。需要带离线缓存的完整构建版时，依次运行 `npm run build` 和 `npm run serve`。

## 六节原创启蒙课

英歌舞是广东潮汕等地的民间集体舞。这里先用单人练习感受节拍与协调，再从 **传承馆** 进入非遗名录、具名传承人资料和节目原站，了解队伍、阵式和传习环境。六课均为项目独立编排，未复刻传承人表演，也没有获得特定流派或传承人背书。

| 课程                                                                    | 练习重点           | 拍数 × 轮数 | 每分钟拍数 |
| ----------------------------------------------------------------------- | ------------------ | ----------: | ---------: |
| [马步架槌](https://hanhan1118.github.io/yingge-studio/#practice/base)   | 站稳下盘，双手起势 |       8 × 4 |         72 |
| [左右摆槌](https://hanhan1118.github.io/yingge-studio/#practice/swing)  | 轮换领拍手臂       |       8 × 4 |         76 |
| [双槌开合](https://hanhan1118.github.io/yingge-studio/#practice/join)   | 双臂协调开合       |       8 × 4 |         76 |
| [左右移重](https://hanhan1118.github.io/yingge-studio/#practice/weight) | 左右转移重心       |       8 × 4 |         68 |
| [交替点步](https://hanhan1118.github.io/yingge-studio/#practice/touch)  | 点步与回收         |       8 × 4 |         72 |
| [英歌小连段](https://hanhan1118.github.io/yingge-studio/#practice/flow) | 连贯完成前五课动作 |      24 × 2 |         84 |

点击表中的课名可直达在线课程，需试用账号。也可以在离线版的 **课程库** 切换课程。练习时支持半速播放、逐拍查看、旋转角色和双拍循环。选择 **定格练习** 后，接近参考姿态并短暂保持即可继续。任何一拍都可以跳过。

## 隐私与使用边界

- **摄像头** 由用户主动开启。画面在浏览器本机处理，不请求麦克风，不录像，应用没有上传接口。
- **练习记录** 默认关闭。开启后，符合条件的内置课程摄像头练习只保存本机汇总。样例和导入片段不计入记录。
- **用授权片跟练** 支持在本机内存中比较自有或已获授权的单人短片。分析和动画改编须分别确认权利。外部原课只链接出处。
- **动作反馈** 比较十二个身体关节。遮挡、裁切、多人入镜等情况会暂停判断。相似度无法证明艺术水准、流派正宗或身体安全。

## 开发与验证

[![自动检查](https://github.com/hanhan1118/yingge-studio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/hanhan1118/yingge-studio/actions/workflows/ci.yml)

界面使用 React 和 TypeScript，三维角色由 Three.js 渲染，姿态识别使用 MediaPipe，并提供 LiteRT 兼容方案。[合成回放](docs/engineering.md#replay--合成对照)比较同一套动作在不同节拍下的结果。

| 命令               | 用途                                                     |
| ------------------ | -------------------------------------------------------- |
| `npm run check`    | 格式、严格类型、单元测试与合成样例回放                   |
| `npm run replay`   | 用六课 1,204 帧合成观测比较同步与错一拍的结果            |
| `npm run build`    | 构建网站、本机识别线程、第三方声明和离线清单             |
| `npm run test:e2e` | 在 Chromium 检查课程入口、模拟摄像头释放和断网识别等流程 |

运行浏览器测试前请先构建，并执行 `npx playwright install chromium`，或用 `CHROMIUM` 指向本机兼容的 Chrome 或 Chromium。详见[工程说明与回放结果](docs/engineering.md)。这些合成测试只能验证软件流程，未验证真人学习效果。

从[课程定义](src/motion/lessons.ts)、[姿态比较](src/motion/compare.ts)或[传承资料来源](src/heritage/origins.ts)开始阅读。欢迎补充无障碍体验、测试用例和可靠出处。请用内置样例复现问题，避免公开个人影像。

[反馈问题](https://github.com/hanhan1118/yingge-studio/issues/new?template=bug.yml) · [补充传承资料](https://github.com/hanhan1118/yingge-studio/issues/new?template=source.yml) · [贡献说明](CONTRIBUTING.md)

<details>
<summary>按主题探索 GitHub 上的相关项目</summary>

- **舞蹈与文化** · [yingge](https://github.com/topics/yingge) · [dance](https://github.com/topics/dance) · [cultural-heritage](https://github.com/topics/cultural-heritage) · [education](https://github.com/topics/education)
- **动作识别** · [pose-estimation](https://github.com/topics/pose-estimation) · [mediapipe](https://github.com/topics/mediapipe) · [computer-vision](https://github.com/topics/computer-vision) · [webassembly](https://github.com/topics/webassembly)
- **网页与三维交互** · [threejs](https://github.com/topics/threejs) · [react](https://github.com/topics/react) · [typescript](https://github.com/topics/typescript) · [offline-first](https://github.com/topics/offline-first)

</details>

如果小棒帮你跟上了节拍，欢迎在页面顶部点 **Star** 收藏项目。

## 许可

[程序代码采用 MIT](LICENSE) · [角色形象、视频和文化素材单独保留权利](ASSETS.md) · [第三方许可](THIRD_PARTY.md)

本机源码版无需登录。线上试用站的访问控制独立管理。对外分发或公开部署前，请核实素材授权。
