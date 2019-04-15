
/**
 * Created by C:\Users\admin on 2019/04/03.
 */

import makeApi from './index';

export const api = {
	query: '/device/cabinet/list/android',
	detail: '/device/cabinet/log/list',
};

export const defaultData = {
	query: {
		size: 20,
		current: 1,
		asc: false,
		orderByField: 'utime'
	}
};

const services = makeApi(api);

export default services;
