/** 工单 */
import makeApi from './index';

const api = {
	allot: '/workOrder/allot',
	remove: '/workOrder/delete',
	detail: '/workOrder/detail',
	edit: '/workOrder/edit',
	query: '/workOrder/list',
	getMaintainerList: '/workOrder/maintainer',
	getPointList: '/workOrder/launchArea',
	accept: '/workOrder/accept',
	getHandleList: '/workOrder/handler',
	process: '/workOrder/process',
	close: '/workOrder/close',
	complete: '/workOrder/complete',
	getMacInfo: '/workOrder/checkMac',
};

const defaultData = {
	query: {
		size: 20,
		current: 1,
		asc: false,
		orderByField: 'utime'
	}
};
const defaultHandleData = {
	query: {
		size: 20,
		current: 1,
	}
};
const defaultPlaceData = {
	query: {
		size: 20,
		current: 1,
	}
};

const services = makeApi(api);

const {
	edit,
	close,
	allot,
	query,
	remove,
	detail,
	accept,
	process,
	complete,
	getPointList,
	getHandleList,
	getMaintainerList,
	getMacInfo,
} = services;

export {
	api,
	edit,
	close,
	allot,
	query,
	remove,
	detail,
	accept,
	process,
	complete,
	defaultData,
	defaultHandleData,
	defaultPlaceData,
	getPointList,
	getHandleList,
	getMaintainerList,
	getMacInfo
};
export default services;
