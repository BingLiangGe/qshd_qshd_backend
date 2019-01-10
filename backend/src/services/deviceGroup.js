import makeApi from './index';

const api = {
	query: '/device/deviceGroup/page',
	list: '/device/deviceGroup/deviceList',
	add: '/device/deviceGroup/add',
	detail: '/device/deviceGroup/detail',
	update: '/device/deviceGroup/update',
	getPreAssign: '/device/deviceGroup/preAssign',
	unbind: '/device/deviceGroup/unbind',
	assignDevice: '/device/deviceGroup/assign',
	delGroup: '/device/deviceGroup/delete',
};

export const defaultData = {
	query: {
		size: 20,
		current: 1,
		orderByField: 'utime',
		asc: false
	}
};

const services = makeApi(api);

const {
	query,
	list,
	add,
	detail,
	update,
	getPreAssign,
	unbind,
	assignDevice,
	delGroup,
} = services;

export {
	query,
	list,
	add,
	detail,
	update,
	getPreAssign,
	unbind,
	assignDevice,
	delGroup
};
export default services;
