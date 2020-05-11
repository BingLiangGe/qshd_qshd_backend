/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import earlyWarningSetUp, { defaultData } from '../services/earlyWarningSetUp'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, create, remove, modify, warningConfigEnum } = earlyWarningSetUp

export default modelExtend(pageModel, {
    namespace: 'earlyWarningSetUp',

    state: {
        list: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        detail: {},
        tableDisplay: [],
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
        },
        * warningConfigEnum({ payload }, { call, put, select }) {
            const parameterList = yield select(_ => _.earlyWarningSetUp.parameterList)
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
        },
        * create({ payload, resolve }, { call, put, select }) {
            const res = yield call(create, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        * modify({ payload, resolve }, { call, put, select }) {
            const res = yield call(modify, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        * remove({ payload, resolve }, { call, put, select }) {
            const res = yield call(remove, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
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
