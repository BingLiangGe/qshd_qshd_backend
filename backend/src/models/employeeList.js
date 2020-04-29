/**
 * Created by home on 2018/9/20.
 */
import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import { query, defaultData, detail, movein, moveout, updateRemark } from '../services/employeeList'
import { pageModel } from './common'
import { config } from '../configs'
import { isSuccess } from '../configs/error'

const { prefix } = config

export default modelExtend(pageModel, {
    namespace: 'employeeList',

    state: {
        detailData: {},
        detailDisplay: []
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                if (location.pathname === '/messageList') {
                    dispatch({
                        type: 'query',
                        payload: defaultData
                    })
                }
            })
        }
    },

    effects: {

        * query({ payload = {} }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { pagesize: 20, currentPage: 1, begin: 1 }
            }
            const data = yield call(query, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const startIndex = (resultData.current - 1) * resultData.size
                resultData.records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: resultData.records,
                        tableDisplay: display,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        }
                    }
                })
            } else {
                throw data
            }
        },
        * detail({ payload }, { select, call, put }) {
            const data = yield call(detail, payload)
            if (isSuccess(data)) {
                yield put({
                    type: 'querySuccess',
                    payload: {
                        detailData: data.data,
                        detailDisplay: data.display
                    }
                })
            } else {
                throw data
            }
        },
        * moveIn({ payload }, { select, call, put }) {
            const data = yield call(movein, payload)
            if (isSuccess(data)) {
                message.success('移入成功')
                yield put({
                    type: 'querySuccess',
                    payload: {
                        isMoveIn: true
                    }
                })
            } else {
                message.error(data.message)
            }
        },
        * moveOut({ payload }, { select, call, put }) {
            const data = yield call(moveout, payload)
            if (isSuccess(data)) {
                message.success('移出成功')
                yield put({
                    type: 'querySuccess',
                    payload: {
                        isMovenOut: true
                    }
                })
            } else {
                message.error(data.message)
            }
        },
        * updateRemark({ payload }, { select, call, put }) {
            const data = yield call(updateRemark, payload)
            if (isSuccess(data)) {
                message.success('修改备注成功')
            } else {
                message.error(data.message)
            }
        }

    },

    reducers: {

        querySuccess(state, { payload }) {
            return { ...state, ...payload }
        }
    }
})
