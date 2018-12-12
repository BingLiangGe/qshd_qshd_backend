import axios from 'axios'; 
import { getVersion } from '../utils/request';
import makeApi from './index';

export const api = {
	query: '/device/battery/list',
	detail: '/device/battery/detail',
	update: '/device/battery/update',
	downloadTem: '/device/battery/template',
	importDevice: '/device/battery/upload',
	getLocationByGps: '/device/device/getLocationByGps',
	getLocationByLbs: '/device/device/getLocationByLbs',
	getTrajectoryLocation: '/device/device/getTrajectoryLocation'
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

// 下载模版
services.downloadTem = function downloadTem(onDownloadProgress) {
	return axios.get(api.downloadTem, {
		responseType: 'blob',
		onDownloadProgress,
		headers: {
            Authorization: window.localStorage.getItem('access_token'),
			Version: getVersion(api.exportQrcode)
		}
	});
};

// 导入设备
services.importDevice = async function importDevice(file, onDownloadProgress) {
	const data = new FormData();
	data.append('file', file, file.name);
	const res = await axios.post(api.importDevice, data, {
		onDownloadProgress,
		headers: {
			Authorization: window.localStorage.getItem('access_token'),
			Version: getVersion(api.exportQrcode)
		}
	});
	return res.data;
};

export default services;
