/**
 * 押金列表
 */
import createModel from './base';
import { queryDepositList, queryDepositDetail, refund, lossBattery } from '../services/deposit';
import { isSuccess } from '../configs/error';
import { message, Modal } from 'antd';

const defaultDepositDetailState = {
    item: {},
    modalVisible: false,
    list: [],
    tableDisplay: [],
    selectedRowKeys: [],
    pagination: { // 分页参数
        current: 1,
        size: 20,
        total: 0
    },
    queryData: {}
};

export default createModel({
    namespace: 'deposit',

    state: { ...defaultDepositDetailState },

    effects: {
        *queryDepositList({ payload = {} }, { select, call, put }) {
            const state = yield select(({ deposit }) => deposit);
            const data = { ...state.pagination, ...payload, query: { ...payload.query } };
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
                            size: Number(res.data.size) || 20,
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
                message.warning('请选择押金');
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
        },
        *lose({ payload = {} }, { select, put, call }) {
            const state = yield select(({ deposit }) => deposit);
            if (state.selectedRowKeys.length > 0) {
                const res = yield call(queryDepositDetail, state.selectedRowKeys[0]);
                // alert(res.data.money);
                if (isSuccess(res)) {
                    yield put({
                        type: 'querySuccess',
                        payload: {
                            modalVisible2: true,
                            item: res.data
                        },
                    });
                }
            } else {
                message.error('请选择一行数据');
            }
        },
        *withdrawing({ payload = {} }, { select, put, call }) {
            const state = yield select(({ deposit }) => deposit);
            const res = yield call(lossBattery, state.item.userId);
            if (isSuccess(res)) {
                // message.success("扣除用户:"+state.item.nickName+" 押金:"+ res.data.money + " 月租金额:"+ ,10);
                yield put({
                    type: 'querySuccess',
                    payload: {
                        modalVisible2: false,
                    }
                })
                Modal.success({
                    title: '清除成功',
                    content: (
                        <div>
                            <p>扣除用户押金:{res.data.money}</p>
                            <p>扣除用户月租金额:{res.data.fee}</p>
                        </div>
                    ),
                    onOk() { },
                })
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
