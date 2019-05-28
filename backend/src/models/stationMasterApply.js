
/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import stationMasterApply, { defaultData } from '../services/stationMasterApply';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, approval } = stationMasterApply;

export default modelExtend(pageModel, {
    namespace: 'stationMasterApply',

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
        *approval({ payload, resolve }, { call, put }) {
            const res = yield call(approval, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                resolve && resolve(resultData)
            }
        },


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload };
        },
    },
});
