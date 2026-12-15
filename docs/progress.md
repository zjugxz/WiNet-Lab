# 当前进度

更新时间：2026-12-15（Asia/Shanghai）。

## 2026-12-15 DATACUBE 与 FluxRelay 录用更新

用户确认更新首页 News 和 Publications。验收检查覆盖两条 2026 年 12 月录用消息、2027 年分组中的两条论文记录、作者顺序、会议名称与年份。录用和书目信息来自用户提供的资料。两条记录等待正式出版链接与引用资料，DATACUBE 的未列名作者以 `et al.` 表示。

Astro 检查 59 个文件，零诊断。根路径和 `/WiNet-Lab/` 各构建 24 页，17 项 Playwright 测试全部通过，覆盖 2027 年筛选和两页文案。子路径检查通过，现有 75 条 Cite 的三种格式在两种路径均通过专项。4321 本地预览两页均返回 200 并显示新内容。代码与文档随本次本地 Git 提交保存，待用户查看。

用户随后授权推送 GitHub。功能提交 `058c9b4` 已通过 GitHub API 快进至 `zjugxz/WiNet-Lab` 的 `main`，提交哈希与本地一致。构建及部署均成功。线上首页与 Publications 均返回 200，已核对两条录用消息、2027 年分组和两篇完整题名，待用户查看。[GitHub Actions 运行记录](https://github.com/zjugxz/WiNet-Lab/actions/runs/49469332768)

## 当前任务：2026-11-30 今日改动已发布（待用户确认）

用户明确授权的今日批次已推送`zjugxz/WiNet-Lab`的`main`：Home新News与`IEEE TMC`缩写、p77 Advanced Materials Publication/Cite、CAST博士生专项计划英文名称、Research智能透明超表面卡片/媒体/Cite，以及Gallery第二张Group photo尺寸统一。9月遗留的`docs/github-hosting.md`、`.zcodeignore`和个人主页审计文档未纳入，受限PDF和原始`resources/`未公开。本地整树验证通过；Actions [46389141176](https://github.com/zjugxz/WiNet-Lab/actions/runs/46389141176) success。线上Home、Publications、Research、Gallery、p77两处Cite、预览与完整Demo哈希、手机无溢出及5个无PDF地址404均通过。发布详情见[发布记录](verification/release-2026-11-30.md)；等待用户线上查看，技术发布不记为用户验收。

## 当前任务：Gallery 第二张 Group photo 尺寸修复（本地完成，待用户确认）

用户反馈2026 Group photo第二张竖图尺寸与其他图片不一致。Gallery缩略图现统一为4:3媒体区域，图片使用`object-fit: contain`，因此竖图完整居中且不再撑高网格，不拉伸、不裁切；五张公开WebP、数据顺序和静态展示方式均未改变。验证结果见[专项记录](verification/gallery-uniform-photo-size-2026-11-30.md)。仅本地实现，未推送，等待用户查看确认。

## 当前任务：Advanced Materials 智能透明超表面加入 Research（本地完成，待用户确认）

用户要求将`Acoustic-Electromagnetic Information Sensing and Security Protection via Intelligent Transparency Metasurfaces`加入Bits Meet Physics。已新增为该方向首张卡片，显示Advanced Materials 2026并复用p77的Text/BibTeX/RIS Cite；原始2分06秒Demo逐字节公开，另生成960×512、15秒、714 kb/s、faststart的轻量预览和封面。较长预览会阻塞同排第二段视频，媒体回归发现后改为短预览，完整内容仍由Demo提供。没有本地PDF，Paper保持coming soon且未生成文件。Research现为9篇、8段视频、5个已发表Cite及12项下载。验证结果见[专项记录](verification/research-intelligent-transparency-metasurface-2026-11-30.md)。仅本地实现，未推送，等待用户查看确认。

## 当前任务：张子康照片更新（2026-11-05，已发布，待用户确认）

用户提供 `resources/people/Zikang Zhang_PhD/1.jpg`，要求更新 People 照片并推送远程。已生成 642×960 WebP 并更新脚本映射；Astro 检查、根路径和 Pages 子路径构建与 People 专项检查通过，桌面/手机卡片、弹窗和详情页验证通过。照片提交 `2816a12` 已推送 main，Actions #41970253465 success，线上照片 SHA-256 与本地一致。原始照片保留在 Git 忽略目录；详情见[专项记录](verification/zikang-photo-2026-11-05.md)。等待用户查看确认，技术验证不等于用户验收。

## 当前任务：Gallery 新增两张 2026 年照片（2026-10-20，已发布，待用户验收）

用户将两张照片放入 `resources/Gallery/2026/`，要求更新网站。已加入现有 2026 Gallery 分组，保留静态三列和等比例展示；原始 JPG 未公开。五张照片正常加载，竖图完整显示；Astro检查、两种 base 构建、Gallery 专项及子路径全站检查通过，桌面/手机截图已目视核对。导航回归9项断言均通过，但Playwright测试服务器未自行退出，已手动结束。用户于2026-10-20授权上传；`b3d466c` 已推送 main，Actions #39396711238 success，线上 Gallery 200且两张新图哈希与本地一致。详见[Gallery 新照片](verification/gallery-photos-2026-10-20.md)。等待用户访问确认，不记为用户验收。

## 当前任务：旧个人主页根地址跳转已发布（2026-09-23，待用户确认）

用户授权停用 `https://zjugxz.github.io/` 的旧个人主页，并让访问者自动跳转到已上线的新主页 `https://zjugxz.github.io/xiuzhen-guo-homepage/`。已在独立仓库 `zjugxz/zjugxz.github.io` 保留旧源码与完整历史，仅将 Pages 发布目录改为极简静态跳转站；根页及自定义404均包含 canonical、meta refresh、JavaScript `location.replace` 和可点击后备链接，查询参数与锚点会保留。功能提交 `1b0bebc` 已从旧提交 `9f6644a` 普通快进推送到 `master`；Deploy site #185 与 GitHub Pages build #148 均 success，`gh-pages` 部署提交为 `cc53edb`且仅含 `.nojekyll`、`index.html`、`404.html`。

线上真实 Chromium 已验证桌面/手机根地址均落到新主页且标题为 Xiuzhen Guo、无失败资源或错误响应；不存在的旧子路径也经自定义404跳转，并保留测试查询参数和锚点。测试期间 GitHub 链路偶发 `ERR_CONNECTION_RESET`，重试后通过，属于已知网络波动而非跳转逻辑错误。GitHub Pages 仍是客户端跳转，不是服务器端 301/302。详见[发布与验证记录](verification/personal-homepage-root-redirect-2026-09-23.md)。技术发布完成，等待用户实际访问确认。

## 当前任务：老师个人主页链接更新（2026-09-23，待用户确认）

用户指定即将上线的新主页`https://zjugxz.github.io/xiuzhen-guo-homepage/`，要求替换网站内三个老师主页入口。已更新首页About段落中的`Dr. Xiuzhen Guo`文字链接，以及People数据中的PI `website`字段；后者由People页PI卡片图标和`/people/xiuzhen-guo/`详情页Website按钮共同使用。旧主页根地址不再作为老师主页链接；Google Scholar、邮箱和其他链接不变。验证：Astro检查59文件零错误/警告/提示；根路径与`/WiNet-Lab/`各构建24页；17项回归全部通过；People专项两种base均通过18卡片/18详情页；子路径检查确认首页新链接且无失败请求。用户随后授权推送；提交`2fbdc16`已推送main，Actions #23成功，线上首页、People页与PI详情页各有一个新主页链接且旧根主页链接均为零。详见[验证记录](verification/pi-homepage-link-2026-09-23.md)。等待用户查看确认。

## 当前任务：浏览器标签图标已发布（2026-09-23，待用户确认）

用户反馈浏览器标签栏仍显示默认地球图标。已将现有WiNet绿色W波形与橙色信号点原样提取为`public/favicon.svg`，通过共享`SiteLayout.astro`接入全部页面，并使用`assetPath()`兼容本地根路径和GitHub Pages的`/WiNet-Lab/`子路径。验证：Astro检查59文件零错误/警告/提示；两种base各构建24页；17项Playwright回归全部通过；子路径浏览器检查确认favicon URL正确且无失败请求；256×256栅格化结果目视正常。用户随后授权推送；功能提交`95431d7`已推送main，Actions #20成功，线上People页已引用`/WiNet-Lab/favicon.svg`且图标返回HTTP 200与`image/svg+xml`。用户进一步澄清只有People路由仍显示默认图标；核查确认六个路由共享同一head、People无覆盖逻辑且线上资源正常，原因是该页面在发布前留下的路由级favicon空缓存。修复提交`f7866b4`为图标URL增加版本参数并已推送main，Actions #21成功；线上People页现引用`/WiNet-Lab/favicon.svg?v=20260923`，页面与版本化图标均返回HTTP 200，可强制浏览器重新获取。详见[验证记录](verification/favicon-2026-09-23.md)。等待用户查看确认。

## 当前任务：老师个人主页参考站全量审计完成（2026-09-23，待用户确认）

用户要求仿照 `https://marsyang.site/` 一比一复刻老师个人主页，并先读取所有内容、验证全部功能和按钮。已完成参考站审计：读取 `sitemap.xml` 的 15 个公开页面（含导航外的 Publications、Patents、Recruit、Portrait、Template、Categories、Tags），统计主要内容（首页 30 条 News、Publications 61 项），盘点 287 个链接实例/127 个唯一第三方目标；实测桌面六项导航、390/320 px 手机菜单点击与键盘开合、手机站内跳转、首页招生说明展开/收起，以及桌面/手机无横向溢出。发现参考站 portrait 子路径图片 404、ClustrMaps 图片失败、8 个正文自链接、空 H1/标题、隐藏页面无导航高亮等缺陷；不会默认复制这些问题。完整证据见[参考站审计](verification/personal-homepage-reference-audit-2026-09-23.md)。本轮未创建个人主页工程、绑定远程、上传代码或启用 Pages；等待用户确认审计与“视觉/有效交互一致、缺陷不复刻”的边界后，再收集老师真实资料并确定页面范围。

## 当前任务：首批Alumni已发布（2026-09-23，用户已确认）

用户确认Alumni继续使用People页既有悬浮窗，并提供首批两位毕业生的共同信息：Chuchuan Ceng与Kaixuan Xie均于2026年3月毕业，研究生期间从事强化学习和边缘计算研究，现任Shopee Algorithm Engineer。两份差异化英文简介已分别保存到原资料目录并录入`people.json`。本地People页现以两张照片卡片展示毕业生；点击后复用固定尺寸悬浮窗，显示`Algorithm Engineer at Shopee`、`Graduated March 2026`与简介，不显示未提供的邮箱、年龄或链接；两条静态详情路由作为无JavaScript回退。原图转换为300×400 WebP（约7KB/5KB），不放大且原资料未改动。

验证：Astro检查59文件零错误/警告/提示；根路径与`/WiNet-Lab/`各构建24页；People专项检查两种base均通过18人物/18详情页、Alumni弹窗、差异简介、无邮箱状态、固定区域、320–1440px溢出与axe；既有17项Playwright回归全部通过。桌面/手机整页及Alumni弹窗截图已目视核对。详见[验证记录](verification/people-alumni-populated-2026-09-23.md)。用户于2026-09-23查看后回复“很好”并要求提交，随后明确授权发送GitHub；功能提交`8176c37`已推送main，Actions #18 success，线上People、两条详情路由和照片哈希核验通过。

## 当前任务：Gallery全量发布完成（2026-09-22 晚，待用户线上查看）

用户授权发布全部本地改动：6个Gallery提交（接口/按年填充/静态倒序/一行三列/等比例缩放）经代理重试推送750911e..4f7190f，Actions 35734616979 success；线上 /gallery/ 三组倒序、照片哈希一致、首页200（证据见发布记录增量节）。待用户查看 https://zjugxz.github.io/WiNet-Lab/gallery/ 并反馈。

## 历史：Gallery静态展示改版（2026-09-22 晚，已随本次发布上线）

应用户指示移除灯箱悬浮窗（照片统一4:3尺寸静态展示、无可点击元素），分组改为年份倒序（页面渲染时按date降序稳定排序，数据同步2026→2024）。check-gallery重写为静态断言（倒序/统一尺寸/无控件/axe/溢出），home.spec同步。验证全过（零错误、22页两种base、17项测试、截图目视）。本地提交未推送；照片填充与本改版一并等待发布指示。前一轮首批填充记录见[Gallery记录](verification/gallery-2026-09-22.md)。

用户在 resources/gallery/{2024,2025,2026} 各放1张团建照片并要求按年份填充。已完成：sharp压缩输出三张WebP（118–185KB，1280×960）、按图像内容写英文标题与alt（Lab dinner 2024 / Team outing 2025 / Group photo 2026）、新增check-gallery.mjs灯箱全交互检查（两种base通过）、home.spec的Gallery断言更新。全套验证通过（零错误、22页两种base、17项测试、check-base）；页面/灯箱截图目视通过。提交7d6cc77，未推送。等待用户查看 http://127.0.0.1:4321/gallery/ 及发布指示。详见[Gallery记录](verification/gallery-2026-09-22.md)。

## 并行任务：People页Alumni接口（2026-09-22，本地完成，等待用户提供资料）

用户要求为People页实现已毕业学生（Alumni）分区，资料后续提供、先实现接口；此指示更新早前"不需要Alumni"的分组范围。已完成：people.json顶层`alumni`数组与zod校验（id/name必填，degree/period/current/note/website可选，id跨全页唯一）；页面新增Alumni分区，空数据显示虚线占位框"Alumni information is coming soon."，有数据时渲染MARS式紧凑文字列表行（**姓名** 学位 （去向）— 课题 （区间）），无照片/弹窗/详情页/年龄邮箱（属在读成员功能）。验证：astro check零错误、两种base 22页构建、check-people两种base（新增空状态断言）、17项测试（People h2断言更新为四组）、4321预览截图目视通过。详见[验证记录](verification/people-alumni-2026-09-22.md)。本地Git提交未push；下一步等待用户提供校友资料填充。

## 历史：Gallery栏目接口实现（2026-09-22 晚，本地完成，未发布，待用户查看）

用户要求新增同级Gallery栏目放置团建图片（参考清华TNS站分组照片墙+点击放大），图片后补、先实现接口。已完成gallery.json数据源（组id/标题/日期/描述/照片id/src/alt，zod校验）、gallery.astro分组4:3缩略图网格、共享native dialog灯箱（大图不裁切、左右/方向键切换、Esc/背景/×关闭、焦点归还）、空状态占位；导航新增Gallery，home.spec导航计数6并断言空状态，check-base路由加Gallery并将链接断言放宽为允许显式外链（首页新闻已引入PI主页外链）。验证：零错误、两种base 22页、17项测试、check-base/check-people通过、截图目视通过。提交bd9fb26，未推送；图片到位后按[Gallery记录](verification/gallery-2026-09-22.md)填充即可。

## 历史：正文链接 + People 链接按钮已发布（2026-09-22 晚，待用户线上查看）

用户要求提交全部本地改动，推送 `8250e20..8e259c1`（5 提交：正文链接标记三提交、People 链接按钮、邮箱复制反馈），Actions `8e259c1` success。线上已核验：首页 Dr. Xiuzhen Guo 绿色下划线粗体链接（16px/700）新标签打开；People 16 邮箱按钮 + PI 网站/Scholar；真实浏览器实测剪贴板复制 `guoxz@zju.edu.cn` 与 copied 状态、无跳转、零错误；受限 PDF 仍 404。详见[发布记录](verification/release-text-links-people-2026-09-22.md)。技术发布不等于验收；待用户线上反馈，学生 website/scholar 信息到货即加字段。

## 历史：People 个人链接按钮（2026-09-22 晚，本地完成，含用户两处修正，已随本次发布上线）

用户参照 MARS Lab（卡片底部纯图标按钮）要求每人网站/邮箱/Google Scholar 三个跳转按钮，暂只提供 PI 信息，两个小决策按推荐执行（无数据不显示该按钮；悬浮窗不加按钮保持尺寸人人一致）。实现：`people.json` 新增可选 `website`/`googleScholar`（http(s) 校验，弃用的 zod .url() 改 regex）；新组件 `PersonLinks.astro`（icons 变体=卡片下方 34px 方形图标按钮，labeled 变体=详情页图标+文字按钮，地球/信封/学士帽 SVG，外链 _blank+noopener，aria-label）；学生卡按钮行在卡片锚点外（嵌套链接非法），PeopleCard 包裹为 people-cell；PI 特色卡简介下方一行；详情页 meta 下方 labeled 行。email 全员必有→16 人人手邮箱按钮，PI 另有网站+Scholar（用户提供的原文网址，Scholar 含 hl=zh-CN 参数原样保留）。

**用户两处修正（同日）**：① 邮箱按钮描述改为 "Email of {name}"；② 点击邮箱按钮改为复制地址并在按钮上反馈（2 秒绿底对勾+Copied 文案，clipboard API 失败时退 execCommand，再失败回退 mailto；mailto href 保留为无 JS 回退）。验证：check-people.mjs 两种 base 授予 clipboard 权限实测复制内容/copied 状态出现与复原/无 mailto 导航/详情页文字换 Copied；astro check 零错误零警告零提示（execCommand 弃用提示经新类型断言消除）；17 项测试；复制态截图目视通过。4321 实测 16 email+1 website+1 scholar。people.json 一并携带并行会话的 PI 简介措辞更新。本地提交未 push，发布另需明确请求；后续学生 website/scholar 信息到了直接加字段即可。

## 历史：正文下划线链接标记（2026-09-22 晚，本地完成，待用户使用反馈）

用户要求"特定文字加下划线、点击跳转其他网址"，确认采用通用标记语法。`EmphasisText.astro` 在 `**加粗**` 基础上新增 `[文字](https://网址)` 链接标记：绿色下划线、悬停下划线加粗、外链新标签打开（rel=noopener noreferrer）、仅 http(s) 白名单（javascript/ftp/相对路径等一律按字面文字，防注入）。链接不改变文字粗细字号；加粗链接用组合语法 `**[文字](网址)**` 或 `[**文字**](网址)`（等效）。生效面：首页 about.paragraphs、news.items[].text 与 Contact 的 introduction/recruitment（contact.astro 改用该组件）。**样式教训**：组件链接类名最初用 `.text-link`，与 global.css 中首页 "Meet the lab" 按钮式链接的既有同名规则冲突（12px/inline-flex/border-bottom 全被继承，用户截图发现字号变小、粗体丢失——原文字在 `**` 内改链接标记后粗体也丢了）；已改为独立 `.inline-link` 类并把数据改用组合语法。夹具检查 `scripts/check-text-links.mjs` 扩展两种组合语法断言（strong 嵌 anchor、700/16px）；验证全过：astro check 零错误、两种 base 21 页、17 项测试、4321 实测 Dr. Xiuzhen Guo = 下划线+绿色+700/16px、"Meet the lab" 12px 按钮样式不变（其间 dev 服务器 HMR 出现模板新类名/样式旧规则的半更新不一致，重启后恢复）。首个实例：About 首段 "Dr. Xiuzhen Guo" 链接 https://zjugxz.github.io（用户指定原文）。写法说明已更新 content-maintenance.md。本地 Git 提交未 push；发布另需明确请求。

## 历史（并行会话）：Publications全条目Cite（2026-09-22，本地完成，待用户查看）

用户要求为Publications页所有已发表论文提供与Research页完全一致的Cite入口（按钮/图标/交互），且逐篇访问论文网站取得真实引用信息。已完成：73条（p01–p75除p03，p03无DOI/URL且审计unconfirmed、与Research页在投论文同篇，不提供入口）×Text/BibTeX/RIS；68条经Crossref DOI内容协商实际抓取（18条差异逐条甄别：7条ACM截断题名、LaTeX/HTML噪声、3条印刷年份、Device新增卷期、专著副标题），p23/p43取USENIX官方BibTeX、p34经CRAD官网（ISTIC DOI）、p37经CCF页面、p70经EWSN官方PDF；中文两条用GB/T 7714样式。复用CitationDialog组件零视觉差异，静态导出219个文件到/publications/citations/，搜索索引剔除弹窗文本保持原行为。验证：astro check零错误、两种base构建、新check-publication-citations.mjs（73×3静态核对+219个HTTP逐字节+抽样弹窗/复制/下载/axe/无JS）、既有17项测试与Research引用/子路径回归全部通过；4321预览实测与截图目视通过。详见[验证记录](verification/publications-cite-2026-09-22.md)。本地Git提交（不含并行会话已发布内容），未push，待用户查看反馈，不记为验收。

## 历史：P0 媒体优化已发布上线（2026-09-22 晚，待用户线上查看）

用户要求发送远程。首次尝试时 github.com 全路由阻断（7890 代理客户端关闭、直连/IPv6 均超时），暂缓并留监视器；16:12 直连恢复后，并行会话将本批 `dcbce97`（诊断文档）、`1f944f4`（P0 实施）与其照片提交 `129c0bd` 一并推送 main（Actions success）。线上已核验：五个新媒体 Content-Length 与本地逐字节一致、四篇受限 PDF 仍 404、真实浏览器端到端——首段立即起播、同排第二段 12s 后放行、下方五段滚动前未加载、零页面错误。详见[发布记录](verification/release-p0-2026-09-22.md)与[实施验证](verification/research-video-p0-2026-09-22.md)。技术发布不等于验收；GIF 式降级后备与 P1（预览去音轨、People 照片降尺寸、词云有损化）仍待用户确认，未实施。

## 历史：P0 媒体带宽优化本地实施（2026-09-22，已随本次发布上线）

用户批准执行 P0（并允许在不够时降级为 GIF 式循环，本轮未触发）。已完成：4 段超预算预览重编码 540p/≤731 kb/s（七段合计 51.3→33.3 MiB，SSIM 0.934–0.989）；research-video.ts 改为单一活跃缓冲队列（同排只播一段、完整入缓存后放行下一段、手动播放豁免，修复两个实施中发现的竞态）；mmprism Demo 分离为独立原字节 demo.mp4。poster 经核实 09-18 起已在线上生效，无需实施（诊断文档已更正该表述）。全部验证通过：astro check 零错误、两种 base 各 21 页、媒体/下载/卡片检查、17 项测试、竞态 5 轮回归、1440 截图目视；4321 预览已重启。详见[验证记录](verification/research-video-p0-2026-09-22.md)。

## 历史：线上加载性能诊断（2026-09-22，用户已确认执行 P0）

用户查看线上站点后反馈图片/视频加载慢、Research 展示视频无法完整加载。实测定位：本机到 GitHub Pages 跨境链路仅约 1.1–1.4 Mbps（同机国内源 4.26 MB/s），而 magnetic-rf 预览码率 2359 kb/s 且首屏两段并发加载，播放速率到货速率倒挂是直接原因；jsDelivr/Statically 镜像实测无改善或不可达。诊断证据与 P0/P1/P2 优化建议见[诊断记录](verification/performance-diagnosis-2026-09-22.md)。

## 历史：全量发布完成（2026-09-22，用户已查看并反馈性能问题）

用户授权"将现在的提交都发布到远程仓库"。推送前审计（16提交无受限路径、零错误构建、17项测试、远程可快进）后直连普通推送196230f..60ca9cb；Actions 35697405893 success；线上核验通过：8页面/资源200、4受限PDF 404、首页自适应WebP与压缩预览生效（eeg 3.0MB）、People弹窗标记在线。详见[发布记录](verification/release-2026-09-22.md)。增量：用户更新张子康照片（横版1.jpg）并授权上传；129c0bd已推送，Actions 35703563061 success，线上照片哈希与本地一致（见发布记录增量节）。下一步等待用户查看线上效果并反馈，不记为整站验收。

## 历史：People成员年龄/邮箱 + Research各批次（2026-09-22，本地完成，已随本次发布上线）

**People年龄/邮箱**：用户提供的收集表（xlsx，ZIP+XML直读）为16人补email（必填）与可选age（PI无）；悬浮窗职称下方新增信息行（Age N + mailto），静态详情页同步。复验通过（两种base、16详情页mailto逐项、PI无年龄、17项测试、截图目视）。详见[People验证记录第六批](verification/people-2026-09-22.md)。

## 历史：Research第三方向首批论文（2026-09-22，本地完成，待用户查看）

用户提供 resources 下两篇新论文（mmExpert·MobiHoc 2025 已发表；mmPRISM 未录用），录入 Embodied Intelligence of Things 方向。mmExpert 提供压缩预览（37→3.9MB）、原字节 Paper/Demo 下载与 ACM MobiHoc 2025 刊会行；mmPRISM display 与 demo 为同一文件、按 Mighty 先例共享原字节，pdf:null 屏蔽下载且 URL 404，无刊会/年份。随后用户要求mmExpert提供与其他已发表论文一致的Cite入口：以PDF页脚DOI经内容协商核对（与已核验p38记录一致）后新建 mmexpert 的Text/BibTeX/RIS及sources.json，research.json加citationId；引用检查脚本适配4篇与会议CONF类型。复验通过（4×3格式全套、下载回归、17项测试、4321预览确认按钮）。详见[验证记录](verification/research-eiot-2026-09-22.md)。其后应用户要求将8篇研究简介全部改为MARS式一句话概括并复验（详见验证记录末节）。本地Git提交，未push。下一步等待用户查看 http://127.0.0.1:4321/research/ 。

## 历史：Home文案更新与中文解禁（2026-09-22，本地完成，待用户查看）

用户自行修改home.json（About第一段加"led by Dr. Xiuzhen Guo"、NSFC新闻改第三人称并含中文括注（原优青）），要求重建；因中文与全英文校验冲突，用户明确允许网站出现中文。已完成：移除home测试中正文不得含中文的断言（唯一强制点，已核实无其他）、更新过期新闻文案断言、requirements/content-maintenance记录政策变更与用户修改。复验：astro check零错误、两种base构建21页、17项测试通过、4321预览确认两处新文案生效。home.json用户修改与测试/文档更新一并本地Git提交，未push。下方为People各批次记录。

**2026-09-22第五批改版**：应用户两条原则——弹窗及图片/文字区固定尺寸人人一致（桌面320px高/照片列200px，手机280px/140px），简介超出时文字区内滚动（overflow滚动条+键盘可达，打开归零）；照片cover裁切偏人脸。复验通过（三人尺寸差异<1px、长简介可滚动、既有全查+17项测试），提交见git log，未push。下方为前四批记录。

**2026-09-22第四批改版**：弹窗紧凑化——宽度760→620px、照片改自然比例（去4:5裁切）、关闭按钮并入标题行、收紧间距；解决空白过多与照片比例奇怪问题。复验通过，提交见git log，未push。下方为前三批记录。

**2026-09-22第三批改版**：PI简介恢复默认展示（featured布局，照片/姓名仍可点击）；点击所有卡片改为背景变暗+悬浮窗显示简介（`PersonDialog.astro`，复用Cite的native dialog模式，Escape/背景点击关闭、焦点圈闭归还、Ctrl/Cmd+点击新标签打开），静态详情页保留为无JS回退与直链，有JS时点击不改变URL。复验通过（零错误、21页两种base、弹窗开合/不跳页/axe/回退页全查、17项测试、4321预览），提交见git log，未push。下方为前两批记录。

**2026-09-22第二批改版**：应用户要求改为可点击卡片——列表页仅照片+姓名（PI卡含职称行），16名成员各自生成静态详情页 `/people/{id}/`（返回链接、分组标签、姓名、简介），解决简介长短导致行高不均的问题。纯静态路由无JS。复验通过（零错误、21页两种base、16卡片+16详情页检查、17项测试、4321预览200），提交见git log，未push。下方为首版与更新批次记录。

**2026-09-22更新批次**：用户更新 resources/people 资料后重建——Yifan Yan/Zhou Yang/Zikang Zhang 三份简介替换为新原文（前两人换成正式研究简介，Zikang改为第三人称），PI照片更换并复核4:5裁切，其余文字未变。复验全部通过（check、两种base构建与检查、17项测试、4321预览），提交见git log，未push。更新前状态见下方首版记录。

用户提供 `resources/people/` 资料（16人：PI 1、PhD 8、Master 7，每人一图一自我介绍），要求功能参考MARS Lab People，中文简介译成英文，PI简介原文保留。本轮已本地实现：`src/data/people.json` 数据源、`lib/people.ts` zod校验、`PeopleCard.astro`（PI featured大卡+学生网格卡）、`pages/people.astro` 替换占位路由；16张照片经 `scripts/prepare-people-photos.mjs`（sharp：EXIF矫正、长边≤960、有损WebP q82）由约36MB压至约1.25MB，卡片4:5裁切经目视核对无切脸。

文本处理：Xu Chen/Yifan Yan/Zhou Yang 三份中文简介直译为英文（未补造研究内容）；Binghe Li/Xiangguang Wang 取文档英文版；"Winet/WiNet Group"两处按已确认站名改为"WiNet Lab"，Zikang Zhang结尾缺字母补全；PI简介逐字保留含中文括注。Binghe Li文档中的邮箱/GitHub未展示（默认不放个人链接）。

验证：astro check 47文件零错误；根路径与/WiNet-Lab/两种base构建5页成功；新增 `scripts/check-people.mjs` 两种base全部通过（16姓名/16照片WebP加载、PI featured首位、axe零违规、320–1440px无溢出、无失败请求）；既有17项Playwright测试在更新People占位断言后全部通过（该断言针对旧占位状态，按Research等实装先例改为三分组+16照片）；桌面/手机截图目视通过。4321开发预览已启动，/people/与照片均200。详见[People验证记录](verification/people-2026-09-22.md)。

代码、照片、脚本、测试与文档一并本地Git提交，未push。下一步等待用户查看 http://127.0.0.1:4321/people/ 并反馈（含Yifan Yan/Zhou Yang简介内容单薄、Binghe Li背影照及邮箱/GitHub展示、PI原文表达等待决项），不记为用户验收，不自动发布。

## 历史：People页面范围与资料准备（2026-09-22早前）

用户明确开展People，分组仅PI、PhD Students、Master Students。范围决定提交1ceeba2；随后用户交付resources/people资料并进入实现。

## 历史：Home与Research媒体优化（本地完成，待用户查看，未发布）

用户明确要求直接修改本地Home及Research，授权两页作为同一优化批次实施，不再等待两页之间的单独确认。本轮从1434602干净工作区开始；范围为响应式首页图片、压缩视频预览及视口加载/播放控制，保留完整Demo原字节、原内容及受限PDF边界。验收包括首屏请求、图片/视频清晰度、自动循环/滚动/手动暂停、两种base和手机/桌面布局、下载回归。仅本地修改和Git保存，不自动发布。

完成：Home自动生成多尺寸无损WebP，普通桌面实测175KB、390px高清手机330KB（原PNG1.85MB）；Research三段压缩后全部预览138.81→41.53MiB，减少70.08%。超表面完整Demo另存原质量副本，所有下载原字节保持。视频临近视口加载、可见时静音循环、离屏暂停，手动暂停不被滚动覆盖，有无JS回退。低码率Mighty及压缩收益很小的心脏监测保留原预览。

验证：42文件类型检查零错误/警告/提示，两种base构建成功；原17项测试、两种base新增媒体行为检查/下载回归/组件循环与无障碍检查及全站子路径通过。五段moov均前置，三段新片完整解码与原音轨hash通过；原尺寸WebP像素一致，桌面/手机及视频对比图已目视。实际4321本地预览已启动并核实WebP及按视口播放生效。详细结果见[实施记录](verification/media-optimization-2026-09-18.md)。

代码、媒体、测试与文档一并本地Git保存（哈希见日志），未push。下一步等待用户查看http://127.0.0.1:4321/ 和research/，不记为用户验收或已发布。

## 历史：Home与Research媒体加载诊断（方案待确认）

用户进一步要求分析Home图片及Research视频加载慢的原因并提出方案。本轮从a9c9ef8干净工作区开始，复查代码与5段视频元数据/索引，并补测Home图片编码体积及线上HTTP响应。详细证据和实施验收计划见[媒体性能诊断](verification/media-performance-2026-09-18.md)。网站代码及公开素材未修改，试编码仅在内存进行。

Home原PNG为2154×1614、1,854,233字节，无响应式图片；原尺寸无损WebP试编码1,020,072字节，1120px无损编码406,226字节，清晰度尚未验收。首页已有eager/高优先级，建议构建时生成多尺寸WebP及回退。Research再次确认5段138.81MiB、两段索引末置、无视口加载策略；建议独立压缩预览/faststart/视口加载，继续可见时静音循环，完整Demo原质量保留。

线上PNG HTTP200、视频1KB范围请求HTTP206，均有max-age=600缓存，视频确实支持字节范围读取。本轮未测用户网络、跨地区吞吐或浏览器真实首帧时间，不将原因全部归于GitHub Pages。建议先做Home并等待用户验收，再做Research。分析结果和相关文档本地Git保存（提交号见日志），未push；当前等待用户确认优化方案，不记为实施完成或用户验收。

## 历史：视频加载速度诊断（尚未实施优化）

2026-09-18用户询问视频加载慢的优化办法。本轮范围为核对文件大小、编码、MP4索引位置和公共组件加载策略，提供有证据的方案；不修改网站或媒体、不自动发布。开始HEAD196230f，工作区干净。

核查结果：5段预览合计138.81 MiB（文件总量，不代表首屏实测下载量）。机械超表面73.85 MiB/78.67秒/1080p/约7.87 Mbps，EEG30.42 MiB/34.09秒/968×544/约7.48 Mbps，磁场RF19.50 MiB/41.47秒/1080p，Mighty8.83 MiB/102.33秒/720p，心脏监测6.22 MiB/35.09秒/720p；均为H.264。FFmpeg只读元数据检查及MP4顶层box检查确认，超表面和EEG的moov在mdat之后，另外三段已前置索引。

ResearchPaperCard初始直接设置所有video src及autoplay/loop/muted，只有preload=metadata，没有视口延迟加载。autoplay优先于preload，实际请求/缓冲受浏览器策略影响，不能据此声称五段每次均完整下载。已有封面可用于等待加载。未测定用户网络吞吐，不能将延迟全部归因于GitHub Pages。

建议优先：按卡片尺寸生成适量压缩的独立预览（最高720p、不放大小尺寸原片、核验图中文字），添加faststart；临近视口再加载，进入后继续无需点击的静音循环播放。完整Demo与原稿保持原质量；超表面和Mighty当前预览/Demo共用同一文件，实施压缩前必须分开路径。暂不截短片段、替换托管或承诺固定压缩比例。后续验收应包括首屏媒体请求量、首帧等待时间、清晰度、循环播放和原Demo字节一致性。

技术资料查询于2026-09-18：[MDN video preload/autoplay](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#preload)、[web.dev视频延迟加载](https://web.dev/articles/lazy-loading-video)、[FFmpeg MP4 faststart](https://ffmpeg.org/ffmpeg-formats.html#mov_002c-mp4_002c-ismv)。诊断完成，仅此记录本地Git保存（提交号见日志），未push；下一步等待用户决定是否实施，不记为优化已完成或用户验收。

## 历史：更新文档并发布Cite

用户明确要求更新文档、上传GitHub仓库，授权发布当前Cite功能。开始HEADf936eed，工作区干净，远程main经API核实为6391b28，本地两次功能提交在其后，可正常快进。范围为同步文档、普通push main、确认Actions及线上三篇×三格式引用正常、受限PDF仍404。发布历史审计通过，原稿和本地备份不上传；不修改现有功能，不强推。

具体准备、提交及部署结果见[Cite发布记录](verification/release-cite-2026-09-18.md)。本轮已获得新的发布授权，覆盖下方Cite实现阶段的“未push”限制，但不记录为整站验收。

发布完成：main已从6391b28普通快进到1b225ec；[Actions 35328701395](https://github.com/zjugxz/WiNet-Lab/actions/runs/35328701395)构建部署success（北京时间17:18:24）。真实线上三篇×三格式的查看/复制/下载及HTTP内容一致均通过，投稿无Cite且受限PDF404，手机弹窗无横向溢出；五页可访问、Publications 74条和Contact邮箱正确。发布结果文档收尾提交同步上传，不改网站文件；最终提交号以main日志为准。下一步等待用户查看线上版本，不自动开展新功能。

## 历史：Cite多格式引用

用户纠正入口应为Cite，并要求Bib、Text等多种方式，授权查询论文网页搜集引用资料。本轮在3篇已发表Research论文上扩展Text/BibTeX/RIS切换、当前格式复制和下载，并提供出版页链接；默认Text，保持投稿论文无入口及受限PDF不公开。核对ScienceDirect/IEEE的导出说明、论文公开记录与Crossref登记/导出。验收为3篇×3格式的字段正确、切换不串内容、复制下载一致、键盘/手机及无JS回退可用。开始HEAD5e89fc2，工作区干净；本轮本地实现并保存，不自动上传。

实现完成：入口改为Cite，提供Text（Cell/IEEE样式）/BibTeX/RIS、格式说明、复制、9个静态文件下载和出版页链接；citationId替代旧bibtex字段。资料通过DOI内容协商取得并核对，详细来源及维护见[Cite记录](verification/research-cite-2026-09-18.md)。

最终Astro检查39文件零错误/警告/提示，两种base各5页/9引用文件构建完成；3篇×3格式逐项复制/下载/HTTP内容、RIS字段、键盘/焦点、4种宽度、无JS回退与无障碍检查通过。原Research下载/排序/字体/PDF404及全站子路径回归通过。实际4321预览已刷新，3个Cite入口与三种格式HTTP 200正常。

代码、资料和相关文档一并本地Git保存，提交号以main日志为准；未push，线上不包含此功能。下一步等待用户查看本地Research的Cite并反馈，不进入其他子任务。

## 历史：已录用Research论文BibTeX组件

用户要求为已录用paper增加Bib组件，并参考出版机构的引用规范。范围为Research中已有的3篇已发表论文：Device、Cell Reports Physical Science及IEEE TMC；在Paper/Demo旁提供Bib入口、查看/复制/下载标准BibTeX，投稿论文无入口。核对出版方页面、引用导出说明及出版方向Crossref登记的元数据；不编造缺少的卷期，Mighty使用正式卷期年2025。验收包括作者/DOI/刊会/年份正确、键盘与手机可用、复制失败可手工复制、下载内容一致、两种base可用及受限PDF仍404。

开始HEAD6391b28，工作区干净。实现完成：3份已核对BibTeX、复用弹窗组件、真实复制/静态下载、失败时手工复制回退和无JS下载。投稿卡片和文件继续不开放。两种base构建及引用检查均通过（3条内容/真实剪贴板/下载、键盘焦点、4种宽度、无障碍）；原8项Paper/Demo字节/排序/样式/受限PDF404及全站子路径检查通过。来源和维护见[Bib组件记录](verification/research-bib-2026-09-18.md)。

最终Astro检查36文件零错误/警告/提示，实际4321开发页HTTP 200并显示3个Bib入口。当前为本地功能实现与验证，不属于已完成的上一轮上传任务；代码与文档一并本地Git保存，最终提交号以main日志为准，未push。下一步等待用户查看http://127.0.0.1:4321/research/ 的Bib入口并反馈，不进入其他功能或自动发布。

## 历史：更新项目文档并发布当前网站

用户明确要求先更新文档，再上传本地代码到对应GitHub仓库。本轮范围为统一当前页面/维护/部署文档，验证已有网站，发布到已配置的zjugxz/WiNet-Lab main并检查Pages。开始HEAD为407bb8f、工作区干净；远程只读核对仍为f943625，本地领先21次提交。验收为文档与实际一致、未录用PDF不进入发布树及可达历史、普通push成功、Actions/线上关键页面及受限URL验证。

为避免上传早期受限PDF，保留完整本地开发历史为codex/local-history-2026-09-18；用远程main作父提交，为当前文件树创建干净发布提交，随后将本地main切换到相同文件树的新历史。原稿及本地开发备份不删除，不上传备份分支，不强推；正常远程历史保留。这是发布的必要准备，不清除本地备份，也不将备份称为已公开。

发布前本地验证完成：32文件Astro检查零错误/警告/提示，根路径及/WiNet-Lab/各5页构建，17项Home/导航/Publications测试通过（6.6秒），子路径全站检查及Research排序/投稿标签/刊会样式/8下载/受限PDF404回归检查通过。干净发布提交918672b已通过现有127.0.0.1:7890代理普通push到main；[Actions 35324590700](https://github.com/zjugxz/WiNet-Lab/actions/runs/35324590700)于北京时间16:29完成，build/deploy均success。

线上验证：5页HTTP 200，Publications 74条及关键词筛选正常，Contact邮箱正确；Research六篇顺序、5个静音循环视频属性、3条刊会样式、3个投稿占位、3份Paper/5项Demo HTTP 200及390px无横向溢出均通过；三份受限PDF旧URL均404。发布历史462个可达对象无三份受限PDF对象/路径，112个跟踪文件无resources，两个ZIP只含对应MP4。旧开发历史保存在本地codex/local-history-2026-09-18（b6a2c8b），不上传。详见[发布记录](verification/release-2026-09-18.md)。

本轮仅补齐文档和发布已有实现；发布结果文档随后的独立提交也纳入同一上传任务，网站文件不变。下一步等待用户查看线上版本并反馈；People、第三研究方向和在线后台仍待单独安排，不记为整站已验收。

## 历史：Research排序、投稿状态与刊会样式

用户要求每方向有Demo的论文排前、无Demo的不显示Coming soon按钮；不开放PDF的论文显示Paper coming soon并说明投稿中；标注刊会及年份并参考MARS视觉。本轮范围为公共卡片、稳定排序、结构化刊会字段、已有六篇信息及相应检查。验收包含有Demo优先且组内顺序保留、无空Demo入口、三篇受限PDF仍404、投稿状态与刊会不混淆、根路径/子路径及手机样式正常。开始HEAD为9d95b74、工作区干净；resources已忽略。已询问缺失的投稿去向/年份，其他实现先继续。本地提交、不push、不恢复PDF。

用户随后明确：Paper coming soon论文先不填写投稿期刊/会议或年份，只保留接口、录用后再改。按此补充，三篇投稿中的论文只填status:submitted，刊会/年份均未填且不显示；已发表三篇填Device 2026、Cell Reports Physical Science 2026、IEEE TMC正式卷期年2025。reference页面已实读并目视，参考其标题上方暖棕色粗衬线刊会标签，使用本地Georgia粗斜体及独立年份样式，避免外部字体依赖。

已完成稳定排序、移除全部缺失Demo按钮、受限论文Paper coming soon禁用状态及publication结构化字段。32文件类型检查零错误/警告/提示，根路径/子路径5页构建通过；下载回归检查两种base均通过排序、无空Demo、3条刊会样式、3个投稿占位、受限PDF404、8项下载精确字节及4种宽度检查。既有组件检查两种base自动播放/循环、暂停、双列/手机、下载及无障碍自动扫描通过。实际4321的字体计算值确认为18px Georgia粗斜体、rgb(164,81,34)，1440/390px截图目视通过，尺寸覆盖已恢复。

代码、既有验证脚本和文档本地提交（哈希见git log），未push；等待用户查看。本轮不导入新Acoustic-Electromagnetic研究，不更改Publications或媒体文件。技术验证不等于用户验收。

## 历史：屏蔽未录用研究的PDF下载

用户指定四个题名不开放PDF：Acoustic-Electromagnetic Information Sensing and Security Protection via Intelligent Transparency Metasurfaces、水下可见光通信、单通道EEG、磁机械心脏监测。开始HEAD为176bcc5，仅resources/未跟踪。当前网站和资料目录仅找到后三篇，第一篇尚未录入，无可屏蔽入口。范围为隐藏对应Paper入口、移除public中的三份PDF副本并刷新构建，保留原稿、卡片、预览及Demo。验收为根路径/子路径不含按钮和文件，原URL返回404，其余下载有效。本轮本地提交，不push或重写Git历史。

已完成：pdf:null明确表示不开放，schema及公共卡片支持完全隐藏Paper；三份公开副本删除前核对原稿哈希，resources原稿保留并加入.gitignore。两种base构建均不含这些PDF。第一篇没有找到，不将其猜测为其他研究。Publications对应心脏监测条目原本无全文入口，不修改书目。

验证：31文件类型检查零错误/警告/提示、两种base各5页构建通过；新增下载访问回归检查确认三篇没有Paper控件/文件，旧URL返回404，剩余3份Paper和5项Demo键盘下载及文件字节一致。实际4321预览确认按钮消失、三个旧地址均404。详见[屏蔽记录](verification/research-withheld-pdfs-2026-09-18.md)。代码、删除副本、验证及文档本地提交，哈希见git log，未push；等待用户查看。

发布边界：旧本地提交e5b3ff5和176bcc5仍含受限PDF，当前文件删除不清除历史。已告知用户后续公开仓库上传前需另行处理历史；本轮不重写历史，也不将网站下载屏蔽误记为仓库历史已清理。

收尾新情况：resources在本轮期间新增Acoustic-Electromagnetic论文的display/demo两份视频，未出现PDF且网站尚未录入，所以仍无PDF渠道。复制展示视频触发Vite EBUSY；已将resources原始资料目录排除开发监听（保留网站src/public监听），重启核实的本项目服务并复查。新增用户素材不改动、不纳入提交。

## 历史：按重构后的resources导入全部研究资料

用户要求根据重构后的resources导入全部信息。本轮按paper/display/demo下的方向分类，核对6篇PDF、6份展示素材及10份完整演示视频，更新已有EEG并新增5项研究。验收为全部22份源文件有明确对应、前两个方向各3张真实卡片、5段视频自动循环及1张图片正常、6份Paper和5项Demo下载有效、手机和GitHub Pages子路径正常。第三方向暂无资料，保留占位；不改Publications。开始HEAD为9c6b0cf，仅resources/未跟踪。源资料保留原样，网站副本和文档本地提交，不push。

已完成6张真实卡片、PDF正文标题及摘要简介、5视频/1图和11下载入口。EEG/心脏监测分别打包3/4份原视频；超表面/Mighty的display与demo完全一致，显式共用副本。磁场/RF原视频HEVC，另生成H.264/AAC兼容预览并保留原Demo。22份原文件均映射并核对哈希，resources保持原样。水下通信无完整Demo，按钮禁用；第三方向继续占位。

验证：31文件类型检查零错误/警告/提示；根路径/子路径5页构建通过，真实素材检查在两种base下通过5视频自动播放与回绕循环、11下载文件名/字节核对、图片解码、四种宽度布局及无障碍自动扫描。全站子路径检查通过；修正其将导航取消的视频请求误报失败的问题，仅忽略media的ERR_ABORTED。实际开发服务起初未识别新视频，确认项目进程后重启恢复，1440px整页/390px卡片目视通过，5视频加载及播放正常。详见[资料映射与验证记录](verification/research-resources-2026-09-18.md)。

数据、网站副本、检查修正和文档本地提交（哈希见git log），未push。下一步等待用户查看本批6篇研究，不自动进入其他页面或上线任务；技术验证不等于用户验收。

## 历史：移除媒体说明并区分Paper/Demo图标

用户要求当前及后续研究卡片都不显示视频下方说明行，将PDF按钮改为Paper，并为Paper/Demo绘制不同的小图标。本轮范围为公共卡片、数据字段与既有验证/维护说明；验收为所有卡片无该说明区域、Paper文档图标与Demo播放图标有区别、原下载/自动循环/双列布局正常。开始HEAD为6e66ddc，仅resources/未跟踪；本地修改及提交，不push。

已完成：移除公共figcaption及对应样式/aria-describedby，删除不再使用的视频description字段（数据、schema及测试样例同步）；保留论文标题提供的视频可访问名称与可选字幕。Paper与Demo使用不同的14px内联SVG：折角带文字线的文档、带播放三角的视频框；可用及禁用按钮统一样式，下载文件/地址不变。

验证：31文件Astro检查零错误/警告/提示，正常构建5页；既有组件检查在根路径和/WiNet-Lab/均通过自动循环、双列/手机布局、按钮大小、Paper/Demo实际下载字节及自动无障碍检查。实际4321预览确认媒体说明节点为0、原文不再出现、按钮文案Paper/Demo且图标路径不同，仍为30px；桌面截图目视通过，视频继续循环。相关代码、既有检查和文档本地Git提交，哈希见git log；原媒体与resources不变，未push。下一步等待用户查看，不记为用户已验收。

## 历史：Research自动循环预览与双列卡片

用户要求展示Demo无需点击即可自动循环播放、桌面一行两项研究（参考MARS Lab）、PDF/Demo下载按钮更小。本轮范围为复用组件的视频播放属性、分区内双列网格及紧凑下载按钮；手机保持单列。验收为无交互自动静音播放/循环、同方向两个卡片并排且手机上下排列、下载保持正常、实际预览生效。开始HEAD为e5b3ff5，仅resources/未跟踪；不添加虚构第二篇论文，不改原媒体或论文数据，代码及文档本地提交，不push。

已完成：video使用autoplay/loop/muted/playsinline，preload为metadata，保留原生控件供暂停/恢复；无需新增脚本。ResearchDirection在760px以上使用两列，卡片内部上下排列；760px及以下单列。下载按钮从44px缩至30px，字号12px、图标14px。

验证：31文件Astro检查零错误/警告/提示，正常构建5页。更新既有组件验证脚本，在根路径及/WiNet-Lab/均验证未做任何点击/显式play之前视频自动静音播放、真实时间回绕循环、键盘暂停/恢复、两卡同排/第三卡换行、手机单列、30px按钮、下载字节一致及自动无障碍检查。实际开发预览曾返回旧组件CSS（按钮仍44px、卡片横排），核对本项目4321进程后重启服务，确认按钮30px、双列各542px、卡片flex纵排，刷新后未点击视频即播放至11.6秒。390px全页目视通过，无横向溢出、视频继续静音播放，视口已恢复。

代码、既有验证脚本及文档一并本地Git提交，哈希见git log；原论文数据、下载资源及resources不变，未push。下一步等待用户查看；当前真实卡片只有一篇，右列留空，后续第二篇会自动并排。技术验证不等于用户验收。

## 历史：录入EEG论文及预览/完整Demo

用户指定从项目资料目录的paper、demo、display读取A low-power single-channel EEG sensor for fatigue monitoring and command interaction，并归入Wireless without Batteries。本轮仅录入该篇，实际目录为resources（用户文字resouorces为拼写差异）。范围为核对PDF原文、从原文整理简短英文介绍、接入指定短视频、PDF下载及包含完整Demo文件夹全部视频的ZIP下载；保留用户原始文件和其他研究。验收为标题/分类准确、媒体实际可播、下载与原文件一致、ZIP内容完整、桌面/手机和子路径正常。开始HEAD为94d2cb9，仅resources/未跟踪；本地实现及提交，不push。

已完成：PDF共22页，读取并渲染目视核对首页题名/摘要；题名使用正文而非多出wireless的文件名。填入英文简介、34.087秒原始display视频、视频第15秒封面、原PDF及包含1.mp4/2.mp4/3.mp4的完整ZIP。PDF/短视频拷贝以及ZIP内三个文件均与原文件SHA-256一致；未转码或裁剪。原资料保持在resources，网站资源单独放入public/research/eeg-fatigue-interaction，Publications不变。

验证：Astro检查31文件零错误/警告/提示，根路径及/WiNet-Lab/均构建5页。两种路径下实际浏览器验证短视频播放及跳至结尾、968×544/34.087秒元数据、PDF/ZIP键盘下载及SHA-256一致、320/390/768/1440px无溢出；子路径全站检查也通过、无失败请求。实际4321预览1440/390px目视通过，键盘播放至13秒确认无视频错误。检查中发现Vite监听.tools/base-dist复制的视频产生Windows EBUSY错误，已在astro.config.mjs排除.tools监听；重新子路径构建、刷新实际预览确认无报错。临时视口已恢复，视频已停止。

资料映射、文件大小/哈希、验证范围见[EEG录入记录](verification/research-eeg-2026-09-18.md)。数据、网页资源、开发监听修复和文档本地Git提交，哈希见git log；原resources继续未跟踪，未push。下一步等待用户查看该卡片，不录入其他研究；未记为用户已验收。

## 历史：Research论文预览与下载组件

用户要求每篇论文显示简短Demo或论文图片，并提供PDF和完整Demo下载按钮。本轮范围为可复用论文卡片、每方向多篇论文的数据结构、图片/原生视频预览和独立下载资源入口；真实资料仍待用户提供。没有文件时展示明确占位和禁用按钮，不能制造可点击的假下载。验收包含两种媒体、独立下载、缺资源状态、桌面/手机布局、根路径及GitHub Pages子路径。开始HEAD为f75234e，用户新增未跟踪docs/paper/及原DOCX/Word锁文件保留；本轮仅本地实现及提交，不上传。

已完成ResearchPaperCard组件、每方向papers数组和构建时数据校验。图片保持完整比例，短视频使用原生控件、不自动播放，可配封面和字幕；PDF/完整Demo分别使用站内文件下载。未提供真实资源，当前三个方向各显示一张明确占位卡片和两个禁用按钮。未自动导入docs/paper/或更改74条Publications。

验证：Astro检查31文件零错误/警告/提示，正常生产构建仍为5页；既有Home/导航9项通过（3.8秒）。独立组件测试在根路径及/WiNet-Lab/均通过：实际图片加载、短视频播放至结束、字幕加载、键盘触发PDF和Demo下载并逐字节核对、缺文件状态、320/390/768/1440px无横向溢出、WCAG 2 A/AA自动扫描无违规。测试页与合成文件仅注入.tools下的测试构建，不进入正常网站。实际4321预览1440/390px全页截图目视通过，320px亦无溢出，三个占位及六个禁用按钮正确；临时尺寸覆盖已恢复。

实现、测试及维护说明一并本地Git提交，哈希见git log；未push。结束核对时工作区未跟踪资料已改为resources/（含paper和demo），原docs/paper及DOCX未再出现在Git状态中；本轮没有移动或删除这些资料，也不将resources纳入提交。下一步请用户查看组件效果，再按提供资料填充。技术验证不代表用户验收。

## 历史：Research三方向框架

用户明确开展Research，提供Bits Meet Physics / Wireless without Batteries / Embodied Intelligence of Things三个方向及括号内副标题，具体文章/图片后续提供。本轮范围为独立内容源、顶部可跳转索引、三个编号分区及图文占位，复用公共布局；不自动归类现有论文或制造项目图片/文案。验收为三方向名称顺序准确、锚点/键盘可用、桌面/手机清晰、无坏图片/伪资源链接、根路径/子路径及实际开发预览正常。开始HEAD为449362b，保留用户DOCX/Word锁文件；仅本地实现及提交，不上传，不记为此前页面已验收。

2026-09-18已读取并目视查看https://marslab.tech/research/，参考其编号方向索引和分区图文结构，将WiNet三个括号说明作为副标题单独展示；第三项缺失的右括号不影响正文。已完成独立research.json、ResearchDirection组件和Research页面，移出动态占位路由；图片和项目使用明确英文占位，不添加虚构成果或资源入口。

验证完成：Astro检查27文件零错误/警告/提示，根路径及/WiNet-Lab/均构建5页；既有Home/导航9项测试通过，子路径导航/资源检查通过且无失败请求。实际4321开发预览桌面1440px及手机390px全页截图已目视核对；320/390/768/1440px无横向溢出。三个索引的Enter操作均将焦点移至对应分区，手机点击亦正确定位。详见[Research记录](research.md)。代码、既有导航测试和相关文档一并本地Git提交，哈希见git log；未push。下一步等待用户查看框架，具体文章和图片收到后再填充，不记为用户已验收。

## 历史：删除第71条CWSN 2021文献

用户明确要求删除第71条Location Tracking over a LoRa Backscattering Channel（CWSN，2021）。仅移除网站数据中的p71，其他稳定id/sourceNumber不重排；原DOCX与历史审计保留，可从Git恢复。验收为74条、2021年5条、会议31条、73个资源入口，页面与搜索不再出现该条，相关测试与实际预览通过。开始HEAD为5ed71e1，仅用户DOCX/Word锁文件未跟踪，保持原样；本轮本地修改及提交，不push。

已完成删除，同步现有测试/子路径脚本中的计数与原引用核对范围。5页构建和17项Home/导航/Publications测试通过（5.9秒）；实际4321预览核对p71不存在、74条、2021年5条、会议31条、73个入口，搜索CWSN返回0条，清空恢复74条。相关数据、既有测试/脚本和文档本地Git提交，哈希见git log；未上传。下一步请用户查看删除结果，不开展其他任务；删除记录可从Git及原资料恢复。

## 历史：替换第34条文献

用户明确要求以已核对的《跨技术通信研究》替换第34条。本轮范围为更新P34题名、2023年60(1):191–205、DOI及链接，内部书目核验状态改为verified；保留原id/sourceNumber及originalCitation，历史审计不覆盖。验收为75条不增减、P34进入2023分组、搜索/年份筛选正确、73个出版入口、实际本地预览生效。开始HEAD为27045f8，原DOCX/锁文件保留；仅本地更新并提交，不push。

替换已完成。5页构建、格式检查及8项Publications测试通过（4.6秒）；实际4321开发页确认标题、作者、60(1):191–205、DOI入口与2023分组。搜索新题名仅返回p34，2021筛选排除该条、2023包含该条，清除恢复75条；2023总数10、2021总数6。代码、现有测试数量期望和相关文档本地提交，哈希见git log。未push，下一步请用户查看第34条，不进入其他任务；本次替换指示不等于整页验收。

## 历史：查看用户补充的跨技术通信文献

用户提供“郭秀珍, 何源. 跨技术通信研究[J]. 计算机研究与发展, 2023, 60(1):191–205”及知网链接，要求查看。本轮仅阅读、核对与记录差异，不修改网站。开始HEAD为7a09d88，原DOCX/Word锁文件保留。

2026-09-18知网链接在浏览器跳转安全验证，未解验证码或声称读取知网页面。按准确题名检索获得期刊官方PDF索引，再通过DOI在浏览器访问[期刊正式文章页](https://crad.ict.ac.cn/cn/article/doi/10.7544/issn1000-1239.202110441)，确认用户引用各字段一致，DOI为10.7544/issn1000-1239.202110441。官网提供正式英文题名Research on Cross Technology Communication，公开摘要讨论数据包级与物理层级跨技术通信及其应用。未声称通读全文。

与本地P34对照：作者/期刊相同，但当前题名为“跨协议通信技术研究进展”、年份2021、无卷期页码/URL。最新资料可用于替换该条的候选书目，但本轮仅收到查看指示，不自行认定两题名必为同一成果或改动网站；待用户确认替换。已更新资料文档、Git差异检查后本地提交，哈希见git log；未运行无关应用测试、未push。Contact实现状态维持待用户查看。

## 历史：录入Contact页面

用户明确转入Contact并提供英文合作介绍、博士/硕士招生语句及邮箱guoxz@zju.edu.cn，要求参考MARS Lab插入。范围为独立Contact页面、独立内容源及邮箱入口；保留原文字句，将粘贴换行控制符整理为段落，不加入未提供的地址、地图或申请条件。验收为文案/邮箱准确、共享导航正常、桌面/手机可读、构建与实际开发预览通过。开始HEAD为44e2993，仅有用户DOCX/Word锁文件未跟踪，保持原样；本轮仅本地实现及Git提交，不上传。用户转入本页不自动记为Publications整页验收。

2026-09-18已读取https://marslab.tech/contact/，参考其Contact合作介绍与Join Us招募分节；参考站详细学位/奖学金条件不属于WiNet资料，不导入。已完成独立contact.astro及contact.json，移除Contact占位生成，沿用共享导航/页脚；邮箱为mailto链接，没有发送邮件或实现表单后台。

验证：类型检查25文件零错误/警告/提示；根路径与/WiNet-Lab/各构建5页；既有Home/导航9项测试通过（含新增Contact邮箱断言）；子路径全站导航/资源检查通过、无失败请求。实际4321开发页核对全文、邮箱及导航高亮，桌面和390px完整页面截图目视通过，320/390px无横向溢出。见[Contact验证记录](verification/contact-2026-09-18.md)。代码、相关测试和文档一并本地Git提交，哈希见git log；未push，线上不变。下一步等待用户查看Contact文案与排版，不进入其他页面或在线后台；技术验证不等于用户验收。

## 历史：更新P37题名与官方入口

用户已要求将上一轮核对结果更新到网站。本轮范围为将P37题名改为《关于“射频计算”的思考》并补入用户提供的CCF官方链接；作者、2023年第4期不变，卷19/页1–4继续以用户文档为依据，保留原始引用与历史审计。验收为标题和Paper入口正确、75条完整保留、出版入口增至72个、实际开发预览同步生效。开始HEAD为e14e358，原DOCX/锁文件保留；仅本地更新，不push。

已完成内容更新并修订既有测试的链接数量期望。5页构建成功，格式检查通过，8项Publications测试通过（4.8秒）；刷新实际4321预览确认P37标题/链接及查询参数正确、两个入口均安全新标签打开、75条/72个资源入口、衬线字体正常。内部pending保留字段层面未完全独立核对的含义，不再理解为缺官方页面；不显示任何待确认标记。相关数据、测试、文档一并本地Git提交，哈希见git log。未上传，下一步请用户查看本条效果；未将更新授权记为整页验收。

## 历史：阅读用户补充的P37官方链接

用户提供CCF数字图书馆文章链接并要求阅读。本轮范围为读取公开页面、与P37对照、记录来源；不自行修改已按用户文档录入的书目或发布网站。开始HEAD为c0455d8，仅有用户DOCX及Word锁文件未跟踪，保持原样。

2026-09-18已用浏览器读取[CCF官方页面](https://dl.ccf.org.cn/article/articleDetail.html?type=xhtx_thesis&_ack=1&id=6431427806595072)。确认题名《关于“射频计算”的思考》、作者何源/郭秀珍、来源《中国计算机学会通讯》2023年第4期；题名引号与当前P37原文不同。公开摘要与正文开头已阅读，完整内容提示会员登录，未绕过限制或声称通读全文；公开页面未显示卷号/页码，不能据此独立确认19卷及1–4页。已取得该条正式发表页面，但其余字段缺口仍应区分。详见publications.md最新补充。

本轮只更新本地文档，核对链接与Git差异后本地提交，哈希见git log；网站数据、原DOCX与历史审计JSON未改动，未运行无关应用测试，未push。下一步交付阅读及差异结果，等待用户对该条网站更新的指示；不将提供链接记为页面验收。

## 历史：修复本地预览的载体字体未更新

用户截图仍显示旧字体。本轮范围为定位开发预览与已构建页面的样式差异，修复实际预览并验证；不重新设计字体或变更论文数据。开始HEAD为80df77a，用户DOCX/Word锁文件保留。已在用户本地预览复现：载体计算样式仍为Arial 12px正体，而源文件及上轮构建产物为Georgia 20px斜体；普通刷新仍复现。直接请求开发服务器组件CSS模块也返回旧规则，定位为开发服务仍缓存旧组件样式，不是字体文件缺失。

已核对进程命令行后，仅重启本项目4321端口的Astro开发服务，并刷新两个已打开的本地预览。浏览器实际计算样式确认：IEEE COMST为Georgia 20px斜体/深绿，ACM MobiCom为20px斜体/赭红，Springer为紫色，中文载体18px正体；75条保留且无Details pending，截图确认字体已经变化。上轮构建截图不能证明当时开发预览正常，本轮已补充实页核对。本轮未改源码、未重复构建或生产测试，修复与维护说明本地Git提交，哈希见git log；未push。下一步等待用户查看刷新后的字体效果。

## 历史：Publications标记与视觉调整

用户明确以所提供文档为上述4条检索不完整记录的展示依据，移除Details pending；同时参考MARS Lab调整左侧载体字体/颜色，并加强默认列表的年份区分。本轮仅调整本页展示，保留75条、原文与内部检索证据；验收为无待确认提示、艺术化载体标签、清晰年份分隔、桌面/手机可读且筛选正常。开始HEAD为71254b6，仅有用户DOCX和Word锁文件未跟踪；未触碰原文件，未上传。

已完成：移除标记及提示；载体名称使用彩色衬线字样，中文保留正体；年份使用大号标题、浅绿分隔带、线条及更大组间留白。类型检查24文件零错误/警告/提示，根路径5页构建成功，8项Publications测试全部通过（含320/390/768/1440px、筛选、键盘、无JS、自动无障碍及75条数据检查）。5张截图已目视核对，默认2026/2025分界清晰；详情见[验证记录](verification/publications-refinement-2026-09-18.md)。本地预览HTTP 200，代码/文档/截图本地提交保存，哈希见git log；未push。下一步等待用户查看本轮视觉效果，不进入其他页面；用户指定资料依据不等于本轮布局已验收。

## 历史：将75条成果录入本地Publications页面

用户明确要求“先把这75条录入本地网站”，允许在4条仍待补证的情况下继续本地整合，不再将补齐证据作为录入前置条件。本轮范围为75条独立数据、Publications列表及适配已有设计的筛选、资源入口；采用已核验书目及正式卷期年，4条保留原始资料与待核验状态。该实现选择不记为用户逐项接受了上一轮修正建议。未提供的图片、主题和资源不编造；中文原题保留，不杜撰官方英文译名。验收包括75条完整覆盖、作者顺序、版本保留、筛选与空状态、手机/键盘交互、构建、子路径与Home回归。本轮仅本地实现及提交，不上传GitHub。

已完成75条独立数据及Publications页面：41条期刊/文章、32条会议论文、1条Poster、1本专著；71个出版入口、4个Details pending标记，原引用完整保留。年份/类型多选、关键词搜索、结果数量、清空与空状态已实现，手机筛选默认折叠，无JavaScript仍展示全部条目。详情见[Publications记录](publications.md)和[验证报告](verification/publications-implementation-2026-09-18.md)。

验证完成：类型检查24文件零错误/警告/提示，根路径及/WiNet-Lab/均构建5页；Home 9项通过，Publications 8项在修复reset时序和手机测试定位后通过；320/390/768/1440px、WCAG自动检查、75条原文及核验字段、资源链接和子路径请求均通过。4张截图已目视核对。开始HEAD为842a400，原DOCX与Word锁文件保留；本轮代码、测试、文档和截图一并本地提交，哈希见git log。未push，线上版本不变。本地预览供用户查看，下一步等待用户反馈本页内容和布局；技术验证不等于用户验收。

## 历史：Publications逐条书目核验

用户要求通过Google Scholar检索并逐条确认清单。范围为原文75条成果的标题、作者顺序、发表载体、年份及卷期页码；验收为每条都有检索结论、可追溯来源和差异说明，未查到的明确保留待核验状态。Google Scholar作者档案已展开94条记录并逐项匹配，结合补充检索和出版社提交的Crossref DOI元数据核对；同名会议/期刊版本分别处理。

已完成[75条核验报告](verification/publications-audit-2026-09-18.md)及JSON记录：71条取得正式出版证据（68个DOI、3条会议官方记录），其中39条未见实质差异、32条需修正或重点补充；P03暂未确认，P34/P37/P71部分确认，缺正式出版证据。补齐RF Computing的2025年；发现作者遗漏/错拼、会议期刊署名不同、8条原年份与正式卷期年不同、页码错误及HeadFi II的Poster类型。仅有明确online字段时登记在线日期，不从DOI年份推测；通讯作者/奖项/CCF/SCI/IF未系统核验。

本轮开始HEAD为caa7751，仅有用户未跟踪的DOCX和Word锁文件，保持原样；网站源码未改动，未上传。已验证75条原文逐字一致、75个报告条目、68个独立DOI、状态计数、必需来源字段、39个本地文档链接及源DOCX SHA-256未变，Git差异检查通过。本轮6份文档保存为本地提交，哈希见git log；未运行与文档变更无关的应用测试。下一步请用户审阅32条修正/补充建议和正式年份口径、补充4条待核验证据；暂不进入网页实现，不将核验完成记为用户已验收。

## 历史：读取用户提供的Publications清单

用户于2026-09-18提供docs/文章列表.docx并要求阅读。本轮范围为完整读取和核对数量、字段与后续整合疑点，验收依据为完整覆盖条目、保留原文、区分来源内容与用户操作指令；不进入网页实现或远程发布。

使用Documents技能和配套Python运行时读取全部76个非空段落：1个标题和75条成果，含74条论文/文章、1本专著。明确年份覆盖2017–2026，另1条RF computing文章缺少年份。核对无嵌入图片、外部超链接、表格、批注或修订；记录待补资源链接、主题等字段，以及同名会议/期刊版本、2条中文文章和姓名/页码疑点。详细统计、源文件SHA-256与限制见[Publications资料](publications.md)。没有独立核验论文事实；依赖包未含LibreOffice，未渲染分页，不宣称做过版式检查。

本轮开始时仅有用户未跟踪的文章列表.docx，原文件保持不变、不自动纳入提交。仅更新4份项目文档，Git差异检查后本地提交，哈希以git log为准；未修改网站、未上传。下一步交付阅读结果，等待用户确认后在Publications范围继续整理和实现，不再要求重新提供清单。

## 历史：Publications参考功能分析

用户要求阅读MARS Lab网站，说明Publications页功能，为WiNet后续实现提供依据。本轮只分析并更新文档；验收范围为论文展示、资源入口、三类筛选、组合逻辑及移动端布局的实际核对，明确参考功能和改进建议的区别。

已于2026-09-18重新读取公开页面，并在浏览器实测：年份2025显示2篇、追加2024显示6篇、追加Preprint后为空；2025+RF Sensing显示X-Fi，追加Vision-Language Models显示2篇，确认年份/主题同组多选取并集、不同维度组合取交集。核对桌面及390 px手机布局、图片/标题论文链接、Featured和可选资源入口。未见搜索、分页、排序切换、结果计数、一键清除、BibTeX导出或摘要展开；空结果仅留白。具体记录见[Publications分析](publications.md)。

本轮开始HEAD为9926f78、工作区干净；WiNet对应页面仍为占位路由，真实论文清单未收到。未修改网站源码、未运行无关应用测试、未上传GitHub。文档经Git差异检查后保存为本地提交，哈希以git log为准。下一步交付功能分析，等待用户确认范围并提供清单后继续实现；不把参考站论文导入WiNet，不将分析完成记为页面或用户验收完成。

## 当前结果：首次上传与部署验证完成

2026-09-17用户手动push成功，远程main与本地origin/main均为f94362506f7752522e968667f01bdc913e5d93b9。GitHub Actions运行[35186671693](https://github.com/zjugxz/WiNet-Lab/actions/runs/35186671693)的build与deploy均成功，初版已发布到 https://zjugxz.github.io/WiNet-Lab/ 。部署过程中第一次HTTP探测为404；部署完成后以Chromium实际访问验证HTTP 200、Home标题、白色背景样式、2154 px原词云、5页导航及390 px手机菜单开关，全部通过且没有失败请求。

本轮只读核验用户上传后的远程与站点，没有代为再次push。当前仅Home含真实内容，其他四页仍为占位页，在线后台未实现。技术发布成功不等于用户验收。此次线上验证及此前中断留下的排障文档一并保存为本地Git提交，哈希以git log为准；这批记录尚未上传，不影响已上线的网站代码。下一步请用户查看线上初版并反馈；Publications仍等待用户提供论文清单，不自动开展其他页面。

## 首次上传过程记录

用户报告已开启GitHub Pages，并明确要求帮助上传代码，已授权向 https://github.com/zjugxz/WiNet-Lab 推送当前初版及必要的部署验证。本轮保存现有Home内容修改，关联目标远程，执行非强制首次推送，再检查工作流和在线站点；不涉及其他页面内容或后台实现。

开始时HEAD为a98fce7，仅有home.json与index.astro两份已审阅、已随上轮构建/9项浏览器测试验证的修改，已与任务记录保存为本地提交f305eea。origin已关联目标仓库。本轮git ls-remote连接成功且未返回任何HEAD/main/master提交；随后通过Git自带curl读取GitHub仓库API，确认仓库公开、默认分支main、size为0、has_pages为true。PowerShell API请求的TLS问题不再阻塞仓库核查；Pages构建来源及部署仍待验证。

首次非交互推送因本机没有可用GitHub凭据失败，未上传代码。用户随后报告已在Firefox登录；复查本机Git凭据仍为空，推送仍未通过认证。已结束先前未完成的浏览器授权进程，改用Git Credential Manager设备授权，便于用户在已登录的Firefox中完成本机Git授权；不要求用户向聊天发送密码或令牌。授权与部署结果待补充。

最新交接：用户改为手动运行上传，已停止本任务启动的后台登录进程，不再自动推送。浏览器和设备授权尝试均未取得本机登录成功证据；直连重试也未返回验证码。当前main分支代码已提交，origin地址已核对；只需在项目目录手动执行git push -u origin main，并在提示时完成Git Credential Manager授权。随后检查Actions的build/deploy与在线站点。此次交接文档保存为本地Git提交，哈希以git log为准；代码上传、部署成功及用户验收仍未发生，等待用户手动操作结果。

手动上传排障：用户反馈github.com:443连接超时。2026-09-17只读检查确认origin正确、工作区干净；Git自带curl直连GitHub超时。宿主机系统代理为127.0.0.1:7890，clash-win64正在监听该端口；通过此代理的curl首次请求被重置，但随后git -c http.proxy=http://127.0.0.1:7890 ls-remote origin成功退出且未返回提交，证明该时点Git代理访问可用，不能保证网络持续稳定。建议用户以相同临时代理参数手动push；未更改全局/仓库代理，未代为推送，未验证写入授权或部署成功。排障记录随本地文档提交保存，继续等待用户操作结果。

再次排障：用户反馈带代理push连接被重置。随后分别以默认HTTP协议及HTTP/1.1只读运行带代理的git ls-remote，两次均成功且未返回远程提交；无法据此认定HTTP版本是原因，或保证写入授权与上传稳定。建议从代码块复制带引号的代理参数，避免粘贴内容中的Markdown链接格式进入命令；若仍重置，切换Clash可用节点后重试。未更改代理配置或执行push，本轮记录保存为本地文档提交，等待用户手动操作结果。

## 历史：补齐本地部署配置

用户明确要求实施部署配置。本轮范围为 Astro site 设置、GitHub Pages 自动构建发布工作流和实际仓库子路径验证；验收标准为本地根路径与 /WiNet-Lab/ 构建和资源/导航正常，工作流结构有效，默认本地预览可继续使用。目标为 zjugxz/WiNet-Lab，默认部署地址为 https://zjugxz.github.io/WiNet-Lab/ 。本轮不执行推送、不修改远程设置。

已完成：site设为 https://zjugxz.github.io；新增 .github/workflows/deploy.yml，推送main或手动运行时使用Node 24安装依赖，先类型检查再构建，然后发布静态产物；工作流传入 /WiNet-Lab/，本地预览保持根路径。子路径检查脚本改为默认验证 /WiNet-Lab/ 并支持 SITE_BASE。

验证：类型检查19个文件零错误/警告/提示，根路径5页构建成功，9项Chromium测试全部通过（5.7秒）；真实仓库子路径独立构建与浏览器检查通过，5页导航、CSS、词云、手机菜单无失败请求。工作流YAML解析无错误或警告，配置字段经核对；尚未在GitHub运行，不声称已上线。具体步骤见 [发布指南](github-pages-preview.md)。

配置、脚本和相关文档保存为本地Git提交 `ci: configure GitHub Pages preview deployment`，哈希以git log为准。用户原有 home.json/index.astro 两份修改继续保留，不纳入本轮提交。无远程配置、未推送、未修改Pages设置。下一步等待用户确认本地准备结果，再按其指示核对远程并上传；不重复要求其批准初版提前发布。

## 历史：现有初版的 GitHub Pages 发布指导

用户提供目标仓库 https://github.com/zjugxz/WiNet-Lab ，希望将现有代码上传以查看初版网站，并询问操作步骤。按最新指示允许此初版提前发布，不再以整站完成作为首次发布前提；这不等于整站已验收。本轮范围为仓库/本地状态核查及具体操作指导，未修改Astro配置、添加实际工作流、关联远程或推送代码。

已确认本地main分支无远程，现有Astro静态配置支持SITE_BASE，但没有部署工作流和site设置。两份用户源码修改仍保留。已使用真实大小写的 /WiNet-Lab/ 子路径独立构建至 .tools/github-preview-dist：5页构建成功，首页导航、CSS及词云地址包含正确前缀；未重复整套浏览器测试，也未将构建成功视为部署成功。

外部核查限制：网页工具未取得目标仓库，沙箱外只读请求仍出现API TLS失败及GitHub连接失败。没有核实目标仓库是否为空、是否公开、默认分支、操作者权限或Pages设置。根据用户提供的仓库URL，默认网站地址预计为 https://zjugxz.github.io/WiNet-Lab/ ，以实际部署结果为准。

已整理 [完整发布指南](github-pages-preview.md)，包括待修改的Astro配置、待新增的Actions工作流、Pages设置、首次提交/推送命令和上线验证。规则及文档保存为本地Git提交 `docs: explain initial GitHub Pages publication`；未上传GitHub。下一步由用户按指南操作，或按其进一步实施请求执行；无需重复确认是否允许初版早于整站完成发布。Publications清单仍未提供，本轮未填充其他页面。

## 待资料：Publications 资料与实现准备

用户明确要求开始填充 Publications，并参考 MARS Lab 的实现。本轮已按新指示开展本页准备，不再要求重复批准进入本页；该指示不等于整个 Home 或整站正式验收。用户已回复选择“我会提供需要收录的论文清单”，因此不自动导入老师个人主页、参考站论文或以 News 推导完整文献。

已完成参考核对：读取 https://marslab.tech/publications/ 并检查实际桌面及390 px手机视图；确认论文图片/元数据/资源链接、右侧筛选栏及手机上下布局。实测年份多选和年份/状态组合筛选。已整理实现方案、资料字段与验收范围，见 [Publications 准备记录](publications.md)。

当前缺少用户实际论文清单，尚未填充页面，也未建立示例论文或空数据骨架；原四个内页继续是占位路由。用户 home.json/index.astro 未提交修改保留。本轮仅修改文档，通过Git差异检查，未运行无关应用测试；文档保存为本地提交 `docs: prepare Publications content integration`，未上传GitHub。下一步收到论文清单后继续本页实现与验证；不重复询问来源，不进入其他页面或后台任务。

## 历史：修复手机菜单按钮位移

用户已明确要求修复上一轮检查发现的手机菜单问题。本轮范围为共享页眉的手机布局与必要的回归验证；验收标准为320/390/760 px下展开和收起时按钮及logo位置稳定，原按钮上半部、中心、下半部连续点击均能开关，键盘焦点框完整显示，既有桌面和首页检查继续通过。开始时仅有用户的 home.json/index.astro 两份未提交修改，继续保留。

实现完成：手机页眉改为两列网格，首行保留至少86 px，导航在独立的下一行跨列显示；添加固定坐标重复点击和焦点框检查，避免定位器自动跟随按钮而漏报。

验证完成：类型检查19个文件零错误/警告/提示，5页生产构建成功，9项 Chromium 测试全部通过（含3项新增回归测试）。320/390/760 px下原按钮上半部、中心、下半部重复点击均能开关，logo及按钮位置稳定，Enter/Escape及焦点框检查通过；既有首页、桌面和无障碍测试通过。390 px按钮展开前后均为 y=25–61 px，焦点框顶部为17 px。修复后菜单截图已目视检查；1440 px桌面和390 px菜单关闭时的整页截图与上轮证据逐字节相同。详见 [修复记录](verification/Home-review-2026-09-15.md#修复补充用户已授权实施)。

源码、回归测试、文档和修复后截图保存为本地 Git 提交 `fix: keep mobile menu toggle stationary`，哈希以 git log 为准；用户原有 home.json/index.astro 修改完整保留，不纳入提交。未上传 GitHub。下一步请用户验收本次修复；按 AGENTS.md 第一条，验收前不进入下一子任务，测试通过不代表用户已验收。

## 历史：Home 实现检查

用户要求检查已实现的 Home 页面。本次范围为核对已确认需求、当前源码与未提交修改，运行类型检查、生产构建和既有浏览器测试，并检查桌面/移动端实际渲染与导航。验收依据为三段介绍、原始词云、7条 News、纯白背景、共享暂用 logo/页脚、响应式与键盘交互，以及首页链接和资源可用；其他四页继续按约定视为占位路由。

检查开始时 HEAD 为 f82c9cc，src/data/home.json 与 src/pages/index.astro 已有未提交修改（介绍加粗调整、移除顶部简介渲染）。检查基于当前工作区，保留这两份文件；本次请求为检查，不自动授权重做页面或进入下一子任务。

检查已完成：Home 内容与主要布局符合当前要求，但补充检查发现1处P2手机菜单问题。展开菜单时首行由86 px缩为50 px，Menu 按钮上移18 px；在390 px页面上点击原按钮下半部展开，再点击同一位置，菜单不会收起，键盘焦点框顶部也会被裁切1 px。原因定位于 global.css 的手机端 .header-inner 换行布局，尚未修复。

类型检查19个文件零错误/警告/提示，生产构建5页成功，6项既有 Chromium 测试全部通过；8种宽度（320–1920 px，含760/761 px断点）均无横向溢出，首页链接、菜单键盘/断点切换、页脚回首页/回顶部及 /winet-group/ 子路径检查通过。既有菜单测试每次重新定位按钮，未覆盖原坐标再次点击。最新桌面、手机和菜单截图已目视检查。沙箱内首轮测试断言通过但进程未退出，沙箱外重跑正常完成（6 passed，退出码0）。详见 [Home 实现检查](verification/Home-review-2026-09-15.md)。

本次未修改网站源码，仅将检查记录、索引、进度与三张新截图保存为本地 Git 提交 `docs: record Home implementation review`，哈希以 git log 为准；用户原有两份源码修改仍未提交且完整保留。未上传 GitHub。预览提示和 noindex 继续符合未发布阶段；其他四页、在线后台及实际部署不在本次完成范围。下一步向用户交付问题与证据，建议修复后再验收 Home；检查请求不自动授权修复。用户确认前不进入下一子任务，不将用户“已完成实现”的描述或自动测试通过记为用户验收通过。

## 最新决定：保留现有 logo，暂停设计探索

用户回复“都不太好，先使用现在的版本吧”。已核对当前 Mark.astro、Brand.astro：网站使用绿色 W 波形、橙色信号点和深色两行 WiNet / Lab 字标。按用户决定保留该版本作为暂用方案；A/B/C 候选不采用，保留为历史设计资料。暂用许可已得到用户确认，不再要求用户选择候选，不视为最终品牌定稿或整个网站验收。

本轮仅同步文档，未修改网站源码或重新构建；沿用该版本在 a918470 的构建、6项浏览器测试和截图验证。已检查文档差异与当前组件一致，用户 home.json/index.astro 未提交修改继续保留。文档保存为本地 Git 提交 `docs: retain current logo as provisional choice`，未上传 GitHub。logo 任务暂告一段落，后续按用户的新内容或页面指示继续，未经指示不启动新的设计或后台任务。

## 历史：非字母 logo 候选比较（未采用）

用户要求不能直接用单个字母作图标，询问更好的方案。已在 docs/design/logo-options/ 绘制三个独立 SVG：A Echo（回波与器件）、B Sensing（感知之眼）、C Connection（跨域连接）。采用统一绿色/橙色和两行字标，提供放大图形及48 px组合预览，方便比较。推荐 A 作为下一轮细化方向，与反向散射和低功耗无线主题关联更具体；这是设计建议，尚未得到用户选择。

对比页面、桌面及390 px手机截图已生成并目视检查。scripts/capture-logo-options.mjs 验证三个候选、六处 SVG 加载、无脚本错误、手机无横向溢出。源文件均为有效 SVG。此次只制作设计候选与文档，不修改网站 src/ 或重新构建；页面暂时仍显示未获验收的 W 方案。用户现有 home.json 与 index.astro 修改完整保留。

候选、截图、验证脚本和文档保存为本地 Git 提交 `design: explore research-based lab logo symbols`，未上传 GitHub。下一步按用户逐项验收要求，等待其选定图形后再细化、替换共享标识并验证页面。

## 历史：W 波形方案（未获验收）

用户取消生图流程，提供 MARS Lab 标识截图，要求采用简约、美观、元素精炼的方向。已实现本地 SVG：绿色连续 W 波形与橙色信号点，配深色两行 WiNet / Lab 字标；移除多色网络节点、渐变字样及辅助口号。页眉/页脚复用，页脚继续居中。仅调整共享品牌组件和相关样式，未进入其他页面。

验证完成：类型检查零错误/警告/提示，五页静态构建成功，6项浏览器测试通过。320/390/768/1440 px 无横向溢出、页脚标识居中；导航与无障碍检查通过。已检查桌面、手机和页脚截图；另保存实际页眉尺寸的 logo 预览。详见 [验证记录](verification/F02-brand.md)。此前用户对 home.json、index.astro 的修改完整保留且不纳入本次提交，验证基于包含这些修改的工作区。

代码、文档及截图保存为本地 Git 提交 `feat: simplify WiNet Lab logo and wordmark`，未上传 GitHub。当前等待用户确认简约版 logo 后再进入下一子任务。

API key 排查及图片生成已停止，不再要求用户更新密钥，不发送 API 请求。下方生图记录仅作历史归档，不代表当前待办。

## 历史：gpt-image 生成尝试（已取消）

密钥来源已确认：用户说明 key 在 OpenAI 官方平台创建。继续使用官方接口，不再要求第三方平台信息。当前这把 key 的既有请求返回 invalid_api_key，且未发现环境变量或空白/引号问题；等待用户在官方平台创建新 key 并更新本机 OPENAI_API_KEY。尚未获得凭证已更换的证据，因此没有重复请求。认证修复后继续已授权的单张 logo 生成。此次补充记录保存为本地 Git 提交 `docs: confirm official key source and recovery step`。

最新执行结果：用户已明确回复“已配置，请生成一张 logo”，已授权 API 生成一张图片。使用 imagegen 原配脚本执行一次 generate（gpt-image-2、1536x1024、high、PNG、n=1），官方接口返回 HTTP 401 / invalid_api_key，没有生成图片。dry-run 参数验证通过；当前进程与 Windows 用户环境变量中的 key 一致，没有空白或引号，未输出完整密钥。未配置自定义 OPENAI_BASE_URL。Python、OpenAI SDK 与 Pillow 可用。

实际提示词已保存到 [winet-lab-logo-v1.prompt.txt](../output/imagegen/winet-lab-logo-v1.prompt.txt)。认证失败后未重复发送生成请求。key 来源已由用户确认为官方平台，下一步由用户在本机更新有效 key。不得要求用户发送密钥。API 生成授权已具备，修复认证后继续本次一张 logo 任务，无需再次要求批准 API 方式。网站代码和用户未提交修改保持原样；没有图片可供验收。文档与提示词纳入本地 Git 提交 `docs: record logo generation authentication failure`，未上传 GitHub。下方“等待确认 API”的内容为此前历史。

最新补充：用户询问仅有 API key 时如何调用，已核对官方文档并提供 Windows 环境变量及图片接口调用说明，详见 [API 指导记录](logo-design.md#api-调用指导补充)。本轮仅说明调用方式，未代为运行付费请求、未读取密钥、未生成图片。文档纳入本地 Git 提交 `docs: explain image API authentication and invocation`。

用户对下方记录的 W 形节点 logo 不满意，要求根据实验室研究方向调用 gpt-image 生成。该版设计未通过用户验收。当前已整理 [生成设计简报和提示词](logo-design.md)，尚未产生新图片或改动网站代码。

工具阻塞：本会话没有内置 image_gen 可调用工具。imagegen 技能允许 CLI/API 备选，但明确要求用户选择该备选，且需本机 OPENAI_API_KEY。等待用户确认是否采用 API 方式；未调用 API、未检查或读取密钥值。此次仅更新文档并保存本地 Git 提交 `docs: prepare research-led logo generation brief`，未上传 GitHub。原有用户 home.json 与 index.astro 修改继续保留。

## 当前批次：页脚精简与彩色 logo

用户要求已实现：页脚上半部分只保留居中的 WiNet Lab 标识，删除标语与 Get in touch 跳转。共享 Mark/Brand 组件更新为 W 形连接节点、无线信号弧线、靛蓝/青绿与橙色节点，以及渐变加粗字标；页眉同步使用同一版 logo。页脚不加副标题，页眉辅助文字改为 Wireless Intelligence。

验证：类型检查零错误/警告，五页静态构建成功，6项浏览器测试全部通过；320/390/768/1440 px 验证页脚标识中心误差小于1 px、无横向溢出，包含导航与无障碍检查。已目视检查桌面/手机截图。详见 [logo 与页脚验证](verification/F02-brand.md)。

开始时 src/data/home.json 与 src/pages/index.astro 已有用户修改（介绍加粗与移除 hero 小字），完整保留，不纳入本次提交；本轮构建和截图基于包含这些修改的当前工作区。当前数据中 introduction 字段仍存在，但首页已不渲染该小字。

本批代码、文档和截图保存为本地 Git 提交 `feat: refresh lab branding and center footer`，哈希以 git log 为准。未上传 GitHub。状态：技术验证完成，等待用户确认本版 logo 和页脚后再开始下一子任务；不视作整个首页或网站已验收。

## 2026-10-28：新增已录用 IEEE TMC 论文（本地完成，待用户确认）

用户提供 `An LLM-based Multi-modal Framework for Comprehensive mmWave Data Synthesis, Understanding, and Reasoning` 的 IEEE BibTeX，说明该工作刚被录用。论文与现有 p38 `mmExpert` 会议论文不是同一条记录，因此新增 Publications `p76`，不覆盖旧条目。新增数据包含7位作者、IEEE Transactions on Mobile Computing、2026、页码1–14、DOI `10.1109/TMC.2026.3739401`；未填缺失的卷号/期号，也未新增 Research 卡片或未提供的PDF/预览/Demo。

Crossref API 于 2026-10-28 查询成功（HTTP 200），题名、作者顺序、刊名、年份、页码和 DOI 与用户资料一致，并返回 IEEE 文档 `11718031`。p76 同步加入 Text/BibTeX/RIS Cite 文件和 `sources.json`，因此网站当前为75条记录、74个出版入口、74个 Cite 入口（p03仍无正式出版入口）。

验证完成：astro check 59文件零错误；根路径与 `/WiNet-Lab/` 各构建24页；Publications/Home回归17项通过；Publications Cite专项检查在两种base均通过（74条×3格式、静态/HTTP内容一致、p76弹窗复制下载、无JS回退、390/1440px、axe）；子路径全站检查确认75条、74个出版入口、无失败请求。本地4321预览返回200并包含p76题名和IEEE TMC。技术验证不等于用户验收，本轮不自动推送 GitHub。详见[本轮验证记录](verification/publication-p76-2026-10-28.md)。

用户随后反馈在 Publications 和 Home 均未看到论文信息。核查确认本地 Publications HTML 已包含 p76，但同年按 `sourceNumber` 升序使其位于2026分组最后，Home也确实尚未加入录用消息。本轮补充2026-10 News完整题名和 IEEE TMC 录用信息，并为 Publications 增加通用 `displayPriority`，让 p76 在不改变稳定编号的前提下置于2026分组第一条。修正后 astro check、两种 base 构建、Home/Publications 17项回归、两种 base 引用专项和 `/WiNet-Lab/` 子路径全站检查均通过；本地界面确认 Home 首条 News 与 Publications 2026分组首篇均为该论文。等待用户查看确认，未推送 GitHub。

用户于2026-10-28随后明确要求将本轮论文更新推送到 GitHub 远程仓库。发布目标为 `zjugxz/WiNet-Lab` 的 `main` 分支；本次授权仅覆盖已验证的论文新增、Home/Publications可见性修正及配套文档，不包含工作区现有个人主页相关修改和未跟踪文件。

远程发布完成：`main` 已推送至 `4085f26`，GitHub Actions `Publish WiNet Lab preview` 第27次运行成功。线上 `https://zjugxz.github.io/WiNet-Lab/` 与 `/publications/` 均确认包含完整论文题名，且 p76 位于 Publications 2026分组首位。工作区个人主页相关修改和未跟踪文件未进入提交。此次技术发布验证不代替用户对展示效果的验收。

## 2026-11-30：新增11月News与Advanced Materials论文（本地完成，待用户确认）

用户要求Home新增3条2026-11消息和1条2026-10消息，并将 DOI `10.1002/adma.75743` 加入Publications。Home按用户顺序展示Advanced Materials智能超表面论文、ACM WWW 2027 Area Chair、ACM MobiSys 2027 TPC，10月Long Tan消息排在原TMC消息前。用户随后补充Long Tan项目全称为“中国科协青年科技人才培育工程博士生专项计划”，要求核实英文名称并替换占位；中国科协2026年管理办法确认该名称及其与旧“青年人才托举工程博士生专项计划”的区别。CAST英文站和同期官方Newsletter未检出逐字对应的官方译名，网站采用规范译名`CAST Young Sci-Tech Talent Cultivation Program for Doctoral Students`，并按项目入选事实改为`was selected for`。IF=29.4仅来自用户提供，不作为Publication标签。

Crossref与DOI内容协商于2026-11-30查询成功，确认论文正式题名、14位作者、Advanced Materials、2026-11-18在线发表、文章号e75743和 DOI。新增p77、HTTPS Paper入口及Wiley Text/BibTeX/RIS Cite；`displayPriority: 2`使p77位于2026分组首位、p76次之。不新增Research卡片，不公开或恢复受限PDF。

原批次验证完成：astro check 59文件零诊断；根路径与`/WiNet-Lab/`各构建24页；Home/Publications 17项回归通过；75条Cite×三格式在两种base均通过静态/HTTP、对话框、无JS、390/1440px和axe检查；子路径检查确认76条论文且零失败请求。4321开发预览及桌面/390px截图确认12条News和p77首位，无重叠。Long Tan名称替换后又完成JSON解析、Astro检查、两种base构建、Home专项测试和本地预览核查，结果记录于[本轮验证记录](verification/home-publication-p77-2026-11-30.md)。本轮不沿用此前推送授权，未推送GitHub，等待用户查看确认。

## 当前优先任务 F02：真实资料整合与网站初版

当前批次：用户提供7条2026年4月至9月的News，要求填充首页并说明如何加粗。已完成News结构化列表与介绍/新闻共用的 **加粗** 标记支持，等待用户验收。本轮未进入其他页面或后台。

本批验证：类型检查、构建和6项浏览器测试全部通过；检查7条内容与日期顺序、strong实际字重700、页面不泄漏星号标记、无旧空状态，以及320/390/768/1440 px的布局与导航。桌面/手机截图已更新并目视检查。News文字根据用户提供内容整理，没有独立核验其学术事实。中文奖项括注以Category B呈现；保留“I won”及提供的英文名称。

编辑说明：src/data/home.json中的about.paragraphs、introduction及news.items[].text支持成对 ** 标记；详情见content-maintenance.md。代码、数据、文档与截图纳入本地Git提交 feat: add lab news and editable text emphasis；哈希以git log为准。未上传GitHub。

用户已明确不制作本地内容管理工具，先将现有资料整合到五页网站初版，随后直接实现最终在线后台。此消息调整开发优先级，不自动代表 F01 视觉或整个项目已验收。

首批记录：用户提供的三段正式英文介绍、Home词云图及WiNet Lab名称已整合。介绍文字及段落保存于src/data/home.json的about.paragraphs，当前添加了加粗标记，显示的原文内容保持不变；完整名称及Zhejiang University归属均来自用户原文。其他四页仍待资料，不自动从老师个人主页搬入内容。

资料明确后，先核对并整合首批内容，交付可查看页面及验证结果，按既有逐项确认要求继续。网站继续全英文、纯白背景，Home 不包含 Events/Collaborators；不上传 GitHub。最终后台选型与认证尚未确定。

本轮完成：将三段原文放入 About WiNet Lab，移除介绍待补提示；扩大介绍正文列以容纳长段落。使用用户原图 public/images/winet-lab-wordcloud.png（2154×1614）替换并删除 NetworkArt 组件及图注；图片保持完整比例。新建共享 Brand 组件，页眉/页脚名称来自同一份 site.json，其他页面标题、元信息、占位页标识和本地启动提示同步 WiNet Lab。

验证：类型检查无错误/警告，静态构建与6项浏览器测试通过；桌面/手机截图已检查，根路径图片成功加载。独立仓库子路径检查随交付完成，结果见 [F02 首批验证](verification/F02-home.md)。当前没有新建或实现编辑器。试验用 /winet-group/ 路径是部署兼容测试，不因展示名称变更而擅自改动实际仓库名。

版本：本轮源码、原图、文档和截图统一保存为本地 Git 提交 feat: integrate WiNet Lab introduction and word cloud；提交哈希以 git log 为准。未推送 GitHub。下一步请用户验收本批首页内容与排版，再接收下一批资料。

## F01：英文首页原型与公共布局记录

状态：F01 验收修改已完成并验证，等待用户再次确认。用户要求纯白背景并移除 Home 的 Events、Collaborators；页面、数据、专用样式和截图均已更新。未进入其他内页或在线后台子任务。

范围：公共导航、页脚、Home 首页及桌面/移动端验证。四个其他栏目只提供明确标注的占位路由以验证导航，不进入其实际内容实现。真实课题组资料尚未提供，不编造研究方向、论文、成员或合作机构。

实现选择：Astro 静态输出，组件与 JSON 内容分离，兼容 GitHub Pages 仓库子路径。页面使用本地资源；在线内容后台留待独立子任务，当前不启用远程服务。

验收标准：可本地运行；全英文；共享导航和页脚一致；首页结构参考 MARS Lab；移动端无横向溢出；导航、菜单和首页交互可用；构建、类型检查与必要的浏览器测试通过；提交可查看结果，等待用户确认后再继续内页。

环境记录：项目本地 Node.js v24.21.0 已从官方源下载并校验 SHA-256；Chromium 位于忽略的 .tools/ 内。未修改全局环境或 PowerShell 执行策略。原生浏览器控制工具初始化失败，使用本地自动化浏览器完成测试与截图；参考站实时截图请求连接被重置，未宣称像素级复刻。

交付：英文首页、共享导航/页脚、可折叠手机菜单、五个可访问地址、集中内容数据和本地启动入口。已新增架构、内容维护与验证文档。所有缺失的真实资料使用明确占位；其余四页明确标注 in preparation。

验证：类型检查无错误或警告；静态构建成功；6 项浏览器测试通过；320/390/768/1440 px 无横向溢出；已检查桌面与手机截图；/winet-group/ 独立试构建验证五页、样式与手机脚本，无失败请求。详细证据见 [F01](verification/F01.md)。

本轮修改：全站背景色改为 #ffffff，页脚、News 面板与主视觉容器同步白底；移除 Home 的 Events、Collaborators，以及相关数据和无用样式。维护方案同步取消对应表单。保留主视觉、课题组介绍、News。重新通过类型检查、构建、6 项浏览器测试与仓库子路径检查，检查了更新后的桌面和手机截图。

版本：首版提交 824e015；本轮代码、文档和验收截图纳入同一份本地 Git 提交，提交信息为 fix: simplify Home sections and use white backgrounds；最终哈希以 git log 为准。未配置远程、未推送代码、未启用 Pages。

下一步：请用户在 http://127.0.0.1:4321/ 验收首页视觉、模块顺序与手机体验。有修改意见则继续 F01；得到确认后再确定下一页的范围及真实资料。在线表单后台仍为后续必需任务，不以 JSON 编辑替代。

## H01：GitHub 托管与仓库核验（留待部署前补齐）

最新补充：用户询问编辑工具后，已说明编辑器尚未实现并提出本地过渡方案；用户尚未确认该方案，转而询问 GitHub Pages 原理。已只读核验其提供的老师个人主页及 zjugxz/zjugxz.github.io 公开仓库，确认 Jekyll/al-folio 与工作流构建配置，记录到 github-hosting.md。新建课题组仓库仍待核验。本轮仅解释原理、同步文档，没有实现编辑器或操作远程。

状态：用户已报告完成 GitHub 仓库创建，仓库链接留待部署前独立核验。本地 `git remote -v` 无输出，未关联远程；实际 Owner、仓库名称、可见性及仓库状态尚未确认。以下为此前托管讨论记录，开发进度以顶部 F01 为准。

### 本轮结论

- 使用 GitHub 提供的默认地址，无需购买自定义域名。邮箱不是用户名，不能据此推断真实网站地址或账号权限。
- GitHub 官方文档确认 Pages 提供静态托管，五个展示页面和浏览器端筛选等功能可实现。默认网址为 `<owner>.github.io` 或 `<owner>.github.io/<repositoryname>`。
- GitHub Free 的 Pages 使用公开仓库；私有源仓库需要核对账号方案。用户尚未决定仓库可见性。
- 在线表单后台需求保留，但 Pages 本身不能运行常驻后端。Decap CMS 是候选，其 GitHub backend 常规认证需要外部服务；产品、权限及费用未选定。
- 已同步协作规则、需求、文档索引及历史域名文档，新增 `github-hosting.md`。文档变更验证本地链接和 Git 差异；尚无应用测试可运行。
- 用户请求指导新建仓库。已核对 GitHub 当前官方建库说明，建议 `winet-group` 项目仓库、Public（免费 Pages 路线）、不初始化 README/gitignore/license；公开性仍以用户实际选择为准。
- 用户随后报告仓库创建完成。本轮检查本地 Git 状态干净且没有远程地址，因此不能从本地取得仓库链接；已将进度更新为“用户已创建，待核验”，未标记为验收通过。

### 部署前待补信息

用户后续提供完整仓库链接（例如 `https://github.com/<owner>/winet-group`）后，只读核对实际 Owner、名称、可见性及仓库状态，无需重复创建。这不阻塞本地 F01。内容维护者和后台认证方式仍待后续任务确定。

本轮授权范围是指导用户创建空仓库，不是 agent 代为登录或操作远程。整体验收后才上传 GitHub 的要求继续有效，本轮不上传代码、不启用 Pages。国内外实际访问效果也需在后续验证。

## 已取消任务 D01：域名调研历史（以下不再执行）

用户于 2026-09-15 取消购买，关闭该任务；没有注册域名或付款。下述为取消前的调研记录，不是当前待办。不得继续要求确认域名费用或学校持有人。

取消前状态：已核对 `winetgroup.tech` 查询截图及报价，正在讨论学校作为域名持有者的问题；尚未下单。

### 本任务范围

比较与 Winet Group 相符的名称、查询注册记录与价格、说明部署兼容性，并指导用户在注册商页面核对结果。维护本任务文档及本地 Git 记录属于本次调研交付。

### 已完成

- 确认用户以名称为先，看到价格后再决定。
- 查询 IANA RDAP 引导表，再对 `.group`、`.org`、`.com` 使用相应注册局接口交叉核查。
- 确认 `winetgroup.com` 已注册；`winet.group`、`winetgroup.org` 未找到注册局记录，但尚未确认可购买。
- 读取 Porkbun 的普通后缀价格、阿里云注册与备案说明、工信部域名后缀信息。
- 建立协作规则、需求、进度和域名调研文档；已初始化本地文档仓库。初始提交为 `c954a5f`；后续变更见 `git log`。
- 用户追加询问 `winetgroup.tech`。已核查 `.tech` 普通参考价格及工信部后缀列表；随后用户提供阿里云查询截图，显示首年 8 元、续费 259 元/年和“立即注册”。尚无购买或最终选择确认。
- 用户进一步询问是否以学校作为所属方。已核查阿里云单位实名认证材料、持有者与联系人的区别、备案主体匹配要求；已记录学校持有的条件性建议，未把问询写成授权或决定。

### 验证及限制

- `.com` 结果包含 `application/rdap+json`、`objectClassName=domain`、匹配的 `ldhName` 和注册事件，足以确认已注册。
- `.group`、`.org` 注册局接口返回 HTTP 404；仅表明未找到记录，不能排除保留或溢价名称。
- `.cn` 在本次 IANA RDAP 引导信息中没有对应服务，不能根据 rdap.org 的 404 判定可注册。
- `.tech` 的 IANA 引导信息指向 Radix；本机请求因吊销检查服务不可达失败，网页工具也未读取成功，未关闭证书验证。之后通过用户截图补充查询页证据，最终是否能注册仍以订单结果为准。
- 阿里云具体报价已从用户截图核查，未将此前 Porkbun 的普通后缀价当作阿里云具体名称报价。三年与五年按当前续费价估算为 526 元和 1044 元，不是多年订单或锁价承诺。
- 浏览器扩展通道此前返回无可用浏览器；本任务采用公开网页及 HTTP 查询，未操作用户登录或付款。
- 没有注册域名，没有创建注册商账户，没有发布网站或上传 GitHub。
- 五份文档已检查存在且非空，本地 Markdown 链接全部有效，Git 暂存区差异检查通过。当前没有应用代码，无应用测试可运行。
- 环境未配置 Git 作者身份；本次文档提交使用单次命令指定的 `Codex <codex@localhost>`，不冒用用户身份，也不修改全局 Git 配置。

### 历史下一步（已取消，不再执行）

用户已提供查询截图，不再要求其重复查询。当前等待用户确认是否以 `winetgroup.tech` 为主域名，并接受首年 8 元、当前续费 259 元/年。`winet.group` 仍是对比候选。若名称或费用不合适，在 D01 内继续比较。

先回应并澄清学校持有问题：学校名称、所在地、校内管理要求及是否已获允许以学校名义注册尚未知。不能直接代填学校主体，也不能默认导师同意即可代替校方要求的授权。建议学校认可的官网按校方制度确定域名持有者和实际管理员。

拿到具体报价后，先让用户确认域名、渠道及费用，再指导账户、注册主体、年限和付款。不得把确认域名偏好等同于付款授权。

域名购买后的验收依据应包括用户控制台显示的域名、注册成功状态、到期日期以及用户确认；尚未发生。

### 后续任务

页面内容清单、完整技术方案、前端初始化与实现、内容后台、完整验收和正式发布均待逐项安排与用户确认。当前仅有文档，不能当作网站已初始化或架构已确定。
