
/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import makeApi from './index';

export const api = {
	query: '/device/deviceLose/list',
	detail: '/device/battery/detail',
  export:'/device/deviceLose/export',
};

export const defaultData = {
	query: {
		size: 10,
		current: 1,
		asc: false,
		orderByField: 'ctime'
	}
};

const services = makeApi(api);

export default services;
