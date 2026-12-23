<div align="center">
  <img src="public/emblem.svg" alt="" width="54" />
  <h1>Yingge Studio · 英歌习舞堂</h1>
  <p><strong>Follow Xiaobang the penguin. Count eight beats with the lion cub.</strong></p>
  <p>English · <a href="README.zh-CN.md">简体中文</a> · <a href="#quick-start">Quick start</a> · <a href="docs/controls.md">Control guide</a> · <a href="docs/engineering.md">How scoring works</a></p>
  <p><a href="docs/eight-beats.md"><strong>Try eight beats on GitHub</strong></a> &nbsp; · &nbsp; <a href="https://github.com/hanhan1118/yingge-studio/releases/latest/download/yingge-studio-offline.zip"><strong>↓ Download offline app</strong></a> &nbsp; · &nbsp; <a href="https://github.com/hanhan1118/yingge-studio/releases/tag/v1.1.0">Release notes · v1.1.0</a></p>
</div>

![Yingge Studio showing Xiaobang the penguin and a synthetic learner, then a one-beat offset and a reference skeleton](docs/demo.gif)

Watch Xiaobang’s wrists as the arms open. The little lion nods on each beat. The synthetic learner on the right starts in sync. Halfway through, the learner slips one beat out of sync. The gold guide shows the difference.

**Six original lessons · 12 tracked joints · On-device pose estimation**

Try the [eight-beat picture lesson](docs/eight-beats.md) here without installing anything. Choose the next pose, then compare the two wrist positions. The full app has a [Chinese interface with an English control guide](docs/controls.md).

## Quick start

### Run the offline app

Download the [offline ZIP](https://github.com/hanhan1118/yingge-studio/releases/latest/download/yingge-studio-offline.zip) and extract the entire folder. The model and runtime files are included. Use Python 3.9+ or Node.js 22+.

| Platform            | How to start                                                                     |
| ------------------- | -------------------------------------------------------------------------------- |
| Windows             | Double-click `start-windows.cmd`.                                                |
| macOS or Linux      | Run `sh start.command` in the extracted folder.                                  |
| Any OS with Node.js | Run `node scripts/server.mjs` and visit [127.0.0.1:3000](http://127.0.0.1:3000). |

Keep the terminal open. If you downloaded a source archive instead, follow the developer steps below.

### Try the one-beat experiment

1. Click **用样例体验** (try sample). Wait for the green skeleton to appear.
2. Turn on **叠加参考骨架** (overlapping circles) to see the target in gold.
3. Click **试试错开一拍** (shift by a beat). Compare the hands as the arms open, then click **恢复同步** to reset.
4. To try it yourself, exit the sample and click **开启摄像头**. Face the screen with your full body visible. Practice empty-handed in a clear space and stop if uncomfortable.

For offline practice from the built app, choose **练习设置 → 提前下载**. Allow about 100 MB of free space. External programs still require a connection.

### Run from source

Use Node.js 24 LTS, npm and a recent Chrome or Edge with H.264 playback.

```sh
git clone --depth 1 https://github.com/hanhan1118/yingge-studio.git
cd yingge-studio
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173). For the production version with offline caching, run `npm run build` and `npm run serve`.

## Six original exercises

Yingge is a collective folk dance from eastern Guangdong, China. These solo exercises introduce timing and coordination. The **传承馆** tab links to named practitioners, heritage records and broadcasts where you can see the wider tradition. The exercises were authored for this app and have no implied endorsement by a practitioner or lineage.

| Lesson     | Focus                                    | Beats × rounds | BPM |
| ---------- | ---------------------------------------- | -------------: | --: |
| 马步架槌   | Find a stable stance and raise the hands |          8 × 4 |  72 |
| 左右摆槌   | Alternate the leading arm                |          8 × 4 |  76 |
| 双槌开合   | Coordinate both arms                     |          8 × 4 |  76 |
| 左右移重   | Shift weight from side to side           |          8 × 4 |  68 |
| 交替点步   | Tap and return on the beat               |          8 × 4 |  72 |
| 英歌小连段 | Connect the five patterns                |         24 × 2 |  84 |

Use **课程库** to switch lessons. Slow the demo to half speed, step through a beat, rotate the character, or repeat a two-beat segment. **定格练习** waits while you match and briefly hold a pose. You can skip any hold.

## What stays on your device

- **Camera** access starts with a click. Frames are processed locally. The app requests no microphone and has no recording or upload endpoint.
- **History** is opt-in. Successful camera sessions can save local summaries. Samples and imported clips stay out of history.
- **Your own footage** can be compared in memory through **用授权片跟练**. Confirm the rights to analyze it and obtain separate permission for animation. External teaching videos open on their original sites.
- **Feedback** compares 12 body joints. Low visibility, cropping or multiple people can suspend feedback. A high score says little about artistry, cultural authority or physical safety.

## For developers

[![Studio checks](https://github.com/hanhan1118/yingge-studio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/hanhan1118/yingge-studio/actions/workflows/ci.yml)

The app uses React and TypeScript, Three.js for the 3D teacher, and MediaPipe with a LiteRT fallback for local inference. The [synthetic replay](docs/engineering.md#replay--合成对照) compares the same motion at two different phases.

| Command            | What it checks                                                                   |
| ------------------ | -------------------------------------------------------------------------------- |
| `npm run check`    | Formatting, strict TypeScript, unit tests and synthetic replay                   |
| `npm run replay`   | Six paired comparisons using 1,204 stored synthetic observations                 |
| `npm run build`    | Production bundle, local inference workers, notices and offline manifest         |
| `npm run test:e2e` | Built app in Chromium, including simulated camera shutdown and offline inference |

For browser tests, build first and run `npx playwright install chromium` or set `CHROMIUM` to the path of a compatible local Chrome or Chromium. [Engineering notes](docs/engineering.md) include the source map, scoring rules, replay table and test limits. The replay uses synthetic data and cannot establish learning outcomes.

Start with [lesson definitions](src/motion/lessons.ts), [pose comparison](src/motion/compare.ts) or the [source catalogue](src/heritage/origins.ts). Contributions that improve accessibility, test coverage or cultural sourcing are welcome. Please use the synthetic sample when reporting a bug.

[Report a bug](https://github.com/hanhan1118/yingge-studio/issues/new?template=bug.yml) · [Suggest a source correction](https://github.com/hanhan1118/yingge-studio/issues/new?template=source.yml) · [Contribution guide](CONTRIBUTING.md)

## License

[MIT for code](LICENSE) · [Separate rights for the character, videos and cultural material](ASSETS.md) · [Third-party notices](THIRD_PARTY.md)

The source distribution runs locally without a sign-in. Hosted deployments manage access separately. Review the asset terms before redistributing or publicly hosting a build.
