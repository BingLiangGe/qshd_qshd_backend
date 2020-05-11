/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import earlyWarningRecord, { defaultData } from '../services/earlyWarningRecord'
import earlyWarningSetUp from '../services/earlyWarningSetUp'
import monthlyFreezing from '../services/monthlyFreezing'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, acceptWarninghandle, completeWarninghandle, warningLevelNum } = earlyWarningRecord
const { warningConfigEnum } = earlyWarningSetUp
const { getCity } = monthlyFreezing

export default modelExtend(pageModel, {
    namespace: 'earlyWarningRecord',

    state: {
        list: [],
        warningLevelData: {},
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        detail: {},
        tableDisplay: [],
        cityMsg: [],
        parameterList: null
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                dispatch({
                    type: "warningConfigEnum"
                })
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
            yield put({ type: "getCity" })
            yield put({ type: "warningLevelNum", payload: {} })
        },
        * warningLevelNum({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData.query }
            }
            const data = yield call(warningLevelNum, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                let warningLevelData = {}
                records.forEach((item, index) => {
                    if (item.level === 1) {
                        warningLevelData.one = item.levelNum
                    } else if (item.level === 2) {
                        warningLevelData.two = item.levelNum
                    } else if (item.level === 3) {
                        warningLevelData.three = item.levelNum
                    } else if (item.level === 4) {
                        warningLevelData.four = item.levelNum
                    }
                })
                yield put({
                    type: 'set',
                    payload: {
                        warningLevelData
                    }
                })
            }
        },
        * getCity({ payload }, { call, put, select }) {
            const cityMsg = yield select(_ => _.earlyWarningRecord.cityMsg)
            if (cityMsg.length) return
            const res = yield call(getCity, payload)
            if (isSuccess(res)) {
                const citys = [{ name: "选择地区", value: "" }]
                res.data && res.data.forEach(item => {
                    citys.push({ name: item, value: item })
                })
                yield put({
                    type: "set",
                    payload: {
                        cityMsg: citys
                    }
                })
            }
        },
        * acceptWarninghandle({ payload, resolve }, { call, put, select }) {
            const res = yield call(acceptWarninghandle, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        * completeWarninghandle({ payload, resolve }, { call, put, select }) {
            const res = yield call(completeWarninghandle, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        * warningConfigEnum({ payload }, { call, put, select }) {
            const parameterList = yield select(_ => _.earlyWarningRecord.parameterList)
            if (parameterList) return
            const data = yield call(warningConfigEnum, payload)
            if (isSuccess(data)) {
                const { data: resultData } = data
                const records = resultData || []
                const arr = [{ name: '参数', value: "" }]
                records.forEach(i => {
                    arr.push({ name: i.desc, value: i.code })
                })
                yield put({
                    type: 'set',
                    payload: {
                        parameterList: arr
                    }
                })
            }
        }


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        },
        edit(state, { payload }) {
            return { ...state, currentItem: payload }
        }
    }
})
