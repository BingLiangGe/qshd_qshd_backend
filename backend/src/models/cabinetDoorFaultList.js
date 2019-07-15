
/**
 * Created by C:\Users\Micheal.chen on 2018/10/29.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import cabinetDoorFaultList, { defaultData } from '../services/cabinetDoorFaultList';
import batteryStation from '../services/batteryStation';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, setCabinet } = cabinetDoorFaultList;
const { queryReason, setCabinetDoorAndChargeEnableStatus } = batteryStation

export default modelExtend(pageModel, {
    namespace: 'cabinetDoorFaultList',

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
            console.log(payload)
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
                        tableDisplay: display,
                    },
                });
                yield put({
                    type: "queryReason",
                    payload: {}
                })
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
        *setCabinet({ payload }, { call, put }) {
            const res = yield call(setCabinet, payload);
            if (isSuccess(res)) {
                yield put({
                    type: 'query',
                    payload: {
                        "pages": 1,
                        "query": {
                            "sno": payload.sno,
                        },
                        "size": 20,
                        "total": 0,
                    },
                });
                yield put({
                    type: 'updateState',
                    payload: {
                        refundVisible: false,
                    }
                })

                message.success('操作成功');
            }
        },
        *setCabinetDoorAndChargeEnableStatus({ payload }, { call, put }) {
            const res = yield call(setCabinetDoorAndChargeEnableStatus, payload);
            if (isSuccess(res)) {
                yield put({
                    type: 'query',
                    payload: {
                        "pages": 1,
                        "query": {
                            "sno": payload.sno,
                        },
                        "size": 20,
                        "total": 0,
                    },
                });
                yield put({
                    type: 'updateState',
                    payload: {
                        refundVisible: false,
                    }
                })

                message.success('操作成功');
            }
        },
        *queryReason({ payload }, { call, put }) {
            const data = yield call(queryReason, 2);
            if (isSuccess(data)) {
                yield put({
                    type: 'set',
                    payload: {
                        reasonList: data.data[2] || [],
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
