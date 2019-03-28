
/**
 * Created by C:\Users\admin on 2019/03/27.
 */

import makeApi from './index';

export const api = {
	query: '/protocol/userProtocol/list',
	create: '/protocol/userProtocol/add',
	editor: '/protocol/userProtocol/update',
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
