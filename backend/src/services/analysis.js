/**
 * 各种分析接口
 */
import moment from 'moment'
import makeApi from './index'

export const api = {
    getOrderAnalysis: '/stat/statOrder/analysis',
    newTrendAnalysis: '/stat/statUserTrend/newTrend',
    activeTrendAnalysis: '/stat/statUserTrend/activeTrend',
    totalTrendAnalysis: '/stat/statUserTrend/totalTrend',
    userDitributionAnalysis: '/stat/statUserLocation/userDitribution',
    userRankAnalysis: '/stat/statUserLocation/userRank',
    userSexAnalysis: '/stat/statUserTrend/sex',
    userTimesAnalysis: '/stat/statUserTrend/times',
    deviceNewTrendAnalysis: '/stat/statDeviceTrend/newTrend',
    deviceActiveTrendAnalysis: '/stat/statDeviceTrend/activeTrend',
    usePercentTrendAnalysis: '/stat/statDeviceTrend/usePercentTrend',
    getDeviceDitribution: '/stat/statDeviceLocation/deviceDitribution',
    getDeviceRank: '/stat/statDeviceLocation/deviceRank',
    getOrderBoard: '/stat/statDeviceOrderWidget/order',
    getDeviceBoard: '/stat/statDeviceOrderWidget/device',
    getUserBoard: '/stat/statUserWidget/user',
    getAlarmBoard: '/stat/statDeviceOrderWidget/alarm',
    statFaultAlertType: '/stat/statFaultAlertType/faultType',
    newActivatedTrendAnalysis: '/stat/statDeviceTrend/newActivatedTrend',
    faultAnalysis: '/stat/statDeviceTrend/faultDeviceTrend',
    alarmAnalysis: '/stat/statDeviceTrend/alertDeviceTrend',
    getAgentBoard: '/stat/statDeviceOrderWidget/agent/data', //获取代理新首页数据
    //新首页接口
    getCountAll: '/stat/statUserWidget/getCountAll',
    getTotalRent: '/stat/statUserWidget/getTotalRent',
    getOrderDayCount: '/stat/statDeviceOrderWidget/getOrderDayCount',
    getOrderAllCount: '/stat/statDeviceOrderWidget/getOrderAllCount',
    getGeneralSite: '/stat/statDeviceOrderWidget/getGeneralSite',
    getTotalBattery: '/stat/statDeviceOrderWidget/getTotalBattery',
    getNumberOfOnlineStations: 'stat/statDeviceOrderWidget/getNumberOfOnlineStations',
    getDaySignCount: '/stat/statDeviceOrderWidget/getDaySignCount',
    //有押无租用户数
    getThereIsNoRent: '/stat/statUserWidget/getThereIsNoRent',
    //今日新增押金用户数
    getNewDepositUsersToday: '/stat/statUserWidget/getNewDepositUsersToday',
    //今日退押金用户数
    getUserRefundToday: '/stat/statUserWidget/getUserRefundToday',
    //今日新增租金用户数
    getRentIncreaseToday: 'stat/statUserWidget/getRentIncreaseToday',
    //今日纯新增用户数
    getPureNew: 'stat/statUserWidget/getPureNew'
}

const services = makeApi(api)

const realGetOrderAnalysis = services.getOrderAnalysis
/**
 * 订单统计接口
 * @param {*} params
 */
services.getOrderAnalysis = function (params) {
    return realGetOrderAnalysis(params).then(res => { // 预处理一下结果，这样不需要在组件内分别处理
        if (res.data && res.data.length) {
            res.data.forEach(d => {
                d.name = moment(d.ctime).format('YYYY-MM-DD')
                d['订单金额'] = d.orderAmount
                d['订单数量'] = d.orderCount
                d['金额增长率'] = d.amountPercent
                d['数量增长率'] = d.countPercent
            })
        }
        return res
    })
}

const {
    getOrderAnalysis,
    newTrendAnalysis,
    activeTrendAnalysis,
    totalTrendAnalysis,
    userDitributionAnalysis,
    userRankAnalysis,
    userSexAnalysis,
    userTimesAnalysis,
    deviceNewTrendAnalysis,
    deviceActiveTrendAnalysis,
    usePercentTrendAnalysis,
    getDeviceDitribution,
    getDeviceRank,
    getOrderBoard,
    getDeviceBoard,
    getUserBoard,
    getAlarmBoard,
    statFaultAlertType,
    newActivatedTrendAnalysis,
    faultAnalysis,
    alarmAnalysis,

    getCountAll,
    getTotalRent,
    getOrderDayCount,
    getOrderAllCount,
    getGeneralSite,
    getTotalBattery,
    getNumberOfOnlineStations,
    getDaySignCount,
    getThereIsNoRent,
    getNewDepositUsersToday,
    getUserRefundToday,
    getRentIncreaseToday,
    getPureNew,

    getAgentBoard,
} = services

export {
    getOrderAnalysis,
    newTrendAnalysis,
    activeTrendAnalysis,
    totalTrendAnalysis,
    userDitributionAnalysis,
    userRankAnalysis,
    userSexAnalysis,
    userTimesAnalysis,
    deviceNewTrendAnalysis,
    deviceActiveTrendAnalysis,
    usePercentTrendAnalysis,
    getDeviceDitribution,
    getDeviceRank,
    getOrderBoard,
    getDeviceBoard,
    getUserBoard,
    getAlarmBoard,
    statFaultAlertType,
    newActivatedTrendAnalysis,
    faultAnalysis,
    alarmAnalysis,

    getCountAll,
    getTotalRent,
    getOrderDayCount,
    getOrderAllCount,
    getGeneralSite,
    getTotalBattery,
    getNumberOfOnlineStations,
    getDaySignCount,
    getThereIsNoRent,
    getNewDepositUsersToday,
    getUserRefundToday,
    getRentIncreaseToday,
    getPureNew,

    getAgentBoard,
}

export default services
