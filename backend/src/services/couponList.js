
/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import makeApi from './index';

export const api = {
	query: '/coupon/coupon/list',
	detail: '/coupon/couponData/financialRecord',
	addCoupon: '/coupon/coupon/add',
	detailListQuery: '/coupon/couponData/list',
	update: '/coupon/coupon/update',
	grant: '/coupon/coupon/grant',
    getDetail: '/coupon/coupon/detail'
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
