import {
    query,
    detail,
    defaultData,
    finish,
    recovery,
    getCitys,
    getMobileAndNickname,
    addOrderBase
} from '../services/order'
import batteryStation from '../services/batteryStation'
import createModel from './base'
import { isSuccess } from '../configs/error'
import { lossBattery, queryDepositDetail } from "../services/deposit"
import { message, Modal } from "antd"

const { queryReason, setCabinet } = batteryStation

export default createModel({
    item: {},
    modalVisible2: false,
    modalVisible3: false,
    namespace: 'order',
    state: {
        citys: [],
        mobileAndNickname: null
    },
    subscriptions: {},
    effects: {
        * query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const res = yield call(query, payload)
            if (isSuccess(res)) {
                const { data: resultData, display } = res
                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: resultData.records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        tableDisplay: display
                    }
                })
            }

            yield put({
                type: "queryReason",
                payload: {}
            })
        },
        * detail({ payload }, { call, put }) {
            const data = yield call(detail, payload)
            const resultData = data.data
            if (data.code === '200') {
                yield put({
                    type: 'set',
                    data: resultData
                })
            } else {
                throw data
            }
        },
        * lose({ payload }, { select, put, call }) {
            const res = yield call(detail, payload)
            if (isSuccess(res)) {
                yield put({
                    type: 'querySuccess',
                    payload: {
                        isShowModal: true,
                        item: res.data
                    }
                })

            }
        },
        * finish({ payload, resolve }, { call }) {
            const res = yield call(finish, payload)
            if (isSuccess(res)) {
                resolve && resolve(res)
            }
        },
        * recovery({ payload, resolve }, { call }) {
            const res = yield call(recovery, payload)
            if (isSuccess(res)) {
                resolve && resolve(res)
            }
        },
        * withdrawing({ payload = {}, resolve }, { select, put, call }) {
            const res = yield call(lossBattery, payload)
            if (isSuccess(res)) {
                yield put({
                    type: 'querySuccess',
                    payload: {
                        isShowModal: false
                    }
                })
                yield put({
                    type: 'query',
                    payload: {
                        currentPage: 1,
                        pagesize: 20,
                        total: 1
                    }
                })
                resolve && resolve()
                Modal.success({
                    title: '清除成功',
                    content: (
                        <div>
                            <p>扣除用户押金:{res.data.money}</p>
                            <p>扣除用户月租金额:{res.data.fee}</p>
                        </div>
                    ),
                    onOk() {

                    }
                })
            }
        },
        * queryReason({ payload }, { call, put }) {
            const data = yield call(queryReason, 0)
            if (isSuccess(data)) {
                yield put({
                    type: 'set',
                    payload: {
                        reasonList: data.data || []
                    }
                })
            }
        },
        * setCabinet({ payload, resolve }, { call, put }) {
            const res = yield call(setCabinet, payload)
            if (isSuccess(res)) {
                if (res.data) {
                    message.success('操作成功')
                    resolve && resolve()
                } else {
                    message.success('操作失败')
                }
            }
        },
        * getCitys({ payload, resolve }, { call, put }) {
            yield put({
                type: 'set',
                payload: {
                    mobileAndNickname: null
                }
            })
            const data = yield call(getCitys, payload)
            if (isSuccess(data)) {
                yield put({
                    type: 'set',
                    payload: {
                        citys: data.data || []
                    }
                })
            }
        },
        * getMobileAndNickname({ payload, resolve }, { call, put }) {
            const data = yield call(getMobileAndNickname, payload)
            if (isSuccess(data)) {
                yield put({
                    type: 'set',
                    payload: {
                        mobileAndNickname: data.data
                    }
                })
            }
        },
        * addOrderBase({ payload, resolve }, { call, put }) {
            const res = yield call(addOrderBase, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        }
    },
    reducers: {
        querySuccess(state, { payload }) {
            return { ...state, ...payload }
        }
    }
}, query)
