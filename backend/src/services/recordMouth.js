
/**
 * Created by C:\Users\admin on 2018/12/26.
 */

import makeApi from './index';

export const api = {
	query: '/settlement/statistics/countListByMonth',
	detail: '/regression/statistics/list',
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
