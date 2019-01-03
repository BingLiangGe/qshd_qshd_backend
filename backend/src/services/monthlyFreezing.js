
/**
 * Created by C:\Users\admin on 2018/12/29.
 */

import makeApi from './index';

export const api = {
	query: '/sysConfPackage/list',
	detail: '/sysConfPackage/detail/list',
	add: '/sysConfPackage/add',
	getCity: '/fee/feeStandard/getCity',
	remove: '/sysConfPackage/delete',
	edit: '/sysConfPackage/update',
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
