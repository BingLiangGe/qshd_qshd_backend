/**
 * 充值卡
 */
import createModel from '../base';
import { Link } from 'dva/router';
import { isSuccess } from '../../configs/error';
import { querybase, open, close } from '../../services/card';
import { message } from 'antd';

export default createModel({
    namespace: 'card',

    state: {
        list: [], // 充值卡列表
        selectedRowKeys: [], // 已选择的行
        columns: [
            {
                title: '序号',
                dataIndex: 'index',
                fixed: 'left',
                width: 70,
            },
            {
                title: '充值卡号',
                dataIndex: 'cardNum',
                key: 'cardNum'
            },
            {
                title: '用户昵称',
                dataIndex: 'userName',
                key: 'userName'
            },
            {
                title: '手机号',
                dataIndex: 'mobile',
                key: 'mobile'
            },
            {
                title: '卡内余额',
                dataIndex: 'money',
                key: 'money',
            },
            {
                title: '充值卡状态',
                dataIndex: 'statusDesc',
                key: 'statusDesc',
            },
            {
                title: '绑定时间',
                dataIndex: 'bindCardTime',
                key: 'bindCardTime',
            },
            {
                title: '操作',
                key: 'opt',
                render: (text, record) => <Link to={`/cardList/${record.id}`}>详情</Link>
            }
        ],
        pagination: { // 分页参数
            current: 1,
            size: 20,
            total: 0
        },
        queryData: { // filter参数

        }
    },

    effects: {
        *querybase({ payload = {} }, { select, call, put }) {
            const state = yield select(({ card }) => card);
            payload = { ...state.pagination, query: state.queryData, ...payload };
            const data = yield call(querybase, payload);
            if (isSuccess(data)) {
                const resultData = data.data;
                const startIndex = (resultData.current - 1) * resultData.size;
                resultData.records.map((item, index) => {
                    item.index = startIndex + index + 1;
                });
                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: resultData.records,
                        query: payload.query,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            size: Number(resultData.size) || 10,
                            total: resultData.total
                        }
                    },
                });
            } else {
                message.error(data.message);
            }
        },

        *open({ payload = {} }, { select, call, put }) {
            const state = yield select(({ card }) => card);
            payload = { ids: state.selectedRowKeys };
            const data = yield call(open, payload);
            if (isSuccess(data)) {
                yield put({
                    type: 'querybase'
                });
            } else {
                message.error(data.message);
            }
        },

        *close({ payload = {} }, { select, call, put }) {
            const state = yield select(({ card }) => card);
            payload = { ids: state.selectedRowKeys };
            const data = yield call(close, payload);
            if (isSuccess(data)) {
                yield put({
                    type: 'querybase'
                });
            } else {
                message.error(data.message);
            }
        }
    },
    reducers: {
        querySuccess(state, { payload }) {
            return { ...state, ...payload };
        },
        updateSelectedRowKeys(state, { payload }) {
            return { ...state, ...payload };
        }
    },
});
