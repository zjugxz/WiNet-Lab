# Gallery 缩略图尺寸统一

日期：2026-11-30（Asia/Shanghai）。用户指出2026 Group photo的第二张竖图尺寸与其他图片不一致，要求修复。功能最初仅本地实现；用户随后授权将今天的完整批次推送GitHub。技术验证和发布均不记为用户验收。

## 实现与边界

- 根因是Gallery此前让图片按自然比例`height:auto`展示；`photo-2.webp`为960×1280竖图，其余四张均为1280×960横图，因此第二张在同宽列中明显更高。
- 所有缩略图改用统一4:3媒体区域；图片采用`width/height: 100%`和`object-fit: contain`。横图正常铺满，竖图完整居中并保留两侧留白，不拉伸、不裁切。
- 不修改五张WebP、`gallery.json`、照片顺序、桌面三列、手机自适应列或静态不可点击行为。
- `scripts/check-gallery.mjs`改为验证五个媒体区域宽高完全一致、渲染比例为4:3且`object-fit`为`contain`，继续核对自然尺寸属性、资源路径、无障碍和无溢出。

## 验证

- Astro检查59个文件，0错误、0警告、0提示；根路径与`/WiNet-Lab/`均成功构建24个页面。
- `scripts/check-gallery.mjs`在两种base均通过：5张WebP完整加载、自然尺寸属性准确、2026三张顺序不变、五个实际渲染盒子宽高完全一致且为4:3、`object-fit: contain`、静态不可点击、axe零违规、320/390/760/1440px无横向溢出、零失败请求。
- `tests/home.spec.ts`的全导航与已实现页面回归通过；`scripts/check-base.mjs`通过`/WiNet-Lab/`页面、样式、图片、76条Publications、筛选和手机菜单检查，零失败请求。
- 目视核对`.tools/gallery-root-1440.png`和`.tools/gallery-root-390.png`：第二张竖图与同组横图外框尺寸一致，照片完整居中、无拉伸/裁切；后续分组位置正常，桌面三列与手机两列均无重叠。

当前为本地技术完成，尚未获得用户验收或本轮GitHub推送授权。

2026-11-30稍后，用户明确授权将今天的全部改动推送GitHub；本修复已纳入该发布批次。发布状态见[release-2026-11-30.md](release-2026-11-30.md)，技术发布仍不等于用户验收。
