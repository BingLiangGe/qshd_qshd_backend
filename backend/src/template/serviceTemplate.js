
/**
 * Created by appAuthor on appTime.
 */

import makeApi from './index';

export const api = {
	query: '/list',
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
