# Sources and credits

- [Liberty portrait](liberty.credits.md) · The face and curls adapt the Aphrodite scan from the Usher Gallery in Lincoln. The sculpture is an artistic interpretation.
- [NYC building footprints](NYC-data.md) · A small group of real footprints and roof heights informs the scale of a sample block. Some tower dimensions also draw on © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [OpenFreeMap](https://openfreemap.org/) and © [OpenMapTiles](https://openmaptiles.org/).
- [Three.js](Three-LICENSE.txt), including the sky shader, [fflate](fflate-LICENSE.txt) and [esbuild](esbuild-LICENSE.md) · MIT. Dependency versions are pinned in package-lock.json.
- Environmental audio was generated with OpenAI audio tools for this project and mixed with procedural Web Audio. It includes simulated crowds, traffic, park and harbor sounds. It contains no music. No separate license to resell audio samples is granted.
- The packaged meshes include custom architectural details for towers and storefronts. The web source uses prepacked geometry and textures. Names of intermediate studio files below document the production process.

## Photography and materials

2026-12-30 核验。以下列出制作期间取样的资源及派生版本。成品按需内嵌选用部分，无需运行时请求。

[Poly Haven 资产许可](https://polyhaven.com/license) · [CC0 1.0 通用](https://creativecommons.org/publicdomain/zero/1.0/)。资产可修改、再分发及商用。许可仅针对实际 HDRI 和材质资源，不将网站界面、缩略图或标识纳入作品。元数据通过 [Poly Haven API](https://polyhaven.com/our-api) 查询。

## [Studio Small 09](https://polyhaven.com/a/studio_small_09)

Sergej Majboroda (All)

原始 Radiance RGBE 1024 × 512。Three.js r180 的 HDRLoader 在线性空间解码，2 × 2 和 4 × 4 均值缩小，再编码为 RGBE。512 × 256 版本经纬球面加权平均亮度 0.85552，原始 0.85547。仅供环境照明、反射参考。

- [studio_small_09_1k.hdr](https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_09_1k.hdr) → studio_small_09_512.hdr / studio_small_09_256.hdr

## [Red Brick 03](https://polyhaven.com/a/red_brick_03)

Rob Tuytel (All)

原始覆盖宽度约 1.00 m。取 1024 × 1024 原图，缩小至 512 × 512 漫反射图和 256 × 256 粗糙度、OpenGL 法线图。漫反射按 sRGB 处理，粗糙度和法线属非色彩数据。

- [red_brick_03_diff_1k.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/red_brick_03/red_brick_03_diff_1k.jpg) → red_brick_03_Diffuse.jpg
- [red_brick_03_rough_1k.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/red_brick_03/red_brick_03_rough_1k.jpg) → red_brick_03_Rough.jpg
- [red_brick_03_nor_gl_1k.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/red_brick_03/red_brick_03_nor_gl_1k.jpg) → red_brick_03_nor_gl.jpg

## [Concrete Wall 007](https://polyhaven.com/a/concrete_wall_007)

Dario Barresi (Processing) · Rico Cilliers (Tiling) · Charlotte Baglioni (Photography)

原始覆盖宽度约 2.16 m。取 1024 × 1024 原图，缩小至 512 × 512 漫反射图和 256 × 256 粗糙度、OpenGL 法线图。漫反射按 sRGB 处理，粗糙度和法线属非色彩数据。

- [concrete_wall_007_diff_1k.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_wall_007/concrete_wall_007_diff_1k.jpg) → concrete_wall_007_Diffuse.jpg
- [concrete_wall_007_rough_1k.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_wall_007/concrete_wall_007_rough_1k.jpg) → concrete_wall_007_Rough.jpg
- [concrete_wall_007_nor_gl_1k.jpg](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_wall_007/concrete_wall_007_nor_gl_1k.jpg) → concrete_wall_007_nor_gl.jpg


## 4.1 追加记录

黄金时刻的散射材质扩展自 [Three.js r180 Sky](https://github.com/mrdoob/three.js/blob/r180/examples/jsm/objects/Sky.js)，沿用 MIT 许可（Three-LICENSE.txt）。程序天空、云层、波场和新增建筑部件由本工程生成。未加入外部晚霞照片、商业模型、付费服务或新运行时依赖。
