
/**
 * Created by C:\Users\10676 on 2018/10/30.
 */

import makeApi from './index';

export const api = {
	query: '/list',
	detail: '/detail',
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
