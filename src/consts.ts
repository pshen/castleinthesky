// 站点的基本信息 —— 改这里就行
export const SITE_TITLE = '天空之城';
export const SITE_DESCRIPTION = '摄影、代码和新技术的随手记录。';
export const AUTHOR = 'Chenjun Shen';
export const GITHUB_URL = 'https://github.com/pshen';

// 首页每页显示几篇文章
export const PAGE_SIZE = 8;

// 评论（giscus，评论保存在 GitHub 仓库的 Discussions 里）
// repoId / categoryId 可以在 https://giscus.app 填入仓库名后自动生成；留空则不显示评论区
export const GISCUS = {
	repo: 'pshen/personal-website',
	repoId: 'R_kgDOWPpAlQ',
	category: 'Announcements', // 用“公告”类型的分类：只有你和 giscus 能新建讨论，别人只能回复
	categoryId: 'DIC_kwDOWPpAlc4DNUXv',
};
