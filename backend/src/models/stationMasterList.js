
/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import stationMasterList, { defaultData } from '../services/stationMasterList';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detailMsg, detail } = stationMasterList;

export default modelExtend(pageModel, {
    namespace: 'stationMasterList',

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
        detailMsg: {}, // 站长详情数据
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
            }
        },
        *detailMsg({ payload }, { call, put, select }) {
            const res = yield call(detailMsg, payload);
            if (isSuccess(res)) {
                const { data } = res;
                yield put({
                    type: 'set',
                    payload: {
                        detailMsg: data,
                    },
                });
            }
        },


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload };
        },
    },
});
