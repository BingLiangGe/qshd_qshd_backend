/** 导出相关的接口 */
import axios from 'axios'
import { getVersion } from '../utils/request'
import config from '../configs/config'
import makeApi from './index'

export const api = {
    productCategoryExport: '/product/productCategory/export',
    productExport: '/product/product/export',
    deviceExport: '/device/device/export',
    operatorExport: '/operator/export',
    deviceAlarmExport: '/device/deviceAlarm/export',
    orderBaseExport: '/order/orderBase/export',
    abnormalOrderExport: '/order/orderBase/export',
    userExport: '/user/normal/export',
    blackExport: '/user/black/export',
    deviceLaunchAreaExport: '/device/deviceLaunchArea/export',
    productServiceModeExport: '/product/productServiceMode/export',
    shareBenefitRuleExport: '/benefit/shareBenefitRule/export',
    refundExport: '/refund/export',
    workOrderExport: '/workOrder/export',
    agentExport: '/agent/export',
    depositListExport: '/wallet/deposite/export',
    batteryListExport: '/battery/export',
    batteryStationExport: '/cabinet/export',
    feeStandardExport: '/fee/feeStandard/export',
    recordDayExport: '/device/cabinetEnergy/export',
    faultRecordExport: '/device/record/export',
    cabinetExport: '/device/cabinet/export',
    dashboardExport: '/dashboard/export',
    userIncomeDetailExport: '/statUserDayTimepack/export',
    monthlyCardRefundRecordExport: '/packages/refundOrder/export',
    earlyWarningRecordExport: '/warningEarlyInfo/export',
    vehicleListExport: '/electric/user/export',
    userDurationRecordExport: '/device/deviceWaitTime/export',
    userDurationStatisticsExport: '/device/deviceWaitTime/export',
    monthlyAccountDetailExport: '/capital/flow/export',
    unitWarehouseSingularExport: '/device/door/log/export',
    agentBusinessIncomeExport: '/agent/bill/export',
    agentBusinessIncomeMonthExport: '/agent/bill/export',
    agentBusinessIncomeDayExport: '/agent/bill/detail/export',
    rentListExport: '/rent/list/export',
    stationMasterListExport: '/stationmaster/list/export',
    stationCashOutExport: '/stationmaster/extract/export',
    enterpriseExport: '/company/companyWalletUseRecord/export',
    doubleElevenLuckDrawRecordListExport: '/activity/activityLotteryRecord/export',
    doubleElevenPayRecordListExport: '/wallet/userWalletChargeOrder/activityPaymentRecord/export',
    stationMasterDetailExport: '/station/detailList/export',
    refundApplicationExport: '/meituanRefundChargeOrder/export',
    workOrderListExport: '/doc/export',
}

makeApi(api)

const services = {}
for (const k in api) {
    services[k] = function (data, onDownloadProgress) {
        return axios.post(api[k], {
            appKey: config.appKey,
            data,
            version: getVersion(api[k])
        }, {
            responseType: 'blob',
            onDownloadProgress,
            headers: {
                Version: getVersion(api[k])
            }
        })
    }
}


const {
    login,
    logout,
    query
} = services

export {
    login,
    logout,
    query
}

export default services
