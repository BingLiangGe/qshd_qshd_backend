
/**
 * Created by C:\Users\Administrator on 2020/07/07.
 */

import makeApi from './index';

export const api = {
	// query: '/question/questionRecord/list',
	query: '/question/questionRecord/listDetail',
	update: '/question/questionRecord/insertOrUpdate',
	updateIsTop: '/question/questionRecord/updateIsTop',
	delete: '/question/questionRecord/delete',
	refreshQuestion: '/question/questionRecord/udesk/getCustomFields',
};

export const defaultData = {
	query: {
		size: 20,
		current: 1,
	}
};

const services = makeApi(api);

export default services;
