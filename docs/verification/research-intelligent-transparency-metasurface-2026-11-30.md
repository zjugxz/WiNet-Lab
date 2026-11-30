# Advanced Materials 智能透明超表面 Research 录入

日期：2026-11-30（Asia/Shanghai）。用户明确要求将`Acoustic-Electromagnetic Information Sensing and Security Protection via Intelligent Transparency Metasurfaces`加入Research页Bits Meet Physics板块。功能最初仅本地实现；用户随后授权将今天的完整批次推送GitHub。技术验证和发布均不记为用户验收。

## 内容与边界

- 书目复用已核验的Publications记录p77：Advanced Materials，2026，DOI `10.1002/adma.75743`，并复用现有Wiley Text/BibTeX/RIS Cite。Crossref/DOI核验依据见[原记录](home-publication-p77-2026-11-30.md)。
- 卡片ID为`intelligent-transparency-metasurfaces`，位于Bits Meet Physics源数据首位；因提供Demo，页面稳定排序后仍为该方向第一张卡片。
- 一句话简介仅按论文题名概括，不补造摘要结论。
- 未找到或收到PDF，因此不创建`paper.pdf`，Paper显示不可下载的coming soon；本次授权不恢复任何历史受限PDF。

## 媒体

`resources/display`和`resources/demo`中的`1.mp4`均为18,412,995字节，SHA-256均为`47607980c4fb3c964c6ee02c712f1879751a609481c06ab5d911de2447818775`。网站Demo为原字节副本，哈希一致。原resources保持Git忽略且未修改。

网页预览取原片前15秒，保持960×512画面，转换为H.264/AAC、faststart、总码率714 kb/s，1,340,317字节，SHA-256为`556d299d7b8e7582f9f2387068fc599321a573fb0e318d259dff3febc29ac616`。封面取预览5秒处，43,771字节，SHA-256为`50dcf10b321cc2a1d5559bad081bcb9d83abd4f28631cf14124483b7bb31bd18`。首次实现曾使用126.24秒完整预览，后缩至30秒；媒体回归发现较长片段会让现有串行缓冲策略阻塞同排第二段超过30秒，因此最终采用15秒短预览，完整原片继续由Demo下载提供。

## 验证

- JSON与schema通过；Astro检查59个文件，0错误、0警告、0提示。根路径及`/WiNet-Lab/`均成功构建24个页面，Research静态导出5篇×3格式Cite。
- `check-research-downloads.mjs`两种base通过：新卡片为Bits Meet Physics首项，5条刊会/年份、5个Paper coming soon（4篇投稿论文及p77无本地PDF）、8段视频、12项Paper/Demo下载文件名及字节一致，既有受限PDF URL继续404，320/390/768/1440px无横向溢出。
- `check-research-citations.mjs`两种base通过：5篇×Text/BibTeX/RIS的书目交叉核对、查看、复制、下载、HTTP、键盘、无JavaScript回退、四种宽度与axe均通过；校验现兼容p77的文章号`e75743`。
- `check-media-performance.mjs`两种base通过：manifest哈希、faststart、首排仅两段请求、自动播放/循环、离屏暂停恢复、手动暂停、手机及无JavaScript回退均正常。测试发现小文件可能在最终`progress`事件前完成缓存，播放器队列因此增加`canplaythrough`和`suspend`更新信号；修复后新预览与同排第二段均正常起播。
- `check-base.mjs`通过`/WiNet-Lab/`全站导航、资源、76条Publications及零失败请求。Home回归断言已按用户当天采用的`IEEE TMC`缩写同步，既有17项Playwright回归现为17/17通过。
- 本地`http://127.0.0.1:4321/research/`实际页面核对完成。1440px及390px首卡截图确认视频、长题名、Advanced Materials 2026、简介及三个控件无重叠；封面和15秒预览正常解码播放。

当前为本地技术完成，尚未获得用户验收或本轮GitHub推送授权。

2026-11-30稍后，用户明确授权将今天的全部改动推送GitHub；本卡片已纳入该发布批次。发布状态见[release-2026-11-30.md](release-2026-11-30.md)，技术发布仍不等于用户验收。
