
import makeApi from './index';
import axios from 'axios';
import { getVersion } from '../utils/request';

export const api = {
    query: '/device/device/dmsList',
    setOff: '/device/device/setOff',
    batchOff: '/device/device/batchOff',
    template: '/device/device/template',
};

export const defaultData = {
    size: 20,
    current: 1,
    asc: false,
    orderByField: 'utime',
    query: {}
};

const services = makeApi(api);


// 下载注销电池模版
services.template = function template(onDownloadProgress) {
    return axios.get(api.template, {
        responseType: 'blob',
        onDownloadProgress,
        headers: {
            Authorization: window.localStorage.getItem('access_token'),
            Version: getVersion(api.exportQrcode)
        }
    });
};

export default services;
