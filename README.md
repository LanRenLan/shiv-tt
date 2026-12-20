# Remco Evenepoel · S-Works Shiv TT XS

[**打开交互式 3D 模型 ↗**](https://lanrenlan.github.io/shiv-tt/) · [查看测量基准与参考资料](#测量基准与参考资料) · [在本地查看](#在本地查看)

[Explore the 3D bike](https://lanrenlan.github.io/shiv-tt/) · An independent reconstruction of Remco Evenepoel’s time trial bike from Stage 2 of the 2026 UAE Tour. Drag to rotate, scroll to zoom and double-click a component to inspect it. The first visit downloads about 686 MB.

这台车以雷姆科·艾菲内普尔在 2026 年环阿联酋第二赛段使用的计时车为原型。模型以 Specialized 公布的 XS 码几何为基准，结合比赛画面和器材照片复原车架、定制休息把、坐垫、传动及涂装。

**首次打开约需下载 686 MB**，建议使用电脑、稳定的网络和支持 WebGL 2 的现代浏览器。完整模型加载后可以直接在页面中检查零件、测距或下载 GLB。手机内存不足时，浏览器可能会中断加载。

## 从三个角度看车

- **看休息把**　选「休息把」，切到「俯视」看两臂之间的间距，再从「正面」看肘托与握把的相对位置。
- **量装车尺寸**　从「选择基准尺寸」查看预设读数，或选「量两点」。选中第一点后可以旋转模型，再选背面的第二点。测量时会自动切换到正交投影。
- **看车架曲面**　打开「曲面检查」，选择「反射条纹」，调整光带方向，观察头管、前叉和下管交界处的线条。选「恢复涂装」返回正常显示。

| 操作 | 方法 |
| --- | --- |
| 旋转、缩放、平移 | 拖动旋转，滚轮或双指缩放，右键拖动或双指平移 |
| 查看一个零件 | 单击选中，双击放大，选「单独看」隔离零件 |
| 查看遮挡处 | 选「隐藏零件」，完成后点「重置隐藏」 |
| 导出 | 「下载测量表」保存 CSV，「下载整车 GLB」保存完整模型 |

## 测量基准与参考资料

网页读数使用毫米，GLB 使用米，原点位于后轮轴心。导入其他软件后，可用前后轴心距离 **972 mm** 核对比例。坐垫和肘垫均按未受压状态测量。

| 依据 | 在模型中的用途 |
| --- | --- |
| [Specialized 官方几何表](https://www.specialized.com/us/en/s-works-shiv-tt-disc-module-fact-11r-carbon/p/4221549) | XS 车架基准，轴距 972 mm、堆高 485 mm、前伸 378 mm、五通下沉 70 mm |
| [器材报道](https://bici.pro/tecnica/tech-pro/evenepoel-bici-crono-non-estrema-carta-vincente/) · [实车视频](https://www.youtube.com/watch?v=9EW9ecb6ZeE&t=283s) | 车架选码、驾驶舱外形与装车位置参考 |
| [Shimano PD-R9100](https://ride.shimano.com/products/pd-r9100) · [Garmin Edge 550](https://www.garmin.com/nl-NL/blog/verschillen-edge550-edge850/) | 脚踏与码表尺寸参考 |

本项目是独立复原。定制件的截面、安装位置和部分尺寸由影像估算，页面读数描述的是模型本身。用于 CFD 前，需另行核对骑手姿态、几何封闭性和计算网格。

## 在本地查看

安装 Git 和 Python 3 后，在终端运行以下命令。仓库已包含网页所需资源，无需安装 Blender。

~~~sh
git clone --depth 1 https://github.com/LanRenLan/shiv-tt.git
cd shiv-tt
python -m http.server 8765 --bind 127.0.0.1
~~~

打开 [本地查看器](http://127.0.0.1:8765/)，结束时按 Ctrl+C。请通过 HTTP 访问，直接双击 index.html 可能导致浏览器拦截分片请求。

## 模型数据 · v12.6

整车包含 **996 个零件、353 个材质和 120 张 PNG 贴图**。查看器根据 manifest.json 读取 49 个二进制分片，由 restore.js 还原为一个 GLB。分片按数据类型组织，单个分片无法作为独立零件打开。

| 项目 | 数值 |
| --- | ---: |
| 分片总大小 | 668,985,929 字节 |
| 还原后的 GLB | 965,181,384 字节 |

还原结果已与原始网页中的 GLB 逐字节比对。下载后可用下列 SHA-256 校验文件。

~~~text
8de280bb2e658501b0c144e0a7ef210f30ad3b560c8ac1ad96776d2e60d2dcf8
~~~

如果发现尺寸或外形偏差，欢迎在 [Issues](https://github.com/LanRenLan/shiv-tt/issues) 附上零件名称、观察角度、比赛日期及实车照片或视频时间点。
