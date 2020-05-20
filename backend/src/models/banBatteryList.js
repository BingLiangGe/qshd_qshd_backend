import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { add, list, remove } from '../services/banBatteryList';
import { pageModel } from './common';
import { config } from '../configs';
import { isSuccess } from '../configs/error';

const { prefix } = config;

export default modelExtend(pageModel, {
    namespace: 'banBatteryList',

    state: {
        queryData: {
            current: 1,
            size: 20,
            total: 0
        }
    },
    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                if (location.pathname === '/banBatteryList') { // 每次刷新一下，获取最新
                    dispatch({
                        type: 'banBatteryList/query'
                    });
                }
            });
        },
    },
    effects: {

        *query({ payload = {} }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { size: 20, current: 1, total: 0 };
            }
            const data = yield call(list, payload);
            if (data.code === '200') {
                const resultData = data.data;
                const startIndex = (resultData.current - 1) * resultData.size;
                resultData.records.map((item, index) => {
                    item.index = startIndex + index + 1;
                });
                yield put({
                    type: 'querySuccess',
                    payload: {
                        resultData,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total,
                        },
                    },
                });
            } else {
                throw data;
            }
        },
        * remove({ payload, resolve }, { call, put }) {
            const res = yield call(remove, payload)
            if (isSuccess(res)) {
                resolve && resolve()
            }
        },
        * add({ payload, resolve }, { call, put }) {
            const res = yield call(add, payload)
            if (isSuccess(res)) {
                resolve && resolve()
            }
        }
    },

    reducers: {
        querySuccess(state, { payload }) {
            return { ...state, ...payload };
        }
    },
});
