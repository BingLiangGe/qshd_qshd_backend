/**
 * @Description: 首页看板
 * @author pdl
 * @date 2020/5/8
 */

import {
    indexPanels,
    getBoxData,
    userOrderCard,
    batteryStateData,
    batteryStateList,
    batteryProvinceData,
    batteryCityList,
    cabinetCityList,
    depreciation,
    faultBatteryData,

    getUserData,
    getBriefData,
    getSelectData,
    getDepreciation,
    cabinetCityData,
    batteryCityData,
    getDashBordThird,
    getDashBordFourth
} from '../services/flexDashboard'
import { isSuccess } from '../configs/error'
import __ from "lodash"
import { dayToMoment } from "../components/dateRange"

const seriesObj = {
    type: 'line',
    xAxisIndex: 1,
    smooth: false,
    itemStyle: {
        normal: {
            lineStyle: {
                type: 'dotted'
            }
        }
    }
}

export default {
    namespace: 'flexDashboard',
    state: {
        queryData: {
            statePieChartVal: 1,
            batteryCityType: 1,
            batteryPointType: 1,
            dateRange: dayToMoment(0),
            warningDoc: 1,
            batteryDepreciation: 1
        },
        boxData: null,
        indexPanels: null,
        cityArr: null,
        depotArr: null,
        batteryStateData: null,
        batteryProvinceData: null,
        batteryCityData: null,
        batteryCityList: null,
        cabinetCityData: null,
        cabinetCityList: null,
        depreciation: null,
        faultBatteryData: null,

        briefQueryData: {
            merchantId: "",
            type: "",
            city: '',
            beginTime: '',
            endTime: ''
        },
        briefData: {},
        userQueryData: {
            city: '',
            beginTime: '',
            endTime: ''
        },
        thirdQueryData: {
            city: '',
            beginTime: '',
            endTime: ''
        },
        thirdData: [],
        fourthQueryData: {},
        fourthData: {},
        userOrderCardData: [],
        depreciationData: null,
        citys: [],
        agents: []
    },
    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                if (location.pathname === '/flexDashboard') { // 每次刷新一下，获取最新
                    dispatch({ type: "queryAll" })
                }
            })
        }
    },
    effects: {
        * queryAll({ payload }, { put }) {
            if (payload && payload.reset) {
                put({ type: 'clearAllData' })
            }
            yield put({ type: 'getUserData' })
            yield put({ type: 'getBriefData' })
            yield put({ type: 'getSelectData' })
            yield put({ type: 'getDepreciation' })
            yield put({ type: 'cabinetCityData' })
            yield put({ type: 'batteryCityData' })
            yield put({ type: 'batteryProvinceData' })
            yield put({ type: 'getDashBordThird' })
            yield put({ type: 'getDashBordFourth' })

            // yield put({ type: 'indexPanels' })
            // yield put({ type: 'getBoxData' })
            // yield put({ type: 'userOrderCard' })
            // yield put({ type: 'batteryStateData' })
            // yield put({ type: 'batteryStateList' })
            // yield put({ type: 'batteryProvinceData' })
            // yield put({ type: 'batteryCityData' })//市
            // yield put({ type: 'batteryCityList' })
            // yield put({ type: 'cabinetCityData' })
            // yield put({ type: 'cabinetCityList' })
            // yield put({ type: 'depreciation' })
            // yield put({ type: 'faultBatteryData' })
        },
        * clearAllData({ payload }, { put }) {
            yield put({
                type: "set",
                payload: {
                    queryData: {
                        statePieChartVal: 1,
                        batteryCityType: 1,
                        batteryPointType: 1,
                        dateRange: dayToMoment(0)
                    },
                    boxData: null,
                    indexPanels: null,
                    cityArr: null,
                    depotArr: null,
                    batteryStateData: null,
                    batteryProvinceData: null,
                    batteryCityData: null,
                    batteryCityList: null,
                    cabinetCityData: null,
                    cabinetCityList: null,
                    depreciation: null,
                    faultBatteryData: null,
                }
            })
        },
        * getUserData({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.userQueryData)
            const res = yield call(getUserData, queryData)
            if (isSuccess(res)) {
                const { userData, orderData } = res.data
                const { userDataCount, userDataCountRatioType, userDataCountRatio, userDataList, ...userEntries } = userData
                const { orderDataCount, orderDataCountRatioType, orderDataCountRatio, orderDataList, ...orderEntries } = orderData
                yield put({
                    type: 'set',
                    payload: {
                        userOrderCardData: [{
                            count: userDataCount, ratioType: userDataCountRatioType, ratio: userDataCountRatio, list: userDataList, ...userEntries
                        }, {
                            count: orderDataCount, ratioType: orderDataCountRatioType, ratio: orderDataCountRatio, list: orderDataList, ...orderEntries
                        }]
                    }
                })
            }
        },
        * getBriefData({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.briefQueryData)
            const res = yield call(getBriefData, queryData)
            if (isSuccess(res)) {
                yield put({
                    type: 'set',
                    payload: { briefData: res.data }
                })
            }
        },
        * getDashBordThird({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.thirdQueryData)
            const res = yield call(getDashBordThird, queryData)
            if (isSuccess(res)) {
                yield put({
                    type: 'set',
                    payload: { thirdData: res.data }
                })
            }
        },
        * getDashBordFourth({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.fourthQueryData)
            const res = yield call(getDashBordFourth, queryData)
            if (isSuccess(res)) {
                yield put({
                    type: 'set',
                    payload: { fourthData: res.data }
                })
            }
        },
        * getSelectData({ payload }, { call, put, select }) {
            const res = yield call(getSelectData)
            if (isSuccess(res)) {
                yield put({
                    type: 'set',
                    payload: { citys: res.data.city, agents: res.data.dto }
                })
            }
        },
        * getDepreciation({ payload }, { call, put, select }) {
            const { city, beginTime, endTime } = yield select(_ => _.flexDashboard.briefQueryData)
            const dateRange = beginTime || endTime ? [beginTime, endTime] : []
            const res = yield call(getDepreciation, {
                batteryPointType: 1,
                city,
                dateRange,
                statePieChartVal: 1,
                batteryCityType: 1
            })
            if (isSuccess(res)) {
                const depreciation = res.data
                let legendData = []
                let seriesData = []
                let selected = {}
                depreciation.forEach(item => {
                    // const name = item.titleName + (item.batteryNumber ? " " + item.batteryNumber : " 0" + (item.proportion ? " " + item.proportion : ""))
                    const name = item.titleName + (item.batteryNumber ? " " + item.batteryNumber : " 0")
                    legendData.push(name)
                    seriesData.push({
                        name,
                        value: item.batteryNumber
                    })
                    selected[item.titleName] = true

                })
                yield put({
                    type: 'set',
                    payload: {
                        depreciationData: {
                            legendData,
                            seriesData,
                            selected
                        }
                    }
                })
            }
        },
        * cabinetCityData({ payload }, { call, put, select }) {
            const { city, beginTime, endTime } = yield select(_ => _.flexDashboard.briefQueryData)
            const dateRange = beginTime || endTime ? [beginTime, endTime] : []
            const res = yield call(cabinetCityData, {
                batteryPointType: 1,
                city,
                dateRange,
                statePieChartVal: 1,
                batteryCityType: 1
            })
            if (isSuccess(res)) {
                let newArr = []
                const cabinetCityData = res.data
                cabinetCityData.forEach(item => {
                    if (item.name && item.center) {
                        item["value"] = item.center.split(",").map(a => Number(a)).concat(item.batterys || 0)
                        newArr.push(item)
                    }
                })
                yield put({
                    type: 'set',
                    payload: {
                        cabinetCityData: newArr
                    }
                })
            }
        },
        * batteryCityData({ payload, resolve }, { call, put, select }) {
            const { city, beginTime, endTime } = yield select(_ => _.flexDashboard.briefQueryData)
            const dateRange = beginTime || endTime ? [beginTime, endTime] : []
            const res = yield call(batteryCityData, {
                batteryPointType: 1,
                city,
                dateRange,
                statePieChartVal: 1,
                batteryCityType: 1
            })
            if (isSuccess(res)) {
                let newArr = []
                const batteryCityData = res.data
                batteryCityData.forEach(item => {
                    if (item.city) {
                        newArr.push({ name: item.city, value: item.batteryCount })
                    }
                })
                if (newArr.length) {
                    yield put({
                        type: 'set',
                        payload: {
                            batteryCityData: newArr
                        }
                    })
                }
                resolve && resolve(newArr)
            }
        },
        * batteryProvinceData({ payload }, { call, put, select }) {
            const { city, beginTime, endTime } = yield select(_ => _.flexDashboard.briefQueryData)
            const dateRange = beginTime || endTime ? [beginTime, endTime] : []
            const res = yield call(batteryProvinceData, {
                batteryPointType: 1,
                city,
                dateRange,
                statePieChartVal: 1,
                batteryCityType: 1
            })
            if (isSuccess(res)) {
                let newArr = []
                const batteryProvinceData = res.data
                batteryProvinceData.forEach(item => {
                    if (item.city) {
                        newArr.push({ name: item.city, value: item.batteryCount })
                    }
                })
                yield put({
                    type: 'set',
                    payload: {
                        batteryProvinceData: newArr
                    }
                })
            }
        },

        * indexPanels({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.queryData)
            const res = yield call(indexPanels, queryData)
            if (isSuccess(res)) {
                const items = res.data

                let xAxisData = []
                let seriesData = []
                let legendData = []
                let selected = {}
                items.map(d => {
                    const cityMap = d.map
                    Object.keys(cityMap).forEach(val => {
                        if (!seriesData.length || !seriesData.find(_ => {
                            return _.name === val
                        })) {
                            legendData.push(val)
                            seriesData.push({
                                name: val,
                                type: 'bar',
                                stack: '城市',
                                data: []
                            })
                        }
                    })
                    xAxisData.push(d.timeStr)
                })
                legendData.forEach((cityItem, cityIndex) => {
                    seriesData[cityIndex].data = new Array(xAxisData.length).fill(0)
                    items.map((d, idx) => {
                        const cityMap = d.map
                        Object.keys(cityMap).forEach(val => {
                            if (cityItem === val) {
                                seriesData[cityIndex].data[idx] = cityMap[val]
                            }
                        })
                    })
                    if (cityItem === "深圳市" || cityItem === "广州市" || cityItem === "东莞市" || cityItem === "佛山市") {
                        selected[cityItem] = true
                    } else {
                        selected[cityItem] = false
                    }
                })

                yield put({
                    type: 'set',
                    payload: {
                        indexPanels: {
                            legendData,
                            seriesData,
                            selected,
                            xAxisData
                        }
                    }
                })
            }
        },
        * getBoxData({ payload }, { call, put, select }) {
            const { cityArr, depotArr } = yield select(_ => _.flexDashboard)
            if (cityArr && depotArr) return
            const res = yield call(getBoxData, payload)
            if (isSuccess(res)) {
                const boxData = res.data
                let cityArr = [{ name: '全部城市', value: '' }]
                let depotArr = [{ name: '全部商户', value: '' }]
                if (boxData.city && boxData.city instanceof Array) {
                    boxData.city.forEach(item => {
                        if (item) {
                            cityArr.push({ name: item, value: item })
                        }
                    })
                }
                if (boxData.dto && boxData.dto instanceof Array) {
                    boxData.dto.forEach(item => {
                        if (item) {
                            depotArr.push({ name: item.merchantName, value: item.merchantId, type: item.type })
                        }
                    })
                }
                yield put({
                    type: 'set',
                    payload: {
                        cityArr,
                        depotArr
                    }
                })
            }
        },
        * userOrderCard({ payload }, { call, put }) {
            const res = yield call(userOrderCard, payload)
            if (isSuccess(res)) {
                yield put({
                    type: 'set',
                    payload: {
                        userOrderCardData: res.data
                    }
                })
            }
        },
        * batteryStateData({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.queryData)
            if (queryData.statePieChartVal === 2) return
            const res = yield call(batteryStateData, queryData)
            if (isSuccess(res)) {
                const batteryStateData = res.data
                let legendData = []
                let seriesData = []
                let selected = {}
                batteryStateData.forEach(item => {
                    // const name = item.titleName + (item.batteryNumber ? " " + item.batteryNumber : " 0" + (item.proportion ? " " + item.proportion : ""))
                    const name = item.titleName + (item.batteryNumber ? " " + item.batteryNumber : " 0")
                    legendData.push(name)
                    seriesData.push({
                        name,
                        value: item.batteryNumber
                    })
                    selected[item.titleName] = true

                })
                yield put({
                    type: 'set',
                    payload: {
                        batteryStateData: {
                            legendData,
                            seriesData,
                            selected
                        }
                    }
                })
            }
        },
        * batteryStateList({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.queryData)
            if (queryData.statePieChartVal !== 1) return
            const res = yield call(batteryStateList, { ...queryData, ...payload })
            const oldBatteryStateList = yield select(_ => _.flexDashboard.batteryStateList)
            if (isSuccess(res)) {
                const batteryStateList = brokenLineBack({ res, oldData: oldBatteryStateList })
                yield put({
                    type: 'set',
                    payload: {
                        batteryStateList
                    }
                })
            }
        },
        * batteryCityList({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.queryData)
            if (queryData.batteryCityType === 1) return
            const res = yield call(batteryCityList, queryData)
            if (isSuccess(res)) {
                let newArr = []
                const batteryCityList = res.data
                batteryCityList.forEach(item => {
                    if (item.city) {
                        newArr.push(item)
                    }
                })
                yield put({
                    type: 'set',
                    payload: {
                        batteryCityList: newArr
                    }
                })
            }
        },
        * cabinetCityList({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.queryData)
            if (queryData.batteryPointType === 1) return
            const res = yield call(cabinetCityList, queryData)
            if (isSuccess(res)) {
                let newArr = []
                const cabinetCityList = res.data
                cabinetCityList.forEach(item => {
                    if (item.city) {
                        newArr.push(item)
                    }
                })
                yield put({
                    type: 'set',
                    payload: {
                        cabinetCityList: newArr
                    }
                })
            }
        },
        * depreciation({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.queryData)
            const res = yield call(depreciation, queryData)
            if (isSuccess(res)) {
                const depreciation = res.data
                let legendData = []
                let seriesData = []
                let selected = {}
                depreciation.forEach(item => {
                    // const name = item.titleName + (item.batteryNumber ? " " + item.batteryNumber : " 0" + (item.proportion ? " " + item.proportion : ""))
                    const name = item.titleName + (item.batteryNumber ? " " + item.batteryNumber : " 0")
                    legendData.push(name)
                    seriesData.push({
                        name,
                        value: item.batteryNumber
                    })
                    selected[item.titleName] = true

                })
                yield put({
                    type: 'set',
                    payload: {
                        depreciation: {
                            legendData,
                            seriesData,
                            selected
                        }
                    }
                })
            }
        },
        * faultBatteryData({ payload }, { call, put, select }) {
            const queryData = yield select(_ => _.flexDashboard.queryData)
            const res = yield call(faultBatteryData, { ...queryData, ...payload })
            const oldFaultBatteryData = yield select(_ => _.flexDashboard.faultBatteryData)
            if (isSuccess(res)) {
                const faultBatteryData = brokenLineBack({ res, oldData: oldFaultBatteryData })
                yield put({
                    type: 'set',
                    payload: {
                        faultBatteryData
                    }
                })
            }
        }
    },
    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        }
    }
}

function brokenLineBack(payload) {
    let legendData = []
    let xAxisData = []
    let xAxisDataPre = []
    let seriesData = []
    let seriesDataPre = []
    const oldData = payload.oldData
    payload.res.data.forEach(RItem => {
        let seriesCount = []
        let seriesCountPre = []
        legendData.push(RItem.titleName)
        RItem.list instanceof Array && RItem.list.forEach(Iitem => {
            if (xAxisData.length < RItem.list.length) {
                xAxisData.push(Iitem.time)
                xAxisDataPre.push(Iitem.preTime)
            }
            seriesCount.push(Iitem.count || "0")
            seriesCountPre.push(Iitem.preCount || "0")
        })
        if (oldData && oldData.seriesData) {
            seriesData = __.cloneDeep(oldData.seriesData)
            seriesDataPre = __.cloneDeep(oldData.seriesDataPre)
            seriesData.forEach((item, index) => {
                if (RItem.titleName === item.name) {
                    seriesData[index].data = [...seriesData[index].data, ...seriesCount]
                    seriesData[index] = { ...seriesData[index], xAxisIndex: 0 }
                }
            })
            seriesDataPre.forEach((item, index) => {
                if (RItem.titleName === item.name) {
                    seriesDataPre[index].data = [...seriesDataPre[index].data, ...seriesCountPre]
                    seriesDataPre[index] = { ...seriesObj, ...seriesDataPre[index] }
                }
            })
        } else {
            seriesData.push({
                name: RItem.titleName,
                type: 'line',
                // stack: '电池',
                data: seriesCount,
                xAxisIndex: 0
            })
            seriesDataPre.push({
                ...seriesObj,
                name: RItem.titleName,
                // stack: '电池',
                data: seriesCountPre
            })
        }

    })

    let data = null
    if (oldData) {
        data = {
            legendData,
            xAxisData: [...oldData.xAxisData, ...xAxisData],
            xAxisDataPre: [...oldData.xAxisDataPre, ...xAxisDataPre],
            seriesData: seriesData,
            seriesDataPre: seriesDataPre
        }
    } else {
        data = {
            legendData,
            xAxisData,
            xAxisDataPre,
            seriesData,
            seriesDataPre
        }
    }
    return data
}
