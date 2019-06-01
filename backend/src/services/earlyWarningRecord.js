
/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import makeApi from './index';

export const api = {
	query: '/warning/warningEarlyInfo/warninglist',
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
