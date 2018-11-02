
/**
 * Created by C:\Users\qshd-tester on 2018/10/29.
 */

import makeApi from './index';

export const api = {
	query: '/device/cabinet/cabinetDoorFaultList',
	detail: '/detail',
	setCabinet:'/device/cabinet/setCabinetDoorEnableStatus',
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
