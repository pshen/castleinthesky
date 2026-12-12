// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// ─── 部署地址 ────────────────────────────────────────────────
// 网站使用自己的域名 castleinthesky.blog（在 GitHub 仓库 Settings → Pages → Custom domain 里绑定）。
// 如果以后不用自定义域名了，改回 SITE = 'https://pshen.github.io'，BASE = '/personal-website'。
const SITE = 'https://castleinthesky.blog';
const BASE = '/';

export default defineConfig({
	site: SITE,
	base: BASE,
	trailingSlash: 'always',
	integrations: [sitemap()],
	image: {
		// 文章里的图片自动生成多种尺寸（srcset），手机只下载小图
		layout: 'constrained',
		responsiveStyles: true,
	},
	markdown: {
		shikiConfig: {
			// 代码高亮：跟随系统浅色 / 深色
			themes: { light: 'github-light', dark: 'github-dark' },
			wrap: false,
		},
	},
});
