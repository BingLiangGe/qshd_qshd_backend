/**
 * Created by C:\Users\admin on 2019/07/24.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import unitWarehouseSingular, { defaultData } from '../services/unitWarehouseSingular'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, getDoorVersion } = unitWarehouseSingular

export default modelExtend(pageModel, {
    namespace: 'unitWarehouseSingular',

    state: {
        list: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        doorVersion: null,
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
            yield put({ type: "getDoorVersion" })
        },
        * getDoorVersion({ payload }, { call, put, select }) {
            const doorVersion = yield select(_ => _.unitWarehouseSingular.doorVersion)
            if (doorVersion && doorVersion.length) return
            let resultData = []
            try {
                const res = yield call(getDoorVersion, payload)
                if (isSuccess(res)) {
                    res.data.forEach(item => {
                        if (item !== null)
                            resultData.push({ name: item, value: item })
                    })

                }
            } finally {
                yield put({
                    type: 'set',
                    payload: {
                        doorVersion: resultData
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
