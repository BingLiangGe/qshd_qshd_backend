import makeApi from './index';

export const api = {
	query: '/device/deviceAlarm/list',
	detail: '/device/deviceAlarm/deviceAlramDetail',
	queryName: '/device/deviceAlarm/deviceAlarmName',
	queryAlarmDetailList: '/device/deviceAlarm/detailList',
	changeToWorkOrder: '/workOrder/transform'
};

export const defaultData = {
	query: {
		pageSize: 10,
		currentPage: 1,
		begin: 1
	}
};

const services = makeApi(api);
const {
	query,
	detail,
	queryName,
	queryAlarmDetailList,
	changeToWorkOrder,
} = services;

export {
	query,
	detail,
	queryName,
	queryAlarmDetailList,
	changeToWorkOrder,
};

export default services;

