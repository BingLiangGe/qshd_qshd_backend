/**
 * Created by C:\Users\admin on 2019/11/20.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import operationAssets, { defaultData } from '../services/operationAssets'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query } = operationAssets

export default modelExtend(pageModel, {
    namespace: 'operationAssets',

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
        }


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        }
    }
})
