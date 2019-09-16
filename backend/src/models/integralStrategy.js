/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import integralStrategy, { defaultData } from '../services/integralStrategy'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, edit } = integralStrategy

export default modelExtend(pageModel, {
    namespace: 'integralStrategy',

    state: {
        list: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        currentItem: null,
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
