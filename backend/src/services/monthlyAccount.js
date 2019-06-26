
/**
 * Created by C:\Users\admin on 2019/06/25.
 */

import makeApi from './index';

export const api = {
	query: '/capital/flow/ledgerlist',
	detail: '/capital/flow/list',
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
