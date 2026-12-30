# 帝国大厦周边的建筑样本

数据来自 City of New York, Office of Technology and Innovation (OTI) 的 Building Footprints，2026-12-30 提取。纽约市 [Open Data 目录 5zhs-2jue](https://data.cityofnewyork.us/City-Government/BUILDING/5zhs-2jue) 列出数据集和发布机构。本次 Socrata 数据接口返回 403，实际数据通过[市政府元数据](https://github.com/CityOfNewYork/nyc-geo-metadata/blob/main/Metadata/Metadata_BuildingFootprints.md)列出的 [NYCMaps 官方 REST 服务](https://services6.arcgis.com/yG5s3afENB5iO9fj/arcgis/rest/services/BUILDING_view/FeatureServer/0) 提取。ArcGIS 项目 ID 为 870bf69e8a8044aea4488e564c0b4010。没有下载全城数据。

[复现局部查询](https://services6.arcgis.com/yG5s3afENB5iO9fj/arcgis/rest/services/BUILDING_view/FeatureServer/0/query?where=FEATURE_CODE%3D2100%20AND%20HEIGHT_ROOF%3E0&geometry=-73.987,40.747,-73.984,40.7496&geometryType=esriGeometryEnvelope&inSR=4326&outSR=4326&outFields=DOITT_ID,BIN,HEIGHT_ROOF,GEOM_SOURCE&resultRecordCount=350&f=geojson)。WGS84 范围为西经 73.987 至 73.984 度、北纬 40.747 至 40.7496 度。筛选 FEATURE_CODE 为 2100、HEIGHT_ROOF 大于 0 的建筑，本次共返回 78 条相交记录。选用以下五栋同一街沿的建筑作为比例样本，另记录帝国大厦作为高度参照。服务会更新，重查时数据可能变化。

| DOITT_ID | BIN | 街向宽度 m | 街廓深度 m | 屋顶高度 ft | 换算 m |
|---|---|---:|---:|---:|---:|
| 771026 | 1015847 | 14.25 | 30.18 | 93.62 | 28.54 |
| 1054992 | 1015848 | 7.42 | 30.16 | 58 | 17.68 |
| 821409 | 1015849 | 22.67 | 30.95 | 150.95 | 46.01 |
| 712902 | 1015850 | 15.08 | 26.88 | 150.47 | 45.86 |
| 89691 | 1015851 | 7.94 | 24.21 | 61.94 | 18.88 |
| 778052 | 1015862 | 149.02 | 58.37 | 1238.79032716 | 377.58 |

HEIGHT_ROOF 是离地屋顶高度，英尺值乘 0.3048。零和空值不代表实测高度，已排除。塔尖和天线高度不能从该字段推出。轮廓代表俯视外周，无法据此确定各层退台和内部结构。编号 1054992 的轮廓来自人工整理，其他五项为摄影测量。GEOM_SOURCE 仅说明轮廓来源。

district.js 把经纬度换算成近似局部米制坐标。每度经度取 84,455 米，每度纬度取 111,049 米，按 28.9° 街向旋转。x 沿街向东南，z 向西南。各建筑中心相对第一栋的左前包围框角，ring 是相对其各自包围框中心的无闭合重复点外轮廓。小数保留两位以方便计算，不代表厘米级精度。沙盘可调整尺度、朝向、间距和位置。门窗、立面、层数、退台与灯光均属艺术处理。

依据 [NYC Open Data FAQ](https://www.nyc.gov/opendata/get-started/FAQs) 与 [NYC Open Data 公共政策](https://cityofnewyork.github.io/opendatatsm/publicpolicies.html)，公开数据可自由复用，遵循 [NYC Open Data 条款](https://data.cityofnewyork.us/stories/s/Terms-of-Use/k9k7-3cje) 和 [NYC.gov 条款](https://www.nyc.gov/main/terms-of-use)。纽约市不保证数据准确、完整或适合特定用途。本作独立制作，未经市政府背书。此许可说明仅限于纽约市开放数据。
