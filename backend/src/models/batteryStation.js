import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import batteryStation, { defaultData } from '../services/batteryStation'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'
import { delay } from "./base"

const {
    query, detail, update, doorList, deleteDevice, setCabinet, openDoor, queryReason, monthList,
    devicePassworldNotes, cabinetRebootList, dayList, settlement, waitTimeList, lastDoorInfo,
    setAllcabinetBorrowValue, cabinetBorrowValue, setCabinetDoorAndChargeEnableStatus, historyUpgradeLogsList,
    siteImgsList, addAndEditSiteImgs, deleteSiteImgs, updateWifi
} = batteryStation

export default modelExtend(pageModel, {
    namespace: 'batteryStation',

    state: {
        creating: false,
        tableDisplay: [],
        tableDisplayWaitTimeList: [],
        tableDisplayHistoryUpgradeLogsList: [],
        tableDisplaySiteImgsList: [],
        selectedRowKeys: [],
        detailData: {},
        doorList: [],
        waitTimeList: [],
        historyUpgradeLogsList: [],
        siteImgsList: [],
        lastDoorInfoList: [],
        refundVisible: false,
        lockPositionVisible: false,
        doorListPagination: {
            current: 1,
            size: 20,
            total: 0
        },
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        paginationWaitTimeList: {
            current: 1,
            size: 20,
            total: 0
        },
        paginationHistoryUpgradeLogsList: {
            current: 1,
            size: 20,
            total: 0
        },
        paginationSiteImgsList: {
            current: 1,
            size: 20,
            total: 0
        },
        TabsKey: "1",
        siteImgsCurrentItem: null
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
            })
        }
    },

    effects: {

        * query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const data = yield call(query, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        tableDisplay: display
                    }
                })
            }
        },
        * lastDoorInfo({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const data = yield call(lastDoorInfo, payload)
            if (isSuccess(data)) {
                yield put({
                    type: 'set',
                    payload: {
                        lastDoorInfoList: data.data || []
                    }
                })
            }
        },
        * updateWifi({ payload }, { call, put, select }) {
            const data = yield call(updateWifi, payload)
            if (isSuccess(data)) {
                const detailData = yield select(_ => _.batteryStation.detailData)
                if (!!detailData.wifiStatus !== !!data.data) {
                    detailData.wifiStatus = data.data
                    yield put({
                        type: 'set',
                        payload: {
                            detailData
                        }
                    })
                }
            }
        },
        * waitTimeList({ payload }, { call, put, select }) {
            const sno = yield select(_ => _.routing.locationBeforeTransitions.pathname.split("/")[2])
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            payload.orderByField = "start_time"
            payload.query.sno = sno
            const data = yield call(waitTimeList, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        waitTimeList: records,
                        paginationWaitTimeList: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        tableDisplayWaitTimeList: display
                    }
                })
            }
        },
        * historyUpgradeLogsList({ payload }, { call, put, select }) {
            const sno = yield select(_ => _.routing.locationBeforeTransitions.pathname.split("/")[2])
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            payload.orderByField = "start_time"
            payload.query.cabinet_sno = sno
            const data = yield call(historyUpgradeLogsList, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        historyUpgradeLogsList: records,
                        paginationHistoryUpgradeLogsList: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        tableDisplayHistoryUpgradeLogsList: display
                    }
                })
            }
        },
        * siteImgsList({ payload }, { call, put, select }) {
            const sno = yield select(_ => _.routing.locationBeforeTransitions.pathname.split("/")[2])
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            payload.orderByField = "start_time"
            payload.query.sno = sno
            const data = yield call(siteImgsList, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        siteImgsList: records,
                        paginationSiteImgsList: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        tableDisplaySiteImgsList: display
                    }
                })
            }
        },
        * addAndEditSiteImgs({ payload, resolve }, { call, select, put }) {
            const bsState = yield select(state => state.batteryStation)
            payload.sno = bsState.detailData.sno
            if (bsState.siteImgsCurrentItem.id) {
                payload.id = bsState.siteImgsCurrentItem.id
            }
            const res = yield call(addAndEditSiteImgs, payload)
            if (isSuccess(res)) {
                message.success('操作成功')
                yield put({
                    type: "edit",
                    payload: null
                })
                resolve && resolve(res)
            }
        },
        * deleteSiteImgs({ payload, resolve }, { call, select, put }) {
            const res = yield call(deleteSiteImgs, payload)
            if (isSuccess(res)) {
                resolve && resolve(res)
            }
        },
        * update({ payload, resolve }, { call, select, put }) {
            const res = yield call(update, payload)
            if (isSuccess(res)) {
                message.success('更新成功')
                const bsState = yield select(state => state.batteryStation)
                yield put({ type: 'detail', payload: bsState.detailData.sno })
                return
            } else {
                resolve && resolve(res)
            }
        },
        * detail({ payload }, { call, put }) {
            const res = yield call(detail, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                yield put({
                    type: 'set',
                    payload: {
                        detailData: resultData
                    }
                })
            }
        },
        * delete({ payload }, { call, put }) {
            const res = yield call(deleteDevice, payload)
            const hasSuccess = res.data && res.data.includes('成功')
            if (isSuccess(res)) {
                message[hasSuccess ? 'success' : 'error'](res.data)
                if (hasSuccess) {
                    yield put({
                        type: 'query',
                        payload: { ...defaultData }
                    })
                    yield put({
                        type: 'updateState',
                        payload: {
                            selectedRowKeys: []
                        }
                    })
                }
            }
        },
        * queryDoors({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const data = yield call(doorList, payload)
            if (isSuccess(data)) {
                const { data: resultData } = data
                const records = resultData && resultData.records ? resultData.records : []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        doorList: records,
                        doorListPagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        refundVisible: false,
                        lockPositionVisible: false
                    }
                })
                yield put({
                    type: "queryReason",
                    payload: {}
                })
            }
        },
        * queryReason({ payload }, { call, put }) {
            const data = yield call(queryReason, 0)
            if (isSuccess(data)) {
                yield put({
                    type: 'set',
                    payload: {
                        reasonList: data.data || []
                    }
                })
            }
        },
        * setCabinet({ payload }, { call, put }) {
            const res = yield call(setCabinet, payload)
            if (isSuccess(res)) {
                if (res.data) {
                    yield put({
                        type: 'queryDoors',
                        payload: {
                            "pages": 1,
                            "query": {
                                "sno": payload.sno
                            },
                            "size": 20,
                            "total": 0
                        }
                    })
                    message.success('操作成功')
                } else {
                    message.error('操作失败')
                }
            }
        },
        * setCabinetDoorAndChargeEnableStatus({ payload }, { call, put }) {
            const res = yield call(setCabinetDoorAndChargeEnableStatus, payload)
            if (isSuccess(res)) {
                if (res.data) {
                    yield put({
                        type: 'queryDoors',
                        payload: {
                            "pages": 1,
                            "query": {
                                "sno": payload.sno
                            },
                            "size": 20,
                            "total": 0
                        }
                    })
                    message.success('操作成功')
                } else {
                    message.error('操作失败')
                }
            }
        },
        * openDoor({ payload }, { call, put }) {
            const res = yield call(openDoor, payload)
            if (isSuccess(res)) {
                if (res.data) {
                    yield put({
                        type: 'queryDoors',
                        payload: {
                            "pages": 1,
                            "query": {
                                "sno": payload.sno
                            },
                            "size": 20,
                            "total": 0
                        }
                    })
                    message.success('开启空仓成功')
                } else {
                    message.success('开启空仓失败')
                }
            }
        },
        * monthList({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const data = yield call(monthList, payload)
            if (data) {
                const { data: resultData } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        monthList: records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        }
                    }
                })
            }
        },
        * devicePassworldNotes({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData, list: {} }
            }
            const data = yield call(devicePassworldNotes, payload)
            if (data) {
                const { data: resultData } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        devicePassworList: records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        }
                    }
                })
            }
        },
        * cabinetRebootList({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData, list: {} }
            }
            const data = yield call(cabinetRebootList, payload)
            if (data) {
                const { data: resultData } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        cabinetRebootList: records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        }
                    }
                })
            }
        },
        * dayList({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const data = yield call(dayList, payload)
            if (data) {
                const { data: resultData } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        list: records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        }
                    }
                })
            }
        },
        * settlement({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const data = yield call(settlement, payload)
            // const data = yield call(monthList,settlement);
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData || []
                // const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
                // records.forEach((item, index) => {
                //   item.index = startIndex + index + 1;
                // });
                yield put({
                    type: 'monthList',
                    payload: {
                        query: { sno: resultData.sno }
                        // pagination: {
                        //     current: Number(resultData.current) || 1,
                        //     pageSize: Number(resultData.size) || 20,
                        //     total: resultData.total,
                        // }
                    }
                })
            }
        },
        * setAllcabinetBorrowValue({ payload, resolve }, { call, put }) {
            const data = yield call(setAllcabinetBorrowValue, payload)
            resolve && resolve(data)
        },
        * cabinetBorrowValue({ payload, resolve }, { call, put }) {
            const data = yield call(cabinetBorrowValue, payload)
            resolve && resolve(data)
        }
    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        },
        edit(state, { payload }) {
            return { ...state, siteImgsCurrentItem: payload }
        }
    }
})
