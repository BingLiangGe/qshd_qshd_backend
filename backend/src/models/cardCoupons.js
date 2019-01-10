import modelExtend from 'dva-model-extend';
import { query, detail, getInfo } from '../services/cardCoupons';
import { querybase as queryOper } from '../services/operator';
import { query as pList } from '../services/product';
import { pageModel } from './common';
import { config } from '../configs';
import { isSuccess } from '../configs/error';

const { prefix } = config;

export default modelExtend(pageModel, {
  namespace: 'cardCoupons',

  state: {
    detail: {},
    info: {},
    list: [],
    pList: [],
    oList: [],
    pagination: {
      current: 1,
      size: 20,
      total: 0
    },
    operPagination: {
      current: 1,
      size: 20,
      total: 0
    },
  },

  subscriptions: {
    setup({ history, dispatch }) {
      history.listen(location => {
        if (location.pathname === '/cardCoupons') { // 每次刷新一下，获取最新
          dispatch({
            type: 'queryPlist'
          });
        }
      });
    }
  },

  effects: {
    *query({ payload = {} }, { call, put }) {
      const data = yield call(query, payload);
      if (isSuccess(data)) {
        const resultData = data.data;
        const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
        resultData.records.forEach((item, index) => {
          item.index = startIndex + index + 1;
        });
        yield put({
          type: 'querySuccess',
          payload: {
            list: resultData.records,
            pagination: {
              current: Number(resultData.current) || 1,
              pageSize: Number(resultData.size) || 10,
              total: resultData.total,
            }
          },
        });
      }
    },
    *queryPlist({ payload }, { call, put }) {
      const data = yield call(pList, payload);
      if (isSuccess(data)) {
        const resultData = data.data;
        yield put({
          type: 'querySuccess',
          payload: {
            pList: resultData.records,
          },
        });
      }
    },
    *queryOlist({ payload }, { call, put }) {
      const data = yield call(queryOper, payload);
      if (isSuccess(data)) {
        const resultData = data.data;
        const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
        resultData.records.forEach((item, index) => {
          item.index = startIndex + index + 1;
        });
        yield put({
          type: 'querySuccess',
          payload: {
            oList: resultData.records,
            operPagination: {
              current: Number(resultData.current) || 1,
              pageSize: Number(resultData.size) || 10,
              total: resultData.total,
            }
          },
        });
      }
    },
    * detail({ id }, { call, put }) {
      const data = yield call(detail, { cardId: id });
      const info = yield call(getInfo, { cardId: id });
      if (isSuccess(info)) {
        yield put({
          type: 'querySuccess',
          payload: {
            detail: data.data.card,
            info: info.data
          },
        });
      }
    },
    * info({ id }, { call, put }) {
      const info = yield call(getInfo, { cardId: id });
      if (isSuccess(info)) {
        yield put({
          type: 'querySuccess',
          payload: {
            info: info.data
          },
        });
      }
    },
  },

  reducers: {

    showModal(state, { payload }) {
      return { ...state, ...payload, modalVisible: true };
    },
    hideModal(state, { payload }) {
      return { ...state, ...payload, modalVisible: false };
    },

    querySuccess(state, { payload }) {
      return { ...state, ...payload };
    },

  },
});
