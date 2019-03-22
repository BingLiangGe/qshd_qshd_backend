
/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import firmwareUpdate, { defaultData } from '../services/firmwareUpdate';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, create, remove } = firmwareUpdate;

export default modelExtend(pageModel, {
    namespace: 'firmwareUpdate',

    state: {
        currentItem: null,
        list: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        detail: {},
        tableDisplay: [],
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
            const res = yield call(detail, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                yield put({
                    type: 'set',
                    payload: {
                        detailData: resultData,
                    }
                });
            }
        },
        *create({ payload }, { put, call }) {
            const res = yield call(create, payload);
            if (isSuccess(res)) {
                message.success('添加成功!');
                yield put({
                    type: 'edit',
                    payload: null,
                });
                yield put({
                    type: 'query',
                    payload: {}
                });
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
