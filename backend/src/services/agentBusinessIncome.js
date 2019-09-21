
/**
 * Created by C:\Users\admin on 2019/09/21.
 */

import makeApi from './index';

export const api = {
	query: '/flow/agentBillDetail/list',
	queryData: '/flow/agentBillDetail/bill/detail',
	detail: '/flow/agentBillDetail/user/list',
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
