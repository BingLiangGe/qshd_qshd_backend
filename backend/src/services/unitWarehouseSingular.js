
/**
 * Created by C:\Users\admin on 2019/07/24.
 */

import makeApi from './index';

export const api = {
	query: '/device/door/log/list',
    getDoorVersion: '/device/door/log/getDoorVersion',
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
