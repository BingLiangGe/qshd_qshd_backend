/**
 * Created by C:\Users\Peng on 2020/02/07.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import stationAmountDetails, { defaultData } from '../services/stationAmountDetails';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
import pathToRegexp from "path-to-regexp";

const { query, detail } = stationAmountDetails;

export default modelExtend(pageModel, {
    namespace: 'stationAmountDetails',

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
        queryId: null,
        pathname: null
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                if (pathToRegexp('/stationAmountDetails').exec(location.pathname)) {
                    location.query && dispatch({
                        type: "set",
                        payload: {
                            queryId: location.query.id,
                            pathname: location.query.pathname
                        }
                    })
                }
            });
        },
    },

    effects: {

        * query({ payload }, { call, put, select }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData };
            }
            const { queryId, pathname } = yield select(_ => _.stationAmountDetails)
            console.log(pathname)
            if (pathname === "/stationCashOut") {
                payload.query.extractId = queryId
            } else {
                payload.query.stationId = queryId
            }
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
        * detail({ payload }, { call, put }) {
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


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload };
        },
    },
});
