# Inside a practice session · 跟练原理

[English](../README.md) · [中文](../README.zh-CN.md)

## Source map · 代码导航

| Directory                                         | Responsibility                                              | 职责                                   |
| ------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------- |
| [src/app](../src/app)                             | Course library, dialogs, preferences, progress              | 课程库、对话框、设置与汇总             |
| [src/motion](../src/motion)                       | Lesson keys, kinematics, timing, frame gates, scoring       | 课程关键帧、插值、时序、姿态筛选与评分 |
| [src/vision](../src/vision)                       | Video decoding and local inference                          | 视频解码与本机推理                     |
| [src/avatar](../src/avatar)                       | Young dancer rig, WebGL view, sprite playback               | 角色骨架、三维视图与精灵图播放         |
| [src/practice](../src/practice)                   | Camera lifecycle, playback, rhythm, local clips and results | 摄像头、播放器、节拍、本地片段与结果   |
| [src/heritage](../src/heritage)                   | Source links and viewing notes                              | 出处与导赏                             |
| [src/ui](../src/ui) · [src/styles](../src/styles) | Shared controls, artwork and responsive layout              | 公共组件与响应式布局                   |
| [scripts](../scripts) · [tests](../tests)         | Asset preparation, offline cache, replay and checks         | 资源准备、离线缓存、回放与验证         |

## From a frame to a cue · 从画面到提示

```mermaid
flowchart LR
  A[Camera or local video] --> B[Browser inference]
  B --> C{One clear body?}
  C -->|No| D[Pause comparison]
  C -->|Yes| E[12 body joints]
  F[Lesson and beat] --> G[Human reference pose]
  F --> H[Xiaobang animation]
  E --> I[Compare angles and distances]
  G --> I
  I --> J[Highlight a joint and suggest a change]
```

1. [LocalVision](../src/vision/media.ts) can use MediaPipe or a LiteRT compatibility worker. The last fallback runs MediaPipe on the main thread. The retained coordinates cover both shoulders, elbows, wrists, hips, knees and ankles. A model can miss a person or misplace joints.
2. [frameOf](../src/motion/compare.ts) handles display mirroring and aspect ratio. It rejects ambiguous frames, including joints at or below 0.54 visibility. The camera screen can remain useful as a mirror when comparison pauses.
3. The [motion sampler](../src/motion/dance.ts) constructs human and mascot poses with different proportions. Comparison uses the human reference, normalized limb directions and torso-relative distances. The gold overlay is a visual guide. Alignment of that overlay never changes the measurements.
4. Live scoring considers a few nearby timestamps to tolerate small timing differences. [Timing checks](../src/motion/timing.ts) drop stale results after a seek or pause. An overall score needs at least five usable observations across four quarter-second bins and at least 35% coverage.

摄像头或短片在本机推理，只取双侧肩、肘、腕、髋、膝、踝共十二个关节。系统校正宽高比和镜像关系，对多人、裁切、关节可见度不足等情况暂停比较。模型可能漏检或误判。评分使用人体比例参考，金色叠加线仅作观察辅助。实时比较容许小幅节拍误差，跳转和暂停会使旧帧失效。整轮评分至少需要五次可用观测，覆盖四个不同的四分之一秒区间，且可用比例不低于 35%。

## Replay · 合成对照

Run `npm run replay`. [The script](../scripts/replay.ts) verifies the SHA-256 of each original MP4 and reuses [stored observations](../tests/fixtures/poses.json). It compares frame `i` with the reference at `i × beats / frames` and again with the reference one beat ahead. Both comparisons use the same weighting, with no temporal search.

| Exercise | Frames | Aligned / 同步 | Shifted / 错一拍 |
| -------- | -----: | -------------: | ---------------: |
| base     |    160 |          99.75 |            82.95 |
| swing    |    152 |          99.70 |            81.39 |
| join     |    152 |          99.71 |            75.76 |
| weight   |    169 |          99.74 |            84.95 |
| touch    |    160 |          99.73 |            77.92 |
| flow     |    411 |          99.75 |            80.62 |

Values are mean **similarity points out of 100**. Each reference and synthetic clip comes from the same programmed motion. This makes the aligned scores predictably high. The replay checks phase sensitivity on these files. It reuses earlier detections, so a model change requires new observations. Browser tests separately run inference on a sample. There is no human-subject study, practitioner validation or claim of cultural accuracy.

执行 `npm run replay` 可复算此表。脚本先核对六段视频的文件摘要，再将保存的 1,204 帧合成观测分别与同步和提前一拍的参考动作比较。两组使用相同权重，关闭时间搜索。数值为百分制平均相似度。由于示范和练习视频共用同一套编排，同步值天然较高。这组结果只检查软件能否区分错拍，不能解读为识别准确率、真人学习效果或传承人认可。浏览器测试会另行运行样例推理。模型更换后应重新采集观测。

### A single beat · 单拍对照

[Try the challenge](https://hanhan1118.github.io/yingge-studio/beat/en/) · [八拍挑战](https://hanhan1118.github.io/yingge-studio/beat/) · [Page source](https://github.com/hanhan1118/yingge-studio/tree/gh-pages/beat)

How much does a one-beat delay change the pose? The [exporter](../scripts/beat-frames.mjs) holds each target fixed and compares two observations from the same synthetic clip. Beat 3 barely changes the score. On beat 5 the wrists move apart and the difference is much larger. These snapshots have no timing tolerance. The table above averages all frames.

固定同一个目标动作，用同一段合成录像的当拍帧和前一拍帧分别比对。第三拍的前后姿态相近，到了第五拍，手腕展开，错一拍才更容易看出来。下表按单帧计算，帧号从 0 开始，不做时间补偿。上表是整段均值。

| Target / 目标 | Frames / 帧号 | On beat / 同步 | Late / 慢一拍 |
| ------------- | ------------- | -------------: | ------------: |
| 3             | 40, 20        |         100.00 |         99.32 |
| 5             | 80, 60        |          99.38 |         53.32 |

Run from the repository root with Node.js 24 to regenerate the preview data. 用 Node.js 24 在仓库根目录复算预览数据。

```sh
node --experimental-strip-types scripts/beat-frames.mjs > frames.json
```

## Local testing and hosting · 本机测试与部署

```sh
npm ci
npm run check
npm run build
npx playwright install chromium
npm run test:e2e
npm run serve
```

If your browser build lacks H.264, set `CHROMIUM` to a compatible executable. The tests listen on `127.0.0.1:4173`. The preview server binds to `127.0.0.1:3000` by default. Camera access requires a secure context such as HTTPS or localhost. Directly opening the HTML file will fail.

The build expects the root of a dedicated origin. Serve only `dist/`, including the matching `sw.js`. Subdirectory hosting such as a GitHub Pages project path needs URL and service worker changes. Avoid a shared origin with unrelated apps. The public source has no authentication backend. Access control for a private instance must also protect static files and consider offline caching. Review [asset permissions](../ASSETS.md) before hosting.

浏览器测试在本机 4173 端口启动，预览默认使用 3000 端口。若浏览器缺少 H.264 支持，可设置 `CHROMIUM` 指向可播放样例的浏览器。摄像头需要 HTTPS 或本机安全上下文。请勿直接双击 HTML 文件。

构建产物假设部署在独立站点根路径。只提供 `dist/`，并保持 `sw.js` 与资源版本一致。GitHub Pages 项目子路径需要另行调整资源路径与缓存范围。公开源码没有内置登录服务。受控站点应同时保护静态资源并考虑离线缓存的影响。上线前请核实[素材权限](../ASSETS.md)。

## Local archive · 本机运行包

After building, run `python3 scripts/package.py` with Python 3.9+ to assemble `artifacts/yingge-studio-offline.zip` and its SHA-256 file. Extract the archive before using its [launcher](../scripts/desktop/START.md).

构建完成后运行 `python3 scripts/package.py` 可在本机生成离线压缩包及校验文件。完整解压后按包内 START.md 启动。

## Xiaobang and the beat cue · 小棒与拍点

The front view reads 16 poses per beat from the same Three.js rig as the interactive view. A separate 4 × 4 lion sheet uses the same fractional beat. The lesson clock drives both, so pausing, scrubbing and speed changes need no second timer. The cub disappears in the skeleton and rotation views. With reduced motion enabled the cub stays still. Neither model is an input to pose scoring.

The committed WebPs are ready to use. To rebuild them after editing the rig, run `npx playwright install chromium` and `npm run art` from the repository root. The five portraits are rendered from the same articulated model as the lessons, with a separate relaxed pose for the costume details. To rebuild one set, run `npm run art -- lion`, `npm run art -- still` or `npm run art -- atlas`.

正面示范每拍使用 16 帧，小狮子与小棒共用课程时钟。暂停、拖动和变速时，两者保持同步。切换三维旋转或人体骨架时，小狮子隐藏。开启系统“减少动态效果”后，小狮子保持静止。动作比较使用人体关节点。修改模型后可用 `npm run art` 重新生成素材，普通运行无需重新渲染。

## Hosted trial · 在线试用

[The hosted trial](https://hanhan1118.github.io/yingge-studio/) runs at the project path `/yingge-studio/`. It uses a separate GitHub Pages deployment on `gh-pages`. Its service worker serves encrypted lesson assets after a successful local sign-in. The QR code opens `#practice/swing` and carries no credentials. A session lasts four hours. The [offline release](https://github.com/hanhan1118/yingge-studio/releases/latest) runs without a trial account.

[在线试用](https://hanhan1118.github.io/yingge-studio/)由 `gh-pages` 分支单独发布。登录后浏览器在本机解密课程，每次会话有效 4 小时。二维码只包含《左右摆槌》的入口。公开源码与离线版可免登录运行。请勿在仓库内提交试用卡、密码或个人练习数据。
