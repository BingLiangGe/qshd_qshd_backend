
/**
 * Created by C:\Users\admin on 2019/05/27.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import stationActivity, { defaultData } from '../services/stationActivity';
import monthlyFreezing from '../services/monthlyFreezing';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, create, approval, stationData, detail } = stationActivity;
const { getCity } = monthlyFreezing;

export default modelExtend(pageModel, {
    namespace: 'stationActivity',

    state: {
        list: [],
        selectedRowKeys: [],
        selectedRowKeysDetail: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        paginationDetail: {
            current: 1,
            size: 20,
            total: 0
        },
        detail: [],
        tableDisplay: [],
        tableDisplayDetail: [],
        cityMsg: [],
        stationData: {}, // 站长数据统计
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => { });
        },
    },

    effects: {

        *query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') { payload = { ...defaultData.query, query: {} }; }
            const data = yield call(query, payload);
            if (isSuccess(data)) {
                const { data: resultData, display } = data;
                const records = resultData.records || [];
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1;
                });
                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total,
                        },
                        tableDisplay: display
                    },
                });
                yield put({ type: "getCity" })
            }
        },
        *create({ payload, resolve }, { call, put, select }) {
            const res = yield call(create, payload);
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        *getCity({ payload }, { call, put, select }) {
            const cityMsg = yield select(_ => _.stationActivity.cityMsg)
            if (cityMsg.length) return
            const res = yield call(getCity, payload);
            if (isSuccess(res)) {
                const citys = [{ name: "选择地区", value: "" }]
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
        *approval({ payload, resolve }, { call, put }) {
            const res = yield call(approval, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                resolve && resolve(resultData)
            }
        },
        *stationData({ payload }, { call, put, select }) {
            const res = yield call(stationData, payload);
            if (isSuccess(res)) {
                const { data } = res;
                yield put({
                    type: 'set',
                    payload: {
                        stationData: data,
                    },
                });
            }
        },
        *detail({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') { payload = { ...defaultData.query, query: {} }; }
            const data = yield call(detail, payload);
            if (isSuccess(data)) {
                const { data: resultData, display } = data;
                const records = resultData.records || [];
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1;
                });
                yield put({
                    type: 'set',
                    payload: {
                        detail: records,
                        paginationDetail: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total,
                        },
                        tableDisplayDetail: display
                    },
                });
                yield put({ type: "stationData", payload: payload.query.activityId })
            }
        },

    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload };
        },
        edit(state, { payload }) {
            return { ...state, currentItem: payload };
        },
    },
});
