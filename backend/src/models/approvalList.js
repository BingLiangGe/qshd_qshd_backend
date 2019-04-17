
/**
 * Created by C:\Users\admin on 2019/04/17.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import approvalList, { defaultData } from '../services/approvalList';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, update } = approvalList;

export default modelExtend(pageModel, {
    namespace: 'approvalList',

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
                    type: 'set',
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
        *update({ payload, resolve, callQuery }, { call, put, select }) {
            const res = yield call(update, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                const pagination = yield select(_ => _.approvalList.pagination)
                if (resultData) {
                    if(!callQuery) {
                        yield put({
                            type: "query",
                            payload: {
                                ...defaultData.query,
                                current: pagination.current,
                                size: pagination.pageSize,
                            }
                        })
                    }else {
                        yield put({
                            type: "detail",
                            payload: callQuery
                        })
                    }
                    
                }
                resolve(resultData)
            }
        },


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload };
        },
    },
});
