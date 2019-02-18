import { request } from '../configs';
import makeApi from './index';

export const defaultData = {
	query: {
		searchCount: true,
		openSort: true,
		isAsc: false,
		orderByField: 'utime',
		current: 1,
		size: 20,
	}
};

const api = {
	create: '/device/deviceLaunchArea/add',
	update: '/device/deviceLaunchArea/update',
	remove: '/device/deviceLaunchArea/delete',
	getMaintainerList: '/device/deviceLaunchArea/maintainer',
	assign: '/device/deviceLaunchArea/associatedOperator',
	listByOperator: '/device/deviceLaunchArea/listByOperator',
	query: '/device/deviceLaunchArea/list'
};

const services = makeApi(api);

services.listByOperator = async function listByOperator(params) {
	const res = await request({
		url: api.listByOperator,
		method: 'post',
		data: params,
	});
	if (res.data && res.data.records) {
		res.data.records = res.data.records.map(d => {
			const { deviceLaunchArea, ...other } = d;
			return { ...deviceLaunchArea, ...other };
		});
	}
	return res;
};

async function query(params) {
	const res = await request({
		url: api.query,
		method: 'post',
		data: params || defaultData.query,
	});
	if (res.data && res.data.records) {
		res.data.records = res.data.records.map(r => {
			const { deviceLaunchArea, ...other } = r;
			return { ...deviceLaunchArea, ...other };
		});
	}
	return res;
};

services.query = query;

const {
	create,
	update,
	remove,
	getMaintainerList,
	assign,
	listByOperator,
} = services;

export {
	create,
	update,
	remove,
	getMaintainerList,
	assign,
	query,
	listByOperator,
};
export default services;
