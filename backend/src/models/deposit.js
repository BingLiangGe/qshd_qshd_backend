/**
 * 押金列表
 */
import createModel from './base';
import { queryDepositList, queryDepositDetail, refund } from '../services/deposit';
import { isSuccess } from '../configs/error';
import { Link } from 'dva/router';
import { message } from 'antd';

const defaultDepositDetailState = {
    item: {},
    modalVisible: false,
    list: [],
    tableDisplay: [],
    selectedRowKeys: [],
    pagination: { // 分页参数
        current: 1,
        size: 10,
        total: 0
    },
    query: {}
};

export default createModel({
    namespace: 'deposit',

    state: { ...defaultDepositDetailState },

    effects: {
        *queryDepositList({ payload = {} }, { select, call, put }) {
            const state = yield select(({ deposit }) => deposit);
            const data = { ...state.pagination, query: state.query, ...payload };
            const res = yield call(queryDepositList, data);
            if (isSuccess(res)) {
                const resultData = res.data;
                const startIndex = (resultData.current - 1) * resultData.size;
                resultData.records.map((item, index) => {
                    item.index = startIndex + index + 1;
                });
                yield put({
                    type: 'querySuccess',
                    payload: {
                        queryData: data.query,
                        list: res.data.records,
                        tableDisplay: res.display,
                        pagination: {
                            current: Number(res.data.current) || 1,
                            size: Number(res.data.size) || 10,
                            total: res.data.total
                        }
                    },
                });
            }
        },
        *refund({ payload = {} }, { select, put, call }) {
            const state = yield select(({ deposit }) => deposit);

            if (state.selectedRowKeys.length > 0) {
                yield put({
                    type: 'querySuccess',
                    payload: {
                        modalVisible: true
                    },
                });
                const res = yield call(queryDepositDetail, state.selectedRowKeys[0]);
                if (isSuccess(res)) {
                    yield put({
                        type: 'querySuccess',
                        payload: {
                            item: res.data
                        },
                    });
                }
            } else {
                message.error('请选择押金');
            }
        },
        *sureRefund({ payload = {} }, { select, put, call }) {
            const state = yield select(({ deposit }) => deposit);
            const res = yield call(refund, state.selectedRowKeys[0]);
            if (isSuccess(res)) {
                yield put({
                    type: 'queryDepositList',
                    payload: {
                    },
                });
                yield put({
                    type: 'querySuccess',
                    payload: {
                        modalVisible: false
                    },
                });
            }
        }
    },

    reducers: {
        querySuccess(state, { payload }) {
            return { ...state, ...payload };
        },
        reset() {
            return {
                ...defaultDepositDetailState
            };
        },
        selectChange(state, { payload }) {
            return { ...state, ...payload };
        }
    },
});
