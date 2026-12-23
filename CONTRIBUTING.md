# Contributing · 参与贡献

English and Chinese are both welcome. 欢迎使用中文或英文交流。

1. Start with an existing issue or describe a concrete change. For a cultural correction, include a public source, page or timestamp, and explain the local context.
2. Branch from `main`. Run `npm ci`, then `npm run dev`. Keep changes focused and add a regression test for a bug.
3. Run `npm run format`, `npm run check` and `npm run build`. For changes to camera, playback or offline behavior, run the [browser tests](docs/engineering.md) as well.
4. Describe the behavior before and after. Reproduce with a synthetic sample. Keep real camera footage, private filenames, personal information and credentials out of issues and pull requests.

Useful first contributions include keyboard accessibility, browser-specific reproduction steps, accurate English labels and verification of heritage links. For new code, confirm you can contribute it under [MIT](LICENSE). Discuss creative media separately and check [asset rights](ASSETS.md) before submitting any material.

## 中文

1. 选择一个具体问题。文化资料纠错请附公开出处、页码或时间点，并交代地域背景。
2. 从 `main` 创建分支，执行 `npm ci` 和 `npm run dev`。一次集中修改一个问题，修复缺陷时补充回归测试。
3. 提交前执行 `npm run format`、`npm run check` 和 `npm run build`。涉及摄像头、播放或离线功能时，再运行[浏览器测试](docs/engineering.md)。
4. 说明修改前后的行为，尽量用合成样例复现。请勿提交真人影像、私人文件名、个人资料或凭据。

适合初次参与的工作包括键盘无障碍、浏览器兼容性验证、英文界面用词和传承资料出处核对。新增代码应有权按 MIT 提交。创作素材请先讨论并核对[素材许可](ASSETS.md)。
