
/**
 * Created by C:\Users\admin on 2019/04/17.
 */

import makeApi from './index';

export const api = {
	query: '/coupon/coupon/approval/list',
	detail: '/coupon/coupon/approval/detail',
	update: '/coupon/coupon/approval',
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
