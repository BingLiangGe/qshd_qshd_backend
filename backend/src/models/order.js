import { query, detail, defaultData, finish, recovery } from '../services/order';
import createModel from './base';
import { isSuccess } from '../configs/error';
import { lossBattery, queryDepositDetail } from "../services/deposit";
import { message, Modal } from "antd";

export default createModel({
    item: {},
    modalVisible2: false,
    modalVisible3: false,
    namespace: 'order',
    state: {},
    subscriptions: {},
    effects: {
        *query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData };
            }
            const res = yield call(query, payload);
            if (isSuccess(res)) {
                const { data: resultData, display } = res;
                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: resultData.records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total,
                        },
                        tableDisplay: display
                    },
                });
            }
        },
        *detail({ payload }, { call, put }) {
            const data = yield call(detail, payload);
            const resultData = data.data;
            if (data.code === '200') {
                yield put({
                    type: 'set',
                    data: resultData
                });
            } else {
                throw data;
            }
        },
        *lose({ payload }, { select, put, call }) {
            const res = yield call(detail, payload);
            if (isSuccess(res)) {
                yield put({
                    type: 'querySuccess',
                    payload: {
                        isShowModal: true,
                        item: res.data
                    }
                });

            }
        },
        *finish({ payload, resolve }, { call }) {
            const res = yield call(finish, payload);
            if (isSuccess(res)) {
                resolve && resolve(res)
            }
        },
        *recovery({ payload, resolve }, { call }) {
            const res = yield call(recovery, payload);
            if (isSuccess(res)) {
                resolve && resolve(res)
            }
        },
        *withdrawing({ payload = {}, resolve }, { select, put, call }) {
            const res = yield call(lossBattery, payload);
            if (isSuccess(res)) {
                yield put({
                    type: 'querySuccess',
                    payload: {
                        isShowModal: false,
                    }
                });
                yield put({
                    type: 'query',
                    payload: {
                        currentPage: 1,
                        pagesize: 20,
                        total: 1
                    },
                });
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

                    },
                })
            }
        }
    },
    reducers: {
        querySuccess(state, { payload }) {
            return { ...state, ...payload };
        }
    }
}, query);
