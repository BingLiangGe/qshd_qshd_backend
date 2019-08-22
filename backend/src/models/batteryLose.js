
/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import modelExtend from 'dva-model-extend';
import batteryLose, { defaultData } from '../services/batteryLose';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
import { message } from "antd"
const { query, apply, applylist, audit, getApplyImgs, getApplyDetail } = batteryLose;

export default modelExtend(pageModel, {
    namespace: 'batteryLose',

    state: {
        list: [],
        applyList: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        applyPagination: {
            current: 1,
            size: 20,
            total: 0
        },
        detail: {},
        tableDisplay: [],
        applyTableDisplay: [],
        applyImgs: []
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
        *getApplyDetail({ payload, resolve }, { call, put, select }) {
            const data = yield call(getApplyDetail, payload);
            if (isSuccess(data)) {
                resolve && resolve(data.data)
            }
        },
        *applylist({ payload }, { call, put, select }) {
            if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
            const data = yield call(applylist, payload);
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
                        applyList: records,
                        applyPagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total,
                        },
                        applyTableDisplay: display
                    },
                });
            }
        },
        *apply({ payload, resolve }, { call, put, select }) {
            const res = yield call(apply, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                if (resultData) {
                    message.success("申请成功")
                    yield put({
                        type: "edit",
                        payload: null
                    })
                    resolve && resolve()
                } else {
                    message.error("申请失败")
                }

            }
        },
        *audit({ payload, resolve }, { call, put, select }) {
            const res = yield call(audit, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                if (resultData) {
                    message.success("审批成功")
                    yield put({
                        type: "edit",
                        payload: null
                    })
                    resolve && resolve()
                } else {
                    message.error("审批失败")
                }

            }
        },
        *getApplyImgs({ payload, resolve }, { call, put, select }) {
            const res = yield call(getApplyImgs, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                if (resultData) {
                    yield put({
                        type: "set",
                        payload: {
                            applyImgs: resultData
                        }
                    })
                }

            }
        },


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload };
        },
        setData(state, { payload }) {
            return {
                ...state,
                tempDetail: { ...state.tempDetail, ...payload }
            };
        },
        edit(state, { payload }) {
            return { ...state, currentItem: payload };
        }
    },
});
