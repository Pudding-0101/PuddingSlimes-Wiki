# 史莱姆扩展包 · Slime Expansion Pack

《缺氧》模组 0.8.7 网页百科，收录 361 个条目。新内容包括储酒桶的自动出酒与连续陈化、培养皿的养殖工作优先级、闪电史莱姆放电和皇室重逢演示。正文可切换中文、英文或中英对照。部分条目包含剧情线索。

[打开百科](https://pudding-0101.github.io/PuddingSlimes-Wiki/) · [备用入口](https://pudding-slimes-codex.coymimosa8.chatgpt.site/) · [Steam 创意工坊](https://steamcommunity.com/sharedfiles/filedetails/?id=3860300081)

[模组源码 · GitHub](https://github.com/Pudding-0101/PuddingSlimes)

## 查找内容

- [泡泡史莱姆](https://pudding-0101.github.io/PuddingSlimes-Wiki/#BubbleSlime) · [泡泡史莱姆蛋](https://pudding-0101.github.io/PuddingSlimes-Wiki/#BubbleSlimeCrystal) · [泡沫凝胶](https://pudding-0101.github.io/PuddingSlimes-Wiki/#FoamGel) · [藻类光合反应器](https://pudding-0101.github.io/PuddingSlimes-Wiki/#AlgaeReactor)

- [星际传送门](https://pudding-0101.github.io/PuddingSlimes-Wiki/#StarGate) · [星际物流通道](https://pudding-0101.github.io/PuddingSlimes-Wiki/#StarFreight) · [爆震发电](https://pudding-0101.github.io/PuddingSlimes-Wiki/#BlastPower)

- [富钛星残骸](https://pudding-0101.github.io/PuddingSlimes-Wiki/#TitaniumRemnant) 收录实验室救援、两张蓝图及前往凝露星碎片和霜脊星的路线。
- [打印舱补给](https://pudding-0101.github.io/PuddingSlimes-Wiki/supplies.html) 可以按开局、周期和研究进度筛选。符合条件的物品仍需抽中。
- [酒单与报价](https://pudding-0101.github.io/PuddingSlimes-Wiki/#winehub)、[无限贸易站](https://pudding-0101.github.io/PuddingSlimes-Wiki/#TradeStation)和[相变速查](https://pudding-0101.github.io/PuddingSlimes-Wiki/#phases)可直接跳转到相关物品、工艺和设备。
- [动作图鉴](https://pudding-0101.github.io/PuddingSlimes-Wiki/#motion)收录 79 套角色、晶体和物品动画，另有皇室重逢双人演示。建筑条目另有工作帧预览。

## 浏览与分享

用条目名称或配方原料搜索，打开条目后复制地址栏链接即可分享。页面按 **0.8.7** 整理，后续版本的内容可能尚未收录。

首次打开时，浏览器首选语言为中文的用户看到中文，其他用户看到英文。四个页面都可切换中英文，百科首页还提供中英对照。手动选择会保存在本浏览器。分享链接可用 `?lang=0` 指定中文、`?lang=1` 指定英文，首页还可用 `?lang=2` 指定中英对照。打开链接不会覆盖已保存的偏好。

右上角可切换亮色与暗色主题。首次打开时跟随系统设置，浏览器允许时会记住你的选择。即使浏览器禁用本地存储，百科与内嵌动作图鉴也会在当前页面内同步切换。

[单独打开动作图鉴](https://pudding-0101.github.io/PuddingSlimes-Wiki/motion.html) 后，可在史莱姆与物品之间切换。选择角色后，可按其生长阶段查看成体、幼崽、蛋或晶体动作，调整播放速度或转身。按钮、滑块和下拉列表获得焦点时，保留各自的键盘操作。快捷栏只列出当前品种和阶段适用的动作，完整片段可在下拉列表中查看。动作仅供预览，寻路和交互以游戏内表现为准。

## 离线查阅

[下载 ZIP](https://github.com/Pudding-0101/PuddingSlimes-Wiki/archive/refs/heads/main.zip) 后完整解压，保留文件名和相对位置，用新版 Chrome 或 Edge 打开 index.html。无需启动游戏。按 Enter 或空格放大已聚焦的插图，按 Esc 关闭。动作页在焦点离开控件后，可用空格暂停、左右方向键逐帧查看。

## 文件与贡献

本仓库是静态站点。GitHub Pages 从 `main` 根目录发布，请保留 `.nojekyll`。离线 ZIP 对应下载时的主分支。若浏览器限制本地文件加载，可在解压目录运行 `python -m http.server 8000 --bind 127.0.0.1`，再打开 [本地预览](http://127.0.0.1:8000/)。

| 文件 | 用途 |
| --- | --- |
| `index.html` | 百科正文、分类、搜索与语言切换 |
| `motion.html` | 动作图鉴与逐帧预览 |
| `lightning.html` | 成年闪电史莱姆的引雷针放电演示，离线使用时保留在动作图鉴同一目录 |
| `supplies.html` | 打印舱补给筛选 |
| `assets/encyclopedia/*.png` | 百科与补给页共用的插图、图标和贴图 |
| `assets/motion/banks/*.bin.js` | 动作图鉴的压缩动画数据（79 份独立动画及 1 份皇室双人动画） |
| `assets/motion/stages/*.png` | 动作图鉴的角色与物品精灵图（含皇室双人动画共 80 套） |
| `assets/buildings/*.building.js` | 建筑工作帧数据（25 份） |
| `assets/theme.css`、`assets/theme.js` | 百科、补给与动作图鉴的主题样式与切换逻辑 |
| `assets/language.js` | 四个页面共用的语言选择与偏好保存逻辑 |
| `data/supplies.json`、`data/supplies.csv` | 打印舱补给的原始数据与可下载表格 |

素材统一收在 `assets/`，补给数据以 `data/` 为准。更新补给数据时，请将两份文件原样复制到仓库根目录，保持旧版 [JSON](supplies.json) 和 [CSV](supplies.csv) 下载链接可用。

欢迎通过 [Pull Request](https://github.com/Pudding-0101/PuddingSlimes-Wiki/pulls) 提交勘误或改进。请注明适用的模组版本、条目链接和核对方式。修改页面时，请检查在线与离线打开、语言切换和旧链接。用 `node --test tests/language.test.cjs` 可检查语言偏好与版权链接。资源文件名区分大小写，改名时请同步更新引用。

## 版权与许可

© 2026 布丁及 PuddingSlimes 贡献者。

- 网页结构、样式和程序逻辑采用 [MPL-2.0](LICENSE)。
- [原创素材、百科内容和受保护的数据编排](LICENSE_ASSETS.md)采用 [CC BY-NC-SA 4.0](LICENSES/CC-BY-NC-SA-4.0.txt)。分享时须署名、标明修改，改编后分享须遵守相同方式共享条款。未经另行许可不得商用。

`*.bin.js` 和 `*.building.js` 内的动画与工作帧数据按素材授权。单项事实、Klei 及其他第三方内容的处理见[许可范围与来源说明](NOTICE.md)。

## English

[Browse in English](https://pudding-0101.github.io/PuddingSlimes-Wiki/?lang=1) or open the [care package planner](https://pudding-0101.github.io/PuddingSlimes-Wiki/supplies.html?lang=1). The 0.8.7 guide covers continuous wine aging and Culture Dish priorities. The animation gallery includes lightning discharge and the royal reunion. Story and unlock details may contain spoilers.

For offline use, extract the entire ZIP and open index.html in a recent version of Chrome or Edge. Keep `index.html`, `motion.html`, `lightning.html`, `supplies.html`, `assets/`, and `data/` together. The wiki starts in Chinese if your browser’s preferred language is Chinese and in English otherwise. All four pages remember your manual choice of Chinese or English. The main wiki also offers a bilingual view. Use `?lang=0` for Chinese, `?lang=1` for English or `?lang=2` on the main wiki for both. Shared links leave your saved choice intact. The theme button in the top corner switches between light and dark; the first visit follows your system preference, and your choice is remembered in this browser. On the animation page, use Space to pause and the left and right keys to step through frames when focus is outside the controls.

The embedded gallery and the guide can switch themes together even when storage is disabled. Keep the root copies of `supplies.json` and `supplies.csv` identical to the files in `data/` for existing download links.

### Licensing

© 2026 Pudding and PuddingSlimes contributors. The site code is licensed under [MPL-2.0](LICENSE). [Original artwork, animations, text, translations and protected data selection or arrangement](LICENSE_ASSETS.md) are licensed under [CC BY-NC-SA 4.0](LICENSES/CC-BY-NC-SA-4.0.txt). This includes animation data packaged as JavaScript. See [NOTICE](NOTICE.md) for scope and third-party rights.

模组作者为布丁。感谢 nonentity303 在 [PR #1](https://github.com/Pudding-0101/PuddingSlimes-Wiki/pull/1) 中提供的离线缩略图、键盘操作和无障碍改进建议，以及在 [PR #2](https://github.com/Pudding-0101/PuddingSlimes-Wiki/pull/2) 中整理资源目录并加入明暗主题。
