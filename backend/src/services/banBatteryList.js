import makeApi from './index';

const api = {
	list: '/device/cabinet/getDisableList',
	add: '/device/cabinet/addDisableBattery',
	remove: '/device/cabinet/delDisableBattery'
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

const { add, list, remove } = services;

export {
	add,
	list,
	remove
};
export default services;
