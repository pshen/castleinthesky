import path from 'node:path';
import type { ImageMetadata } from 'astro';
import type { CollectionEntry } from 'astro:content';

// 所有文章文件夹里的图片，构建时用来给首页找“第一张图”
const images = import.meta.glob<{ default: ImageMetadata }>(
	'/src/content/blog/**/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp,gif,avif}',
	{ eager: true },
);

/** 文章的第一张本地图片（有封面就用封面） */
export function firstImage(post: CollectionEntry<'blog'>): ImageMetadata | undefined {
	if (post.data.cover) return post.data.cover;
	if (!post.filePath) return;
	const dir = path.posix.dirname('/' + post.filePath.replace(/\\/g, '/').replace(/^\.?\//, ''));
	for (const m of (post.body ?? '').matchAll(/!\[[^\]]*\]\(<?([^)\s>]+)>?\)/g)) {
		const src = decodeURI(m[1]);
		if (/^[a-z]+:\/\//i.test(src)) continue;
		const hit = images[path.posix.normalize(path.posix.join(dir, src))];
		if (hit) return hit.default;
	}
}

/** 文章开头几行文字（去掉 Markdown 标记），中文约 160 字 */
export function excerpt(post: CollectionEntry<'blog'>, max = 160) {
	const text = (post.body ?? '')
		.replace(/```[\s\S]*?```/g, ' ') // 代码块
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // 图片
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // 链接只留文字
		.replace(/^#+\s.*$/gm, ' ') // 小标题
		.replace(/^\s*\|.*$/gm, ' ') // 表格
		.replace(/^\s*[-*>]+\s?/gm, '') // 列表、引用
		.replace(/[*_`~]|（此处原有一张图片，原图已失效）/g, '')
		.replace(/\s+/g, ' ')
		.trim();
	// 按“字宽”截断：汉字算 1，英文字母算 0.5
	let w = 0;
	let i = 0;
	for (; i < text.length && w < max; i++) w += /[\u0000-ÿ]/.test(text[i]) ? 0.5 : 1;
	return i < text.length ? text.slice(0, i).replace(/\s+\S*$/, '') + '…' : text;
}
