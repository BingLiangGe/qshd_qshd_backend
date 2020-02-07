
/**
 * Created by C:\Users\Peng on 2020/02/07.
 */

import makeApi from './index';

export const api = {
	query: '/station/amountdetails',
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
