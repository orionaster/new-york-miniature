# New York Miniature

[**Explore the city in your browser**](https://new-york-miniature.emt-071011.chatgpt.site/) · [中文说明](#中文说明) · [Credits](SOURCES.md)

[![New York Miniature in golden hour, with Liberty Island and the Brooklyn Bridge in the foreground](still.jpg)](https://new-york-miniature.emt-071011.chatgpt.site/)

A tabletop New York built with Three.js. Follow a ferry past the Brooklyn Bridge, turn on the sound and move closer to the waterfront. Then press **G** to bring the whole model back into the studio.

Six landmarks share one plinth. The skyline, streets and harbor are arranged for the composition. A small sample of real Midtown buildings informs the proportions of one block.

### Try it

| Action | Desktop | Touch |
| --- | --- | --- |
| Orbit | Drag | Drag with one finger |
| Zoom | Scroll over a detail | Pinch |
| Pan | Right-drag | Move two fingers together |
| Focus | Select a landmark | Tap a landmark |
| Hide controls | H | Tap the down arrow |
| Reset | R | Tap reset |

**M** enables sound. **Space** toggles rotation. Use **2** for Liberty Island, **6** for bridge traffic and **8** for the waterfront café. The interface is in Chinese. A browser without WebGL 2 displays a labeled still image.

### Build locally

Use Node.js 24 and npm. From the repository root run

~~~sh
npm ci
npm run build
~~~

Open `dist/index.html` in a WebGL 2 browser. The build embeds the meshes, materials, shaders and audio in a single HTML file. You can take it offline. No API key or map server is required.

### Inside the scene

- [main.js](main.js) handles camera motion, picking and composition.
- [district.js](district.js) and [block.js](block.js) combine a small footprint sample with procedurally modeled facades.
- [marine.js](marine.js), [traffic.js](traffic.js) and [walkers.js](walkers.js) animate the harbor, roads and sidewalks.
- [studio.js](studio.js) and [sunset.js](sunset.js) control the lighting environments.
- [liberty.js](liberty.js) loads the sculpture and builds the pedestal. The face uses an adapted classical marble scan.

### 中文说明

[打开微缩纽约](https://new-york-miniature.emt-071011.chatgpt.site/)。试试在黄昏时跟着渡轮看布鲁克林大桥，再把视角拉到街边，打开声音听车流和人群。城市经过艺术化浓缩，部分街区的建筑尺度参考了纽约市开放数据。

点底栏最右的下箭头或按 H 隐藏整个界面。点底边中间的短横条、按 H 或 Esc 恢复。隐藏期间可以继续移动和缩放，地标卡片暂停弹出。

拖动旋转俯仰，滚轮指向哪里就在哪里缩放。按住右键、中键或 Shift 加左键拖动平移。按 P 或点四向箭头可切换到平移，适合单指操作。手机双指捏合缩放，两指同向拖动平移。双击或双点普通建筑拉近并居中。点地标或用地标列表进入近景。加减号以画面中心缩放。R 复位，G 切换深灰摄影棚与黄金时刻，顶部另有日间与夜间。空格切换自动旋转，按钮有焦点时交给该按钮处理。系统偏好减少动态时，环境动画停用。

点工具栏的“听城市”（窄屏为扬声器）或按 M，首次开启才解码。切到后台淡出。按 6 看桥上车流、8 到河岸咖啡座、7 到滨水拱廊。1 到 5 分别看全景、自由岛、港口、街道、背面。手机可在“地标”下方找到街道近景。

汽车驶过声与环境人声在全景也能听到。靠近路口可分辨发动机和短喇叭。三个声部跟随距离焦点较近的车，音高与增益随车速变化。交谈声跟随邻近的聚集点，渡轮推进声读取实时坐标。声音由生成音效及程序合成，环境交谈为背景声，无逐人口型匹配或逐车录音。没有背景音乐。

仓库提供 4.7 网页源码和运行所需的打包资源。使用 Node.js 24，依次运行 `npm ci` 和 `npm run build`，再打开 `dist/index.html`。

### Use and attribution

This repository shares the web implementation and packaged runtime assets. Editable Blender masters and production footage are excluded. No additional license is granted for original project material. Third-party works retain their respective terms. See [sources](SOURCES.md) and [data notes](NYC-data.md).
