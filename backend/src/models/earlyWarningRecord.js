
/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import earlyWarningRecord, { defaultData } from '../services/earlyWarningRecord';
import monthlyFreezing from '../services/monthlyFreezing';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query } = earlyWarningRecord;
const { getCity } = monthlyFreezing;

export default modelExtend(pageModel, {
    namespace: 'earlyWarningRecord',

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
        cityMsg: [],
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
            yield put({ type: "getCity" })
        },
        *getCity({ payload }, { call, put, select }) {
            const cityMsg = yield select(_ => _.earlyWarningRecord.cityMsg)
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
