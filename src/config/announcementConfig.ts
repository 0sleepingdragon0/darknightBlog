import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	title: "站点开张了",
	content:
		"欢迎来到darknight的博客",
	closable: true,
	links: [
		{
			enable: true,
			text: "读第一篇",
			url: "/posts/hello-world/",
			external: false,
		},
	],
};
