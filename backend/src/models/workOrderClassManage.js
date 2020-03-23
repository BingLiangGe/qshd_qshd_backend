/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import workOrderClassManage, { defaultData } from '../services/workOrderClassManage'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, add, remove, update, lowerleveldepartment, departmentalstaff, getcopygive } = workOrderClassManage


export default modelExtend(pageModel, {
    namespace: 'workOrderClassManage',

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
                resolve && resolve()
            }
        },
        * update({ payload, resolve }, { call, put }) {
            const res = yield call(update, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        * remove({ payload, resolve }, { call, put }) {
            const res = yield call(remove, payload)
            if (isSuccess(res)) {
                resolve && resolve()
            }
        }


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        }
    }
})
