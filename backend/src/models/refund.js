import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
import { routerRedux } from 'dva/router';
import { apply, audit, detail, perform, statistics, queryList } from '../services/refund';

export default modelExtend(pageModel, {
  namespace: 'refund',
  state: {

    list: [],
    rejectReason: '',
    selectedRowKeys: [],
    selectedKeys: [],  // 审核页面中选中的订单
    notPassVisible: false,
    refundOrders: [],
    refundStatus: 1,
    flag: 'orderNo',
    keyword: '',
    dateRange: [],
    statisticalData: {},
    queryParams: {
      current: 1,
      size: 10,
      total: 0,
      query: {
        status: 1,
      },
    },
    selectedRow: [],
    totalAmount: 0,
    detailItem: {},
  },
  subscriptions: {
    setup({ history, dispatch }) {
      history.listen(location => {
        if (location.pathname === '/refund') {
          dispatch({
            type: 'updateState',
            payload: {
              selectedRowKeys: [],
            }
          });
        }
        if (!location.pathname.includes('refund')) {
          dispatch({
            type: 'updateState',
            payload: {
              refundStatus: 1,
              queryParams: {
                current: 1,
                size: 10,
                total: 0,
                query: {
                  status: 1,
                },
              },
            }
          });
        }
      });
    },
  },
  effects: {
    * query({ payload = {}, payload: { query = {} } }, { call, put, select }) {
      const queryParams = yield select(({ refund }) => refund.queryParams);
      // const newQuery = { ...query, status: queryParams.query.status };
      const newQuery = { ...queryParams.query, ...query };
      Object.keys(newQuery).forEach(n => {
        if (newQuery[n] === null) {
          delete newQuery[n];
        }
      });
      payload = { ...queryParams, ...payload, query: newQuery };
      delete payload.total;
      const res = yield call(queryList, payload);
      if (isSuccess(res)) {
        const { current, size, records, total } = res.data;
        const startIndex = (current - 1) * size;
        records.forEach((r, i) => {
          r.index = startIndex + i + 1;
        });
        yield put({
          type: 'updateState',
          payload: {
            list: records,
            queryParams: {
              size,
              current,
              total,
              query: payload.query,
            }
          }
        });
      }
    },
    * detail({ payload }, { call, put }) {
      const res = yield call(detail, payload);
      if (isSuccess(res)) {
        yield put({
          type: 'updateState',
          payload: {
            detailItem: res.data,
          }
        });
      }
    },
    * statisticalData({ payload }, { call, put }) {
      const res = yield call(statistics, payload);
      if (isSuccess(res)) {
        yield put({
          type: 'updateState',
          payload: {
            statisticalData: res.data,
            totalAmount: res.data.amount,
          }
        });
      }
    },
    * reject({ payload }, { call, put, select }) {
      const selectedKeys = yield select(({ refund }) => refund.selectedKeys);
      const rejectReason = yield select(({ refund }) => refund.rejectReason);
      const res = yield call(audit, {
        audit: false,
        auditReason: rejectReason,
        refundNos: selectedKeys,
      });
      if (isSuccess(res)) {
        message.success('操作成功!');
        yield put({
          type: 'updateState',
          payload: {
            notPassVisible: true,
            rejectReason: '',
          }
        });
        yield put(routerRedux.goBack());
      }
    },
    * selOrders({ payload: { selectedRow } }, { put }) {
      const newStatisticalData = {
        count: selectedRow.length,
        amount: selectedRow.map(s => s.amount).reduce((prev, next) => (prev + next), 0)
      };
      yield put({
        type: 'updateState',
        payload: {
          statisticalData: newStatisticalData,
        }
      });
    }
  },
  reducers: {
  },
});
