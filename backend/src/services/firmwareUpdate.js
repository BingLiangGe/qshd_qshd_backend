
/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import makeApi from './index';

export const api = {
	query: '/device/cabinet/ota/list',
	create: '/device/cabinet/ota/package/create',
	remove: '/device/cabinet/ota/package/delete',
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

const {
    query,
    create,
    remove,
} = api

export {
    query,
    create,
    remove,
}

export default services;
