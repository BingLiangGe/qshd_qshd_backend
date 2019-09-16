
/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import makeApi from './index';

export const api = {
	query: '/title/list',
	add: '/title/add',
	edit: '/title/edit',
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
