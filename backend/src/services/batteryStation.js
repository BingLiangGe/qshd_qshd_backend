import axios from 'axios'
import { getVersion } from '../utils/request'
import makeApi from './index'

export const api = {
    query: '/device/cabinet/list',
    detail: '/device/cabinet/detail',
    update: '/device/cabinet/update',
    downloadTem: '/device/cabinet/template',
    importDevice: '/device/cabinet/upload',
    doorList: '/device/cabinet/doors',
    deleteDevice: '/device/device/delete',
    unLockDevice: '/device/device/unlock',
    sendQrcode: '/device/device/sendQrcode',
    sendPassword: '/device/device/sendPassword',
    rebootDevice: '/device/device/sendCabinetReboot',
    setCabinet: '/device/cabinet/setCabinetDoorEnableStatus',
    monthList: '/device/electricalrecording/monthList',
    devicePassworldNotes: '/device/cabinet/cabinetPasswordList',
    cabinetRebootList: '/device/cabinet/cabinetRebootList',
    dayList: '/device/cabinetEnergy/dayList',
    settlement: '/device/electricalrecording/save',
    openDoor: "/device/cabinet/openDoor",
    queryReason: "/reason/reasonOption/getReasonOptionByType",
    searchIccid: "/device/cabinet/querySimInfo",
    waitTimeList: '/device/deviceWaitTime/getPage',
    sendSyncUtc: "/device/device/sendSyncUtc",
    lastDoorInfo: "/device/cabinet/lastDoorInfo",
    cabinetBorrowValue: "/device/cabinet/cabinetBorrowValue",
    setAllcabinetBorrowValue: "/device/cabinet/setAllcabinetBorrowValue",
    setCabinetDoorAndChargeEnableStatus: "/device/cabinet/setCabinetDoorAndChargeEnableStatus",
    historyUpgradeLogsList: "/device/cabinet/updateHistoryList",
    siteImgsList: "/device/deviceImage/list",
    addAndEditSiteImgs: "/device/deviceImage/add",
    deleteSiteImgs: "/device/deviceImage/deleted",
    updateWifi: "/device/cabinet/updatewifi"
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

// 下载模版
services.downloadTem = function downloadTem(onDownloadProgress) {
    return axios.get(api.downloadTem, {
        responseType: 'blob',
        onDownloadProgress,
        headers: {
            Authorization: window.localStorage.getItem('access_token'),
            Version: getVersion(api.exportQrcode)
        }
    })
}

// 导入设备
services.importDevice = async function importDevice(file, onDownloadProgress) {
    const data = new FormData()
    data.append('file', file, file.name)
    const res = await axios.post(api.importDevice, data, {
        onDownloadProgress,
        headers: {
            Authorization: window.localStorage.getItem('access_token'),
            Version: getVersion(api.exportQrcode)
        }
    })
    return res.data
}

// 添加/编辑站点图片接口
services.addAndEditSiteImgs = async (data, onDownloadProgress) => {
    const params = new FormData()
    Object.keys(data).forEach(key => {
        if (key === 'file') {
            params.append(key, data[key], data[key].name)
        } else {
            params.append(key, data[key])
        }
    })
    const res = await axios.post(api.addAndEditSiteImgs, params, {
        onDownloadProgress,
        headers: {
            Authorization: window.localStorage.getItem('access_token')
        }
    })
    return res.data
}

export default services
