
/**
 * Created by C:\Users\CH_Wang on 2018/11/19.
 */

import makeApi from './index';

export const api = {
	query: '/device/record/list',
};

export const defaultData = {
	query: {
		size: 20,
		current: 1,
		asc: false,
		orderByField: 'ctime'
	}
};

const services = makeApi(api);

export default services;
