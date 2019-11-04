/**
 * Created by C:\Users\admin on 2019/11/04.
 */

import makeApi from './index'
import { request } from "../configs"
import axios from "axios"
import { getVersion } from "../utils/request"

export const api = {
    query: '/activity/activityLotteryRecord/list',
    template: '/activity/activityLotteryRecord/template',
    upload: '/activity/activityLotteryRecord/upload',
    updateNumber: '/activity/activityLotteryRecord/updateNumber'
}

export const defaultData = {
    query: {
        size: 20,
        current: 1,
        asc: false,
        orderByField: 'utime'
    }
}

const services = makeApi(api)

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

services.upload = async function upload(file, onDownloadProgress) {
    const data = new FormData();
    data.append('file', file, file.name);
    const res = await axios.post(api.upload, data, {
        onDownloadProgress,
        headers: {
            Authorization: window.localStorage.getItem('access_token'),
            Version: getVersion(api.exportQrcode)
        }
    });
    return res.data;
};

export default services
