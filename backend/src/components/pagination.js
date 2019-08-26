/**
 * 分页器公用配置
 */

export default function getPagination(obj) {
	const base = {
        simple: window.innerWidth < 450,
		defaultCurrent: 1,
		showTotal: total => `总共 ${total} 项`,
		showSizeChanger: true,
		showQuickJumper: true,
		pageSizeOptions: ['20', '40', '60', '100'],
		defaultPageSize: 20,
	};
	return { ...base, ...obj };
}
