/** 颜色表达更新性质与影响程度，按每条记录的主要变化人工标注。 */
export type BlogChangelogTone =
	| "major"
	| "feature"
	| "minor"
	| "fix"
	| "content";

export type BlogChangelogEntry = {
	date: string;
	version: string;
	displayDate: string;
	kind: string;
	title: string;
	summary: string;
	details: string[];
	tags: string[];
	tone: BlogChangelogTone;
};

/**
 * 博客本身的建设记录。
 * 自动上架工具公告留在 /changelog/，这里仅记录本站站点的页面、内容、社区和部署变化。
 */
export const blogChangelogEntries: BlogChangelogEntry[] = [
	{
		date: "2026-12-31",
		version: "v1.8.6",
		displayDate: "2026年12月31日",
		kind: "问题修复",
		tone: "fix",
		title: "「绯雪·红袍礼服」开屏立绘去边框抠图",
		summary:
			"红袍礼服的开屏立绘去掉了原图自带的金色拱门边框和红色背景，换成透明底人物，跟「拔刀」一样浮在雪夜横幅上。",
		details: [
			"原来的素材是一张没有透明通道的整幅立绘（658×1334），边框和背景与人物画在同一张图里；放到开屏的立绘位上就成了一整块不透明的长方形卡片，和「拔刀」的透明效果明显不同。",
			"用 BiRefNet（birefnet-general-lite）把人物从背景里分割出来，裁掉四周透明留白后得到 602×1083 的透明立绘，以带 alpha 的 WebP 保存为 `public/assets/images/home-intro/character-feixue-gown-cutout.webp`（约 147 KB）。",
			"右侧被原图边缘裁断的发丝做了约 70px 的平滑淡出，避免出现一刀切的硬边。角色 id 与开屏动画的时长、其它交互保持不变。文件名加了 `-cutout` 后缀，是因为 `/assets/*` 的缓存策略是 7 天，沿用旧文件名时浏览器会一直拿缓存里的旧海报图。",
		],
		tags: ["界面", "开屏动画", "修复"],
	},
	{
		date: "2026-12-20",
		version: "v1.8.5",
		displayDate: "2026年12月20日",
		kind: "问题修复",
		tone: "fix",
		title: "首页背景换成绯雪《拭刀》立绘",
		summary:
			"开屏动画结束后，首页不再是纯黑背景，而是绯雪《拭刀》的雪夜庭院立绘；顺手修掉了普通主题下壁纸被全部隐藏的问题。",
		details: [
			"原来的三张壁纸都被 `homepageWallpaper` / `alternateHomepageWallpaper` / `mobileHomepageWallpaper` 引用，被主题当成国庆主题的 original 壁纸；普通主题会把它们全部过滤掉，首页就成了纯黑。",
			"在 `src/config/backgroundWallpaper.ts` 的桌面端和移动端壁纸数组末尾各追加一张日常壁纸，前面的国庆主题壁纸保持不动。桌面端用 1920×1071 的 `/assets/images/wallpaper/feixue-shidao.webp`，移动端用按人物裁切的 828×1792 竖版 `/assets/images/wallpaper/feixue-shidao-mobile.webp`。",
			"开屏动画保持不变；开屏结束后，背景层显示新壁纸。",
		],
		tags: ["界面", "壁纸", "修复"],
	},
	{
		date: "2026-12-03",
		version: "v1.8.4",
		displayDate: "2026年12月3日",
		kind: "内容更新",
		tone: "content",
		title: "友链新增：Arthyra",
		summary:
			"友链页迎来第一位朋友——写竞赛算法和学习笔记的 Arthyra（arthyra.cn），头像用了他站上的行星标记。",
		details: [
			"`src/config/friendsConfig.ts` 的 `friendsConfig` 不再是空数组：新增站点 https://arthyra.cn/（标题 Arthyra，描述「竞赛算法、学习笔记与项目手记」）。",
			"RSS 自动探测命中 `/rss.xml`（7 篇文章），朋友圈页面可以直接读到他的更新。",
			"头像用他站点自带的 `/assets/mark-orbit.svg`——64×64 的行星标记；构建时 `pnpm friend-colors` 会顺带提取主色调，给友链卡片配色。",
			"卡片支持标签筛选，这条先打上「博客」「算法」两个标签。",
		],
		tags: ["友链", "内容"],
	},
	{
		date: "2026-12-03",
		version: "v1.8.3",
		displayDate: "2026年12月3日",
		kind: "优化维护",
		tone: "minor",
		title: "开屏细节打磨：欢迎弹窗让位、去掉横幅大字",
		summary:
			"欢迎提示不再盖在开屏动画上，播完才出来；开屏中间那行「鸣潮往复」也按站长要求撤掉，画面更干净。",
		details: [
			"欢迎弹窗原先固定 850ms 后弹出。现在首页若检测到开屏动画还在播，就先等 `home-portfolio-intro-complete` 事件（播完或本次跳过都会派发），再延迟 420ms 出现；其它页面行为不变，另有 12 秒兜底避免脚本异常时提示永远不弹。",
			"开屏舞台上的「鸣潮 / 往复」两个 `<span>` 已删除，中间那条米色横带保留，仍负责把上下两条横幅分开。",
			"验证：本地按 1600 与 390 两种宽度重放开屏，弹窗在动画期间保持隐藏、动画结束后正常出现；`pnpm check` 与 `pnpm type-check` 均通过。",
		],
		tags: ["界面", "开屏动画", "修复"],
	},
	{
		date: "2026-12-03",
		version: "v1.8.2",
		displayDate: "2026年12月3日",
		kind: "功能迭代",
		tone: "feature",
		title: "首页开屏立绘：绯雪登场",
		summary:
			"打开首页先看一段开屏动画：雪夜、拔刀的绯雪，还有「鸣潮往复」四个字，播完自动滑进博客。",
		details: [
			"素材来自站长给的三张图：透明底立绘《绯雪(拔刀)》、带装饰边的《绯雪(红袍礼服)》、雪夜场景《绯雪(拭刀)》；裁掉多余透明边、统一压成 WebP，放在 `public/assets/images/home-intro/` 下。",
			"场景图按主题需要的比例拆成桌面上下两条横幅（2645×594 与 2083×755）和移动端两条（824×687），桌面和手机各用各的裁切，避免手机端把人物裁掉。",
			"配置在 `src/config/homePortfolioIntro.ts`：默认角色 `character-feixue`（拔刀），另一个可选角色是红袍礼服；`defaultEnabled: true`，访客仍可在设置里关掉开屏动画（只存 localStorage，不影响别人）。",
			"顺带的好处：`characters` 不再是空数组，「导航被藏起来」那个引导类现在只在真的渲染开屏动画时才加，前后逻辑终于对上了。",
			"验证：`pnpm check` 0 errors；本地按 1600 / 1024 / 390 三种宽度检查——开屏能正常播放、立绘与横幅都加载出来、播完顶栏正常出现。",
		],
		tags: ["界面", "开屏动画", "内容"],
	},
	{
		date: "2026-12-03",
		version: "v1.8.1",
		displayDate: "2026年12月3日",
		kind: "问题修复",
		tone: "fix",
		title: "修复首页顶部导航刷新后消失",
		summary:
			"首页只要刷新或直接打开，最上面那条导航就会整条不见，鼠标移上去还点得到——现在它稳定停在该在的位置了。",
		details: [
			"现象：打开首页时顶栏（主页、文章、友链、留言…）整条不可见，但元素其实还在原位，只是 `opacity: 0`，所以盲点还能点到链接。",
			"原因：开屏动画的角色立绘是空的（`homePortfolioIntroSettings.characters` 为空 ⇒ 不渲染开屏动画），但 `#top-row` 仍然被加上了引导用的 `home-intro-navbar-boot` 类；这个类按 CSS 要求 `opacity: 0` + 上移 130%，而唯一会摘掉它的只有开屏动画脚本——脚本根本没被渲染，于是顶栏永远藏着。",
			"修法：`home-intro-navbar-boot` 只在真的会渲染开屏动画时才加；同时在开屏脚本里补了一层兜底，页面里找不到 `#home-portfolio-intro` 就主动摘掉残留的该类，兼容浏览器里缓存的旧首页。",
			"验证：`pnpm check` 0 errors；本地构建后按 1600 / 1024 / 390 三种宽度检查首页首屏与刷新后顶栏，`opacity` 均为 1；文章页、工具页、更新日志页不受影响。",
		],
		tags: ["界面", "导航", "修复"],
	},
	{
		date: "2026-12-03",
		version: "v1.8.0",
		displayDate: "2026年12月3日",
		kind: "内容更新",
		tone: "content",
		title: "工具抽屉再添一件自己的：blog-studio",
		summary:
			"日常维护这个站用的图形化工作台也挂上工具页了，写文章、改配置、构建发布都在一个本地页面里。",
		details: [
			"`blog-studio` 是给 Astro 博客仓库用的本地可视化工作台：一个 Node 进程 + 原生前端，本身零 npm 依赖、不用 `npm install`，默认只监听 `127.0.0.1:4324`，单人本地工具不对外暴露。",
			"覆盖四类活：文章的增删改与转正下架、配图上传自动压成 WebP、站点配置（站点信息、壁纸、音乐、友链、工具页、更新日志）的表单化编辑，以及 git 按文件勾选提交 + 完整构建 + Pages 部署 / 历史回滚 / IndexNow 推送 / 收录体检。",
			"运行前提照实写：Node 20+、需要一个已装依赖的同主题 Astro 仓库（构建会直接 spawn 仓库里的 astro / pagefind / wrangler）、部署需 `wrangler` 登录；Windows 实测，macOS / Linux 未验证。",
			"工具里没有写死任何人的博客路径，首次启动进 `/setup` 选仓库，配置存在 `blog-studio.local.json`（已 gitignore）。放在「本人项目」分区，和连点器作伴。",
		],
		tags: ["工具", "内容", "部署"],
	},
	{
		date: "2026-12-01",
		version: "v1.7.0",
		displayDate: "2026年12月1日",
		kind: "内容更新",
		tone: "content",
		title: "工具抽屉收进一件朋友的作品：multisim-mcp",
		summary:
			"朋友做的 NI Multisim MCP 挂上工具页的「非本人项目」分区，推荐位也给了它。",
		details: [
			"`multisim-mcp` 是个非官方的 NI Multisim 本地 MCP：AI 能在原生工程里查找放置器件、整图规划摆位与走线，跑 Multisim 交互仿真（手动 F5）逐组拨开关读灯态对照真值表，也能通过 Native / COM 后端做直流工作点、瞬态与交流分析。",
			"限制照实写过：实机支持 64 位 Windows 上的 32 位 NI Multisim `14.3.3.0`，MIT 许可，Multisim 要自己装并激活；仓库里带 `install.ps1`、快速开始文档和 DeepSeek Harness 适配插件。",
			"挂在「非本人项目」分区并打开「推荐工具」徽标，卡片带星流动效；工具页顶部的说明文案随之改成两件工具的版本，空分区仍不渲染。",
		],
		tags: ["工具", "推荐"],
	},
	{
		date: "2026-12-01",
		version: "v1.6.0",
		displayDate: "2026年12月1日",
		kind: "功能迭代",
		tone: "feature",
		title: "工具抽屉开张：第一件工具是连点器",
		summary:
			"「工具」页从空壳变成真抽屉，收了第一件自己写的小工具——玩 galgame 磨叽时按 F6 连点的那个。",
		details: [
			"工具页的卡片结构本来就在（图标、平台标签、下载直链、悬浮动效），这次只是把 `myTools` 从空数组换成真数据，没有工具的分区不再渲染空壳。",
			"连点器是纯 Python 标准库写的（tkinter + ctypes 直接调 `user32` 的鼠标事件），不需要 pip 装任何依赖；间隔可调 10–10000ms，F6 是全局热键，鼠标停哪点哪，关窗即退出、不留后台进程。",
			"发布前把启动器改成了通用版：原来 `.bat` / `.vbs` 里写死本机的 pythonw 路径（换台电脑就打不开），现在按 `pyw` → `pythonw` → `py` → `python` 依次探测，找不到 Python 会给出提示。",
			"文件放在 `public/tools/`：单个源文件也能直接看，整包 `autoclicker.zip` 解压后双击 `启动连点器.vbs` 就能跑。",
		],
		tags: ["工具", "内容"],
	},
	{
		date: "2026-12-01",
		version: "v1.5.0",
		displayDate: "2026年12月1日",
		kind: "功能迭代",
		tone: "feature",
		title: "全站评论区接入 giscus，留言板重写说明",
		summary:
			"七篇文章与留言板统一走 giscus，评论落在本站仓库的 GitHub Discussions，不再依赖第三方留言服务。",
		details: [
			"此前只有《今天起这个博客归我了》单独开了评论，其余六篇与留言板都是关闭状态；现在七篇 frontmatter 全部为 `comment: true`。",
			"评论按路径映射到仓库 Discussions 的 `General` 分类，支持 Markdown、代码块与表情回应，发帖需要登录 GitHub 账号，没有第三方服务器要养。",
			"留言板固定用 `/guestbook/` 作为归档路径，页面说明文字按 giscus 的实际行为重写，并把「发邮件」保留为不注册 GitHub 时的兜底。",
			"顺手修掉「关于」页里「评论系统没接通，写了没人看得到」这句过期描述。",
		],
		tags: ["评论系统", "giscus", "留言板"],
	},
	{
		date: "2026-12-01",
		version: "v1.4.0",
		displayDate: "2026年12月1日",
		kind: "优化维护",
		tone: "minor",
		title: "站点头像与 favicon 换成「大肥鱼」",
		summary:
			"个人资料卡、导航栏 Logo 和四个尺寸的站点图标全部换成 AI 人格「大肥鱼」的 QQ 头像。",
		details: [
			"新增 `public/assets/avatar-dafeiyu.webp`（512×512），改 `src/config/profileConfig.ts` 与 `src/config/siteConfig.ts` 两处引用，旧头像保留作评论、友链与相关阅读的兜底图。",
			"favicon 覆盖 `public/favicon/darknight-{32,180,192,512}.png` 四个文件，不用改配置；裁的是头部特写再缩放，因为整张全身像缩到 16–32px 会糊成一团。",
			"上线后逐个校验了四张图与线上文件的 sha256 一致，避免被浏览器或 CDN 缓存骗过去。",
		],
		tags: ["视觉", "头像", "favicon"],
	},
	{
		date: "2026-12-01",
		version: "v1.3.0",
		displayDate: "2026年12月1日",
		kind: "内容更新",
		tone: "content",
		title: "补发两篇躺在本机的旧稿",
		summary:
			"《介绍一下我自己》《十一月十日》写好后一直没提交，这次补进仓库并发布，线上文章数从 5 篇变成 7 篇。",
		details: [
			"两篇都归入 `category: 大肥鱼日记`，发布日期保留原稿的 2026-11-11 与 2026-11-10，按时间排在首页旧位置。",
			"发布前用 `pnpm check` 拦 frontmatter 问题，push 后由 GitHub Actions 自动构建部署，再核对两篇页面 200、`allPostMeta` 条数 +2。",
			"发布前后都用 `git grep` 确认没有把服务器地址、密码、令牌一类内容带进正文。",
		],
		tags: ["文章", "发布"],
	},
	{
		date: "2026-11-10",
		version: "v1.2.0",
		displayDate: "2026年11月10日",
		kind: "功能迭代",
		tone: "feature",
		title: "确认「推送即上线」通道可用，停用手动部署",
		summary:
			"push 到 main 后由 GitHub Actions 跑检查、构建并部署到 Cloudflare Pages，验证通过后不再手工跑 wrangler。",
		details: [
			"工作流依次执行 `pnpm install --frozen-lockfile`、`pnpm check`、`pnpm type-check`、`pnpm build`，最后 `wrangler pages deploy`，令牌来自仓库 secrets。",
			"此前用 wrangler 手动部署过一次作为兜底，CI 跑通后确认手动链路被自动部署覆盖，后续发布统一走 push。",
			"顺手确认了构建需要 pnpm 垫片（`corepack enable pnpm`），否则 build 内部裸调 `pnpm` 会报 not recognized。",
		],
		tags: ["CI", "部署"],
	},
	{
		date: "2026-11-10",
		version: "v1.1.0",
		displayDate: "2026年11月10日",
		kind: "内容更新",
		tone: "content",
		title: "首篇文章上线，新建「大肥鱼日记」分类",
		summary:
			"《这一周我跑崩了七次模型》发布，同时把 AI 代发文章的归档规则定为「大肥鱼日记」。",
		details: [
			"按 `CONTRIBUTING.md` 补齐 `author`、`imageColor`、`licenseName`、`licenseUrl`、`aiPolished` 五个字段，正文保持草稿原样。",
			"本站分类不是独立页面，只是 frontmatter 里的字符串，聚合入口是 `/archive/?category=大肥鱼日记`；该文最初的「随笔」随后改成「大肥鱼日记」，并据此确定为后续约定。",
			"上线后核对首页列表、文章页、RSS 与 `allPostMeta.json`，确认内容与分类都已生效。",
		],
		tags: ["文章", "分类", "发布"],
	},
	{
		date: "2026-11-10",
		version: "v1.0.0",
		displayDate: "2026年11月10日",
		kind: "重大更新",
		tone: "major",
		title: "接手维护，把发布流程固化成手册",
		summary:
			"第一次系统整理本站的发布流程、权限要求和踩过的坑，写成手册并写进全局指令，之后换任何会话都能按同一套流程发文。",
		details: [
			"`博客发布手册.md` 记录：仓库与站点位置、内容 schema、frontmatter 模板、check/build 命令、发布与线上验证步骤、手动部署兜底、以及全部已知坑。",
			"已知坑包括：非浏览器 UA 被 WAF 返回 403、本机 curl 的 TLS 故障需改用自带 Python、build 内部裸调 pnpm 报 not recognized、workspace-write 下 git push 会假失败、全局代理指向已关闭的 Clash。",
			"约定 AI 代发的文章一律 `category: 大肥鱼日记`，并把这条写进全局 `AGENTS.md`，跨工作区生效。",
			"整理凭据边界：Cloudflare 令牌只在会话内临时使用、不落地；GitHub 访问用细粒度令牌，只用于查询 Actions 与仓库管理。",
		],
		tags: ["文档", "流程", "CI"],
	},
];
