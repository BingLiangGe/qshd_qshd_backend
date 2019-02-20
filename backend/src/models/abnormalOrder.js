import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { pageModel } from './common';
import { query as queryAb, detail, apply, finish } from '../services/order';
import { isSuccess } from '../configs/error';

export default modelExtend(pageModel, {
  namespace: 'abnormalOrder',
  state: {
    list: [],
    selectedRowKeys: [],
    refundVisible: false,
    refundItem: {},
    queryParams: {
      currentPage: 1,
      pagesize: 20,
      total: 1,
    },
    detailItem: {}
  },
  effects: {
    * queryList({ payload = {} }, { call, put, select }) {
      const queryParams = yield select(({ abnormalOrder }) => abnormalOrder.queryParams);
      payload = { ...queryParams, ...payload, status: '-2' };
      delete payload.total;
      const res = yield call(queryAb, payload);
      if (isSuccess(res)) {
        const { records, current, size, total } = res.data;
        yield put({
          type: 'set',
          payload: {
            list: records,
            queryParams: {
              pagesize: size,
              currentPage: current,
              total,
              query: payload.query,
            }
          }
        });
      }
    },
    * queryDetail({ payload }, { call, put }) {
      const res = yield call(detail, payload);
      if (isSuccess(res)) {
        yield put({
          type: 'set',
          payload: {
            detailItem: res.data,
          }
        });
      }
    },
    * apply({ payload }, { call, put, select }) {
      const orderNo = yield select(({ abnormalOrder }) => abnormalOrder.refundItem.orderBaseListDto.orderNo);
      const res = yield call(apply, { ...payload, orderNo });
      if (isSuccess(res)) {
        message.success('发起退款成功!');
        yield put({
          type: 'set',
          payload: {
            refundVisible: false,
          }
        });
        yield put({
          type: 'queryList',
        });
      }
    },
    * finish({ payload }, { call, put }) {
      const res = yield call(finish, payload);
      if (isSuccess(res)) {
        message.success('订单状态已转为已完成!');
        yield put({
          type: 'queryList',
        });
      }
    }
  },
  reducers: {
    set(state, { payload }) {
      return { ...state, ...payload };
    }
  },
});
