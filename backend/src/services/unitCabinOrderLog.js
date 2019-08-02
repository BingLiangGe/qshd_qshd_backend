
/**
 * Created by C:\Users\admin on 2019/08/02.
 */

import makeApi from './index';

export const api = {
	query: '/order/orderBase/doorOrderPage',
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
