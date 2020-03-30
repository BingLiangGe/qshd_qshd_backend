/**
 * Created by C:\Users\admin on 2018/12/29.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import monthlyFreezing, { defaultData } from '../services/monthlyFreezing'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, detail, add, remove, edit, getCity } = monthlyFreezing
import pathToRegexp from 'path-to-regexp'

export default modelExtend(pageModel, {
    namespace: 'monthlyFreezing',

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
        cityMsg: null
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                const pathname = location.pathname
                if (pathToRegexp('/monthlyFreezing/:id').exec(location.pathname)) {
                    dispatch({
                        type: "set",
                        payload: {
                            activityId: pathname.split("/")[2]
                        }
                    })
                }
                dispatch({
                    type: "getCity",
                    payload: {}
                })
            })
        }
    },

    effects: {
        * callBack({ payload }, { call, put }) {
            if (isSuccess(payload.data)) {
                const { data: resultData, display } = payload.data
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
        * query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData.query }
            }
            const data = yield call(query, payload)
            yield put({
                type: "callBack",
                payload: { data }
            })

        },
        * detail({ payload }, { call, put, select }) {
            payload.query.activityId = yield select(({ monthlyFreezing }) => monthlyFreezing.activityId)
            const data = yield call(detail, payload)
            yield put({
                type: "callBack",
                payload: { data }
            })
        },
        * add({ payload }, { call, put, select }) {
            const res = yield call(add, payload.msg)
            if (isSuccess(res)) {
                yield put({
                    type: "query",
                    payload: { ...defaultData.query }
                })
                message.success('添加月卡冻结成功!')
                yield put({
                    type: "edit",
                    payload: false
                })
                payload.callBack()
            }

        },
        * remove({ payload }, { call, put }) {
            const res = yield call(remove, payload)
            if (isSuccess(res)) {
                yield put({
                    type: "query",
                    payload: { ...defaultData.query }
                })
                message.success('删除成功!')
            }
        },
        * changeVisibleStatus({ payload }, { call, put }) {
            const { resolve, id } = payload
            yield put({
                type: "set",
                payload: {
                    EditStatus: id || ""
                }
            })
            resolve && resolve(1)
        },
        * editItem({ payload }, { call, put }) {
            const res = yield call(edit, payload.msg)
            if (isSuccess(res)) {
                message.success('修改成功!')
                yield put({
                    type: "query",
                    payload: { ...defaultData.query }
                })
                yield put({
                    type: "edit",
                    payload: false
                })
                yield put({
                    type: "changeVisibleStatus",
                    payload: {}
                })
                payload.callBack()
            }

        },
        * getCity({ payload }, { call, put, select }) {
            const cityMsg = yield select(_ => _.monthlyFreezing.cityMsg)
            if (cityMsg) return
            const res = yield call(getCity, payload)
            if (isSuccess(res)) {
                const citys = []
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
