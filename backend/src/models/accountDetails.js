/**
 * 代理商
 */
import { create, update, defaultData, querybase, addMoney } from '../services/accountDetails';
import createModel from './base';
import { message } from 'antd';
import { isSuccess } from '../configs/error';

export default createModel({
    namespace: 'accountDetails',

    state: {
        list: [],
        data: {
            ...defaultData
        }
    },

    effects: {

        *querybase({ payload = {} }, { select, call, put }) {
            const state = yield select(({ accountDetails }) => accountDetails);
            payload = { ...state.data, ...payload };
            console.dir(payload)
            const data = yield call(querybase, payload);
            if (data.code === '200') {
                const { data: resultData } = data;
                let display = data.display
                const startIndex = (resultData.current - 1) * resultData.size;
                resultData.records.forEach((item, index) => {
                    item.index = startIndex + index + 1;
                });
                if (display == null) {
                    display = []
                }
                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: resultData.records,
                        tableDisplay: display,
                        data: {
                            ...payload,
                            current: Number(resultData.current) || 1,
                            size: Number(resultData.size) || 20,
                            total: resultData.total,
                        },
                    },
                });
            } else {
                throw data;
            }
        },
        *delete({ payload }, { call, put }) {
            const res = yield call(remove, payload);
            if (isSuccess(res)) {
                message[res.data === '删除成功' ? 'success' : 'warn'](res.data);
                yield put({
                    type: 'querybase',
                });
            } else {
                message.error(res.message);
            }
        },
        *addMoney({ payload, resolve }, { call, put }) {
            const res = yield call(addMoney, payload);
            if (isSuccess(res) && res.data) {
                message.success("添加" + (parseInt(payload.type) === 1 ? "可退余额" : payload.type === 3 ? "不可退余额" : "保证金") + "成功");
                resolve(1)
                yield put({
                    type: 'querySuccess',
                    payload: {
                        changeIndexGetMsg: true
                    },
                });
            }
        },

    },
    reducers: {
        querySuccess(state, { payload }) {
            return { ...state, ...payload };
        }
    },
}, querybase, create, update);
