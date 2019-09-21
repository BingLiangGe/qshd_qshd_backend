/**
 * Created by C:\Users\admin on 2019/09/21.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import agentBusinessIncome, { defaultData } from '../services/agentBusinessIncome'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, queryData, detail } = agentBusinessIncome

export default modelExtend(pageModel, {
    namespace: 'agentBusinessIncome',

    state: {
        list: [],
        selectedRowKeys: [],
        tableDisplay: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        monthList: [],
        monthSelectedRowKeys: [],
        monthTableDisplay: [],
        monthPagination: {
            current: 1,
            size: 20,
            total: 0
        },
        dayList: [],
        daySelectedRowKeys: [],
        dayTableDisplay: [],
        dayPagination: {
            current: 1,
            size: 20,
            total: 0
        },

        detail: {},
        queryData: null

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
                    type: 'set',
                    payload: {
                        [payload.query.type === 1 ? "list" : "monthList"]: records,
                        [payload.query.type === 1 ? "pagination" : "monthPagination"]: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        [payload.query.type === 1 ? "tableDisplay" : "monthTableDisplay"]: display
                    }
                })
            }
            yield put({
                type: "queryData"
            })
        },
        * detail({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const data = yield call(detail, payload)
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
                        dayList: records,
                        dayPagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        dayTableDisplay: display
                    }
                })
            }
        },
        * queryData({ payload }, { call, put, select }) {
            const detailData = yield select(_ => _.agentBusinessIncome.detailData)
            if (detailData) return
            const res = yield call(queryData, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                yield put({
                    type: 'set',
                    payload: {
                        queryData: resultData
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
})
