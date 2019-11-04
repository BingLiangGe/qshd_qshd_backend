/**
 * Created by C:\Users\admin on 2019/11/04.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import doubleElevenLuckDrawRecordList, { defaultData } from '../services/doubleElevenLuckDrawRecordList'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, template, upload, updateNumber } = doubleElevenLuckDrawRecordList

export default modelExtend(pageModel, {
    namespace: 'doubleElevenLuckDrawRecordList',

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
        * updateNumber({ payload, resolve }, { call, put }) {
            console.log(payload)
            const res = yield call(updateNumber, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                resolve && resolve(resultData)
            }
        }


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        }
    }
})
