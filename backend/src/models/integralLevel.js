/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import integralLevel, { defaultData } from '../services/integralLevel'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, add, edit } = integralLevel

export default modelExtend(pageModel, {
    namespace: 'integralLevel',

    state: {
        list: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        detail: {},
        tableDisplay: []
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
        * add({ payload, resolve }, { call, put }) {
            const res = yield call(add, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        * editItem({ payload, resolve }, { call, put }) {
            const res = yield call(edit, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        }


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        }
    }
})
