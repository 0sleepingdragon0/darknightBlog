/**
 * 首页开屏动画的访客偏好设置。
 *
 * 这些值只保存在访客自己的浏览器里，不会改变站点构建配置；这样每个人
 * 都可以选择是否播放开屏动画，以及自己喜欢的角色。
 *
 * 本站素材：角色立绘与背景图由站长提供（绯雪），放在
 * `public/assets/images/home-intro/` 下；背景图按桌面/移动端拆成上下横幅。
 * 换成自己的图时保持同样的文件名/宽高比即可，不需要改组件。
 */
export const homePortfolioIntroSettings = {
	enabledStorageKey: "darknight.home-portfolio-intro-enabled.v1",
	characterStorageKey: "darknight.home-portfolio-intro-character.v1",
	topBannerStorageKey: "darknight.home-portfolio-intro-top-banner.v1",
	bottomBannerStorageKey: "darknight.home-portfolio-intro-bottom-banner.v1",
	defaultEnabled: true,
	defaultCharacterId: "character-feixue",
	defaultTopBannerId: "feixue-snow",
	defaultBottomBannerId: "feixue-snow",
	defaultMobileTopBannerId: "feixue-snow",
	defaultMobileBottomBannerId: "feixue-snow",
	banners: {
		desktop: {
			top: [
				{
					id: "feixue-snow",
					label: "绯雪·雪夜",
					src: "/assets/images/home-intro/banner-top.webp",
				},
			],
			bottom: [
				{
					id: "feixue-snow",
					label: "绯雪·雪夜",
					src: "/assets/images/home-intro/banner-bottom.webp",
				},
			],
		},
		mobile: {
			top: [
				{
					id: "feixue-snow",
					label: "绯雪·雪夜",
					src: "/assets/images/home-intro/banner-mobile-top.webp",
				},
			],
			bottom: [
				{
					id: "feixue-snow",
					label: "绯雪·雪夜",
					src: "/assets/images/home-intro/banner-mobile-bottom.webp",
				},
			],
		},
	},
	characters: [
		{
			id: "character-feixue",
			label: "绯雪·拔刀",
			src: "/assets/images/home-intro/character-feixue.webp",
			thumbnail: "/assets/images/home-intro/character-feixue.webp",
		},
		{
			id: "character-feixue-gown",
			label: "绯雪·红袍礼服",
			src: "/assets/images/home-intro/character-feixue-gown.webp",
			thumbnail: "/assets/images/home-intro/character-feixue-gown.webp",
		},
	],
};

export type HomePortfolioIntroCharacter =
	(typeof homePortfolioIntroSettings.characters)[number];

export const homePortfolioIntroCharacterIds: readonly string[] =
	homePortfolioIntroSettings.characters.map((character) => character.id);
