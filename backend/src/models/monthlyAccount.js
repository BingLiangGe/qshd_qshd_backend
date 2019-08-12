
/**
 * Created by C:\Users\admin on 2019/06/25.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import monthlyAccount, { defaultData } from '../services/monthlyAccount';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail } = monthlyAccount;

export default modelExtend(pageModel, {
    namespace: 'monthlyAccount',

    state: {
        list: [],
        selectedRowKeys: [],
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
        tableDisplayDetail: [],
        tableDisplay: [],
        currentItem: null,
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => { });
        },
    },

    effects: {

        *query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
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
        edit(state, { payload }) {
            return { ...state, currentItem: payload };
        },
        set(state, { payload }) {
            return { ...state, ...payload };
        },
    },
});
