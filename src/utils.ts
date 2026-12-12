const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** 给站内链接加上 base 前缀，例如 url('/blog/') → '/personal-website/blog/' */
export function url(path = '/') {
	return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function formatDate(date: Date) {
	return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
}

/** 估算阅读时间（中文按 400 字/分钟，英文按 200 词/分钟） */
export function readingTime(text = '') {
	const cjk = (text.match(/[一-鿿]/g) || []).length;
	const words = text.replace(/[一-鿿]/g, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(cjk / 400 + words / 200));
}

/** 标签在网址里的写法：小写，斜杠和空格换成 -（例如 "Panasonic 20mm f/1.7" → "panasonic-20mm-f-1.7"） */
export function tagSlug(tag: string) {
	return tag.toLowerCase().trim().replace(/[\s/\\?#%]+/g, '-');
}
