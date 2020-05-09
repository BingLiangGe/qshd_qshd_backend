
/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import makeApi from './index';

export const api = {
	query: '/warning/warningEarlyConfig/warninglist',
	create: '/warning/warningEarlyConfig/warningconfigAdd',
	remove: '/warning/warningEarlyConfig/warningconfigDeleted',
    warningConfigEnum: '/warning/warningEarlyConfig/warningConfigEnum',
	modify: '/warning/warningEarlyConfig/warningconfigEdit',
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
