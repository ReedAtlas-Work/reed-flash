# 苇间一闪 · Reed Flash

一只翠鸟离开枝头，点水后掠向右岸。试试停在“最深”，再按五下右键。喙尖已经回到了水面，第一道水纹还留在身后。

![六帧对照](atlas.png)

## 运行

把本目录完整取出，使用近期桌面 Chrome 双击 index.html。无需构建、服务器、账号、插件或联网。网页运行只需 index.html 与 motion.js 同目录。手机若不支持打开本地网页，可把同一目录放在普通静态站点，浏览器打开 index.html。无音轨。打开后按“点水”停在 F110，然后点“最深”看 F114，再点“出水”看 F119。普通模式自动播放，系统减少动效时等待手动播放。勾选减少动效会立即暂停，该选择仅当前页面有效。

## 出题和查验

1. [两轮模拟委托](BRIEF.md) 和 [分镜草图](board.svg)、[鸟的分层原画](fisher.svg)、[16 点飞行轨迹](flight.json) 是提供给解题者的全部输入。草图用于构图，非比例尺。
2. [参考网页](index.html) 内有控件、插画外框、时钟和输入副本。[运动与绘图](motion.js) 先按帧号计算姿态，再用静态景层夹住动态 SVG。刷新率不会改变帧与姿态的对应。预览与离线导帧共享取样器。包装时将原画与 JSON 内嵌到页面，以便直接从本地文件打开。改动输入时也要同步内嵌副本，check.cjs 会检查一致性。
3. [评分表](RUBRIC.md) 含视觉 5 项、功能 7 项和定量 5 项。atlas.png 为参考成品的六个画面，程序不加载它。
4. 核验工具与实测结果见下。SHA256SUMS.txt 覆盖自身之外的全部文件。

## 如何复验

在本目录运行 node check.cjs，推荐 Node 22 以上，不需额外包。更深入的三项测试选做。xmlcheck.py 需要 Python 3 与 Node，会在内存中读取 frames.cjs 输出的全周期 SVG。body.cjs 需要 sharp，为轮廓测试单独去掉喙，再查未裁切身体的底边。browser.cjs 需要 Playwright 和本机 Chrome，使用临时隔离环境、关闭网络，模拟鼠标、触屏、键盘和减少动效偏好。后两项只引用本机测试库，不随作品分发，页面也不依赖它们。

下列是 Windows x64 上在项目根目录实测的命令与输出。Python 命令名省略本机解释器绝对路径，测试库通过本地模块搜索路径提供。390 和 320 是模拟触屏视口，未在实体手机上跑。自动检查不取代评分表里的目视复核。

```text
node --version
v25.9.0
python --version
Python 3.12.14
node check.cjs
PASS keys=16 frames=240 periodPairs=240 samples=2400 below=89 active=799 peak=12 paths=18
F114 first ring {
  x: 482,
  y: 346,
  radius: 11.968253968253968,
  opacity: 0.1855654356946739
}
python xmlcheck.py
PASS 240 SVG documents, unique IDs, local hrefs, 2 input drawings
node -e "console.log(require('sharp').versions.sharp,require('playwright/package.json').version)"
0.35.5 1.62.1
node body.cjs
{ maxY: 341, frame: 113 }
node browser.cjs
Chrome 157.0.8103.79
PASS width=1280 touch=false fit reduced start step wrap seek arrows pixels slow pause loop auto local
PASS width=390 touch=true fit reduced start step wrap seek arrows pixels slow pause loop auto local
PASS width=320 touch=true fit reduced start step wrap seek arrows pixels slow pause loop auto local
PASS width=768 touch=false fit reduced start step wrap seek arrows pixels slow pause loop auto local
```

## 来源与授权

ReedAtlas AI 按虚构展馆布展与试讲场景创作本题。手绘指矢量插画风格。轨迹是教学演示数据，未采集真实动物测量或第三方委托记录。题面、分镜路径、鸟身与羽纹、轨迹参数、背景笔触、伪随机纹理、界面、动画与全部核验代码均为本题所写。关键帧图取自本题运行画面。未附第三方图片、字库、音频或外部库。文字按设备已有字体显示。测试用 Node、Python、Chrome、sharp 和 Playwright 未随件分发。

就本目录原创内容及可授予的权利，允许客户与其授权使用者复制、存储、分析、标注、编辑、改写、加工、制作衍生题目、用于商业和非商业 AI 模型训练、验证与评测，并允许为这些用途向合作方提供副本。无额外素材费。
