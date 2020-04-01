/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import couponList, { defaultData } from '../services/couponList'
import monthlyFreezing from '../services/monthlyFreezing'

const { getCity } = monthlyFreezing
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, detail, addCoupon, detailListQuery, update, grant, getDetail } = couponList
import pathToRegexp from 'path-to-regexp'

export default modelExtend(pageModel, {
    namespace: 'couponList',

    state: {
        list: [],
        couponUsedList: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        couponUsedPagination: {
            current: 1,
            size: 20,
            total: 0
        },
        detail: {},
        tableDisplay: [],
        detailParams: "",
        couponDetail: undefined
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                if (pathToRegexp('/couponList/:id').exec(location.pathname)) {
                    dispatch({
                        type: "set",
                        payload: {
                            detailParams: location.pathname.split("/")[2]
                        }
                    })
                }

            })
        }
    },

    effects: {

        * query({ payload }, { call, put, select }) {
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
            const cityMsg = yield select(_ => _.couponList.cityMsg)
            if (!cityMsg || !cityMsg.length) {
                yield put({
                    type: "getCity",
                    payload: {}
                })
            }
        },
        * detailListQuery({ payload }, { call, put, select }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const couponId = yield select(_ => _.couponList.detailParams)
            payload.query.couponId = couponId
            const data = yield call(detailListQuery, payload)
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
                        couponUsedList: records,
                        couponUsedPagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        couponUsedTableDisplay: display
                    }
                })
            }
        },
        * getCity({ payload }, { call, put }) {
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
        },
        * addCoupon({ payload }, { call, put, select }) {
            const res = yield call(addCoupon, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                const pagination = yield select(_ => _.couponList.pagination)
                if (resultData) {
                    yield put({
                        type: 'edit',
                        payload: null
                    })
                    message.success("添加红包成功")
                    yield put({
                        type: "query",
                        payload: {
                            ...defaultData.query,
                            current: pagination.current,
                            size: pagination.pageSize
                        }
                    })
                } else {
                    message.error("添加红包失败")
                }
            }
        },
        * update({ payload, resolve }, { call, put, select }) {
            const res = yield call(update, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                const pagination = yield select(_ => _.couponList.pagination)
                if (resultData) {
                    yield put({
                        type: "query",
                        payload: {
                            ...defaultData.query,
                            current: pagination.current,
                            size: pagination.pageSize
                        }
                    })
                }
                resolve(resultData)
            }
        },
        * grant({ payload, resolve }, { call, put, select }) {
            const res = yield call(grant, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                const pagination = yield select(_ => _.couponList.pagination)
                yield put({
                    type: "query",
                    payload: {
                        ...defaultData.query,
                        current: pagination.current,
                        size: pagination.pageSize
                    }
                })
                resolve(resultData)
            }
        },
        * detail({ payload }, { call, put }) {
            const res = yield call(detail, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                yield put({
                    type: 'set',
                    payload: {
                        detailData: resultData
                    }
                })
            }
        },
        * getDetail({ payload, resolve }, { call, put }) {
            const res = yield call(getDetail, payload)
            if (isSuccess(res)) {
                const resultData = res.data
                resolve && resolve(resultData)
                yield put({
                    type: 'set',
                    payload: {
                        couponDetail: resultData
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
