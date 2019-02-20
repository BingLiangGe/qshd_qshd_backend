import axios from 'axios';
import { getVersion } from '../utils/request';
import { config } from '../configs';
import makeApi from './index';

const { appKey } = config;
export const api = {
  orderlist:'/packages/order/list',
  queryAgent: '/user/getAgentList',
	query: '/device/cabinet/agentCabinetList',
	detail: '/device/device/detail',
	update: '/device/device/update',
	control: '/device/device/fire',
	operatorList: '/product/productOperationHistory/list',
	create: '/device/device/add',
	runningRecordList: '/device/deviceRunningRecord/list',
	getDeviceMapList: '/device/map/list',
	getDeviceMapDetail: '/device/map/detail',
	deleteDevice: '/device/device/delete',
	getDeviceByUser: '/benefit/shareBenefitRule/devices',
	assignDevice: '/device/device/assign',
	getPreAssign: '/device/device/preAssign',
	unbind: '/device/device/unbind',
	exportQrcode: '/device/qrcode/export',
	importDevice: '/device/qrcode/upload',
	realStatus: '/device/weather/detail',
	getBindDeviceList: '/device/userBindDevice/list',
	deviceReportShow: '/device/device/show',
	unLockDevice: '/device/device/unlock',
	deviceEditMode: '/device/device/addMoreMode',
	assignDeviceBatch: '/device/device/assignModeOrArea',
	getDeviceBindUserList: '/device/userBindDevice/user/list',
};

export const defaultData = {
  queryAgent: {
    size: 20,
    current: 1,
    asc: false,
    orderByField: 'utime'
  },
	query: {
		size: 20,
		current: 1,
		asc: false,
		orderByField: 'utime'
	},
  orderlist:{
    size: 20,
    current: 1,
    asc: false,
    orderByField: 'utime'
  }
};

const services = makeApi(api);

// 导出二维码
services.exportQrcode = function exportQrcode(params, onDownloadProgress) {
	return axios.post(api.exportQrcode, {
		appKey,
		data: params,
		version: getVersion(api.exportQrcode)
	}, {
			responseType: 'blob',
			onDownloadProgress,
			headers: {
				Version: getVersion(api.exportQrcode)
			}
		});
};

// 导入设备
services.importDevice = async function importDevice(file, productId, onDownloadProgress) {
	const data = new FormData();
	data.append('file', file, file.name);
	if (productId) {
		data.append('productId', productId);
	}
	const res = await axios.post(api.importDevice, data, {
		onDownloadProgress,
		headers: {
			Authorization: window.localStorage.getItem('access_token'),
			Version: getVersion(api.exportQrcode)
		}
	});
	return res.data;
};

const {
	query,
	detail,
	update,queryAgent,
	control,
	operatorList,
	create,orderlist,
	realStatus,
	runningRecordList,
	getDeviceMapList,
	getDeviceMapDetail,
	deleteDevice,
	getDeviceByUser,
	assignDevice,
	getPreAssign,
	unbind,
	exportQrcode,
	importDevice,
	deviceReportShow,
	unLockDevice,
	deviceEditMode,
	assignDeviceBatch,
	getDeviceBindUserList
} = services;

export {
	query,
	detail,queryAgent,
	update,orderlist,
	control,
	realStatus,
	operatorList,
	create,
	runningRecordList,
	getDeviceMapList,
	getDeviceMapDetail,
	deleteDevice,
	getDeviceByUser,
	assignDevice,
	getPreAssign,
	unbind,
	exportQrcode,
	importDevice,
	deviceReportShow,
	unLockDevice,
	deviceEditMode,
	assignDeviceBatch,
	getDeviceBindUserList
};

export default services;
