import axios from 'axios'; 
import { getVersion } from '../utils/request';
import makeApi from './index';

export const api = {
	query: '/electric/user/list',
	detail: '/electric/user/listByFrameNumber',
	create: '/electric/enterprise/insert',
	queryMerchant: '/electric/enterprise/list',
	downloadTemCar: '/electric/vehicle/template',
	downloadTemUser: '/electric/user/template',
	importDeviceCar: '/electric/vehicle/upload',
	importDeviceUser: '/electric/user/upload',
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

// 下载车辆模版
services.downloadTemCar = function downloadTemCar(onDownloadProgress) {
	return axios.get(api.downloadTemCar, {
		responseType: 'blob',
		onDownloadProgress,
		headers: {
            Authorization: window.localStorage.getItem('access_token'),
			Version: getVersion(api.exportQrcode)
		}
	});
};
// 下载绑定信息模版
services.downloadTemUser = function downloadTemUser(onDownloadProgress) {
	return axios.get(api.downloadTemUser, {
		responseType: 'blob',
		onDownloadProgress,
		headers: {
            Authorization: window.localStorage.getItem('access_token'),
			Version: getVersion(api.exportQrcode)
		}
	});
};

// 导入车辆
services.importDeviceCar = async function importDeviceCar(file, onDownloadProgress) {
	const data = new FormData();
	data.append('file', file, file.name);
	const res = await axios.post(api.importDeviceCar, data, {
		onDownloadProgress,
		headers: {
			Authorization: window.localStorage.getItem('access_token'),
			Version: getVersion(api.exportQrcode)
		}
	});
	return res.data;
};
// 导入绑定信息
services.importDeviceUser = async function importDeviceUser(file, onDownloadProgress) {
	const data = new FormData();
	data.append('file', file, file.name);
	const res = await axios.post(api.importDeviceUser, data, {
		onDownloadProgress,
		headers: {
			Authorization: window.localStorage.getItem('access_token'),
			Version: getVersion(api.exportQrcode)
		}
	});
	return res.data;
};

export default services;
