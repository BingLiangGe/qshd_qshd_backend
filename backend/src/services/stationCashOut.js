
/**
 * Created by C:\Users\admin on 2019/06/10.
 */

import makeApi from './index';

export const api = {
	query: '/station/extract/list',
	operate: '/station/extract/handle',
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
