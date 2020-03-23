/**
 * Created by C:\Users\admin on 2020/01/13.
 */

import makeApi from './index'
import axios from "axios"
import { getVersion } from "../utils/request"

export const api = {
    query: '/meituan/meituanRefundChargeOrder/list', //列表
    approval: '/meituan/meituanRefundChargeOrder/approval', //操作退款
    aduitimg: '/meituan/meituanRefundChargeOrder/aduitimg', //上传凭证
    deleteApplyImgs: '/meituan/meituanRefundChargeOrder/updateStatus', //删除凭证
    getApplyImgs: '/meituan/meituanRefundChargeOrder/applyImg', //查看凭证
    importMtRefundList: '/meituan/meituanRefundChargeOrder/importMtRefundList',
    template: '/meituan/meituanRefundChargeOrder/template'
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
    })
}

services.importMtRefundList = async function upload(file, onDownloadProgress) {
    const data = new FormData()
    data.append('file', file, file.name)
    const res = await axios.post(api.importMtRefundList, data, {
        onDownloadProgress,
        headers: {
            Authorization: window.localStorage.getItem('access_token'),
            Version: getVersion(api.exportQrcode)
        }
    })
    return res.data
}

export default services
