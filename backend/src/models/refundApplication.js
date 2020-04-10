/**
 * Created by C:\Users\admin on 2020/01/13.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import refundApplication, { defaultData } from '../services/refundApplication'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, approval, aduitimg, deleteApplyImgs, getApplyImgs } = refundApplication

const defaultState = {
    list: [],
    selectedRowKeys: [],
    pagination: {
        current: 1,
        size: 20,
        total: 0
    },
    detail: {},
    tableDisplay: [],
    applyImgs: []
}

export default modelExtend(pageModel, {
    namespace: 'refundApplication',

    state: {
        ...defaultState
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
            payload.asc = false
            payload.orderByField = "ctime"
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
        * approval({ payload, resolve }, { call, put, select }) {
            const res = yield call(approval, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                if (resultData) {
                    message.success("操作成功")
                    yield put({
                        type: "edit",
                        payload: null
                    })
                    resolve && resolve()
                } else {
                    message.error("操作失败")
                }

            }
        },
        * getApplyImgs({ payload, resolve }, { call, put, select }) {
            const res = yield call(getApplyImgs, payload)
            if (isSuccess(res)) {
                const resultData = res.data || []
                yield put({
                    type: "set",
                    payload: {
                        applyImgs: resultData
                    }
                })
                resolve(resultData)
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
