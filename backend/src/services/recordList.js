
/**
 * Created by C:\Users\admin on 2018/12/25.
 */

import makeApi from './index';

export const api = {
	query: '/settlement/statistics/list',
	detail: '/settlement/statistics/countListByMonth',
	getAllMsg: '/settlement/statistics/nowCount',
};

export const defaultData = {
	query: {
		size: 10,
		current: 1,
		asc: false,
		orderByField: 'utime'
	}
};

const services = makeApi(api);

export default services;
