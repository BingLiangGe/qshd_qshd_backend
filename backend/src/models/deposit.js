/**
 * 押金列表
 */
import createModel from './base';
import { queryDepositList, queryDepositDetail, refund, lossBattery } from '../services/deposit';
import { isSuccess } from '../configs/error';
import { message, Modal } from 'antd';
import { defaultData } from "../services/depositRdefund";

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
        * query({ payload }, { select, call, put }) {
            // const state = yield select(({ deposit }) => deposit);
            // const data = { ...state.pagination, ...payload, query: { ...payload.query } };
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData };
            }
            if (payload && payload.query && payload.query.serviceType === "") {
                delete payload.query.serviceType
            }
            const data = yield call(queryDepositList, payload);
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
        * refund({ payload = {} }, { select, put, call }) {
            const state = yield select(({ deposit }) => deposit);

            if (state.selectedRowKeys.length > 0) {
                yield put({
                    type: 'set',
                    payload: {
                        modalVisible: true
                    },
                });
                const res = yield call(queryDepositDetail, state.selectedRowKeys[0]);
                if (isSuccess(res)) {
                    yield put({
                        type: 'set',
                        payload: {
                            item: res.data
                        },
                    });
                }
            } else {
                message.warning('请选择押金');
            }
        },
        * sureRefund({ payload = {}, resolve }, { select, put, call }) {
            const state = yield select(({ deposit }) => deposit);
            const res = yield call(refund, state.selectedRowKeys[0]);
            if (isSuccess(res)) {
                yield put({
                    type: 'queryDepositList',
                    payload: {},
                });
                yield put({
                    type: 'set',
                    payload: {
                        modalVisible: false
                    },
                });
                resolve && resolve(1)
            }
        },
        * lose({ payload = {} }, { select, put, call }) {
            const state = yield select(({ deposit }) => deposit);
            if (state.selectedRowKeys.length > 0) {
                const res = yield call(queryDepositDetail, state.selectedRowKeys[0]);
                // alert(res.data.money);
                if (isSuccess(res)) {
                    yield put({
                        type: 'set',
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
        * withdrawing({ payload = {} }, { select, put, call }) {
            const state = yield select(({ deposit }) => deposit);
            const res = yield call(lossBattery, state.item.userId);
            if (isSuccess(res)) {
                // message.success("扣除用户:"+state.item.nickName+" 押金:"+ res.data.money + " 月租金额:"+ ,10);
                yield put({
                    type: 'set',
                    payload: {
                        modalVisible2: false,
                    }
                })
                Modal.success({
                    title: '清除成功',
                    content: (
                        <div>
                            <p>扣除用户押金:{ res.data.money }</p>
                            <p>扣除用户月租金额:{ res.data.fee }</p>
                        </div>
                    ),
                    onOk() {
                    },
                })
            }
        }
    },

    reducers: {
        querySuccess(state, { payload }) {
            const { list, pagination, tableDisplay } = payload;

            return {
                ...state,
                list,
                tableDisplay,
                pagination: {
                    ...state.pagination,
                    ...pagination,
                },
            };
        },
        set(state, { payload }) {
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
