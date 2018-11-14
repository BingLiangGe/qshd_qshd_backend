
/**
 * Created by C:\Users\CH_Wang on 2018/11/13.
 */

import makeApi from './index';

export const api = {
	query: '/device/cabinetEnergy/dayList',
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
