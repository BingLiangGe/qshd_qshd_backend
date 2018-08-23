
/**
 * Created by lcchen on 2018/08/20.
 */

import makeApi from './index';

export const api = {
	query: '/packages/order/list',
	detail: '/detail',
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
