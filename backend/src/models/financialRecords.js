
/**
 * Created by C:\Users\admin on 2019/01/14.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import financialRecords, { defaultData } from '../services/financialRecords';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, revoke } = financialRecords;

export default modelExtend(pageModel, {
    namespace: 'financialRecords',

    state: {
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
        *revoke({ payload, resolve }, { call, put }) {
            const res = yield call(revoke, payload);
            if (isSuccess(res)) {
                message.success('撤销成功!');
                resolve && resolve()
            } else {
                message.error('撤销失败!');
            }
        },


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload };
        },
    },
});
