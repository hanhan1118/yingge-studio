![Yingge Studio · 英歌习舞堂](social-preview.jpg)

# Try the first eight beats · 八拍初体验

[English](../README.md) · [中文](../README.zh-CN.md) · [Trial login · 在线跟练](https://hanhan1118.github.io/yingge-studio/#practice/base) · [Get the offline app · 下载离线版](https://github.com/hanhan1118/yingge-studio/releases/tag/v1.1.0)

**[Play the eight-beat challenge](https://hanhan1118.github.io/yingge-studio/beat/en/) · [谁慢了一拍？来试试](https://hanhan1118.github.io/yingge-studio/beat/)**

**No install, camera or sign-in needed.** Follow Xiaobang from left to right. Count out loud at a comfortable pace. Keep your hands empty, give yourself room and stop if anything hurts.

**无需安装、摄像头或登录。** 跟着小棒从左往右看，按舒服的速度数拍。注意周边空间，空手小幅练习，感到不适请停止。

## 1–4 · Settle into the stance · 开步与下沉

|                                 1                                 |                             2                              |                                 3                                  |                                 4                                 |
| :---------------------------------------------------------------: | :--------------------------------------------------------: | :----------------------------------------------------------------: | :---------------------------------------------------------------: |
| ![Begin with bent elbows · 屈肘起势](../public/xiaobang/0-0.webp) | ![Raise the hands · 双手架起](../public/xiaobang/0-1.webp) | ![Bend the knees slightly · 双膝微屈](../public/xiaobang/0-2.webp) | ![Bring the hands closer · 双手内收](../public/xiaobang/0-3.webp) |

Stand with your feet apart. Soften your knees and bring your hands closer to your chest. Notice how far apart your hands are on beat four.

双脚分开站稳，双膝微屈，双手向胸前收拢。数到第四拍时，留意两只手的距离。

**Which pose comes next? · 下一拍是哪一个动作？**

|                               A                               |                                    B                                    |
| :-----------------------------------------------------------: | :---------------------------------------------------------------------: |
| ![Hands remain close · 双手靠近](../public/xiaobang/0-6.webp) | ![Arms spread to the sides · 手臂向外展开](../public/xiaobang/0-4.webp) |

<details>
<summary>Choose A · 我选 A</summary>

This is beat seven. Keep this shape in mind for the return. On beat five the elbows travel outward first.

这是第七拍的收势。先记住这个姿态，等收槌时再用。第五拍要先把手肘向外打开。

</details>

<details>
<summary>Choose B · 我选 B</summary>

Yes. Open your arms while keeping your feet planted. Leave a little bend in the elbows.

选对了。第五拍向两侧展臂，站稳脚下，手肘不要锁死。

</details>

## 5–8 · Open and return · 展臂与回正

|                           5                           |                                6                                |                              7                              |                                8                                |
| :---------------------------------------------------: | :-------------------------------------------------------------: | :---------------------------------------------------------: | :-------------------------------------------------------------: |
| ![Open both arms · 展臂](../public/xiaobang/0-4.webp) | ![Keep the elbows soft · 保持屈肘](../public/xiaobang/0-5.webp) | ![Bring the hands back · 收槌](../public/xiaobang/0-6.webp) | ![Return to the ready pose · 回正](../public/xiaobang/0-7.webp) |

Try the full eight beats once more. Let your breathing stay easy through the transition from four to five.

再连着做一轮八拍。从第四拍到第五拍，双手由合到开，脚步保持稳定，注意自然呼吸。

## What changes one beat late? · 错一拍差在哪？

![The synthetic learner scores 99.38 on beat five and 53.32 one beat late. The wrists differ most. 绿色实线代表合成练习者，金色虚线代表第五拍参考。](beat-five.svg)

The gold dashed outline stays on beat five. The green wrists match it on the left. On the right they are still close together. The feet barely change.

金色虚线固定在第五拍。左图的绿色手腕已经展开，右图的手腕还收在胸前。两幅图的脚踝位置几乎相同。

<details>
<summary>Reproduce the comparison · 复现图中结果</summary>

The [figure script](../scripts/beat-example.mjs) uses the first lesson's saved synthetic observations at frame indices 80 and 60, counting from zero. It compares each frame directly with the beat-five reference using the default weighting and no timing adjustment. The scores are two individual similarities out of 100. They describe this synthetic example only. Live guidance uses a small timing window.

在已安装依赖的仓库根目录运行 `node --experimental-strip-types scripts/beat-example.mjs` 即可重建此图。图中使用第一课合成观测的第 80 和 60 号帧（从 0 编号），与同一个第五拍参考姿态比较。数值为两个单帧的相似度，不能代表真人学习效果。实时跟练允许小幅时间偏差。

[Method and six-lesson replay · 计算方法与六课回放](engineering.md)

</details>

This exercise was created for the app. [Explore the Puning Yingge entry in China's heritage catalogue](https://www.ihchina.cn/project_details/12902.html) for the cultural context.

本练习由项目独立编排。可前往[中国非物质文化遗产网的普宁英歌项目页](https://www.ihchina.cn/project_details/12902.html)了解传统背景。
