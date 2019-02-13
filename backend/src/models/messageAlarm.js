import modelExtend from 'dva-model-extend';
import { query, detail } from '../services/messageAlarm';
import { query as pList, detail as pDetail } from '../services/product';
import { query as mList } from '../services/serviceMode';
import { pageModel } from './common';
import { config } from '../configs';
import { isSuccess } from '../configs/error';

const { prefix } = config;

export default modelExtend(pageModel, {
  namespace: 'messageAlarm',

  state: {
    detail: null,
    list: [],
    pList: [],
    mList: [],
    productDataPoints: [],
    selectedRowKeys: [],
    pagination: {
      current: 1,
      size: 20,
      total: 0
    },
  },

  subscriptions: {
    setup({ history, dispatch }) {
      history.listen(location => {
        if (location.pathname === '/messageAlarm') { // 每次刷新一下，获取最新
            dispatch({
                type: 'queryPlist'
            });
            dispatch({
                type: 'queryMlist'
          });
        }
      });
    }
  },

  effects: {
    *query({ payload }, { call, put }) {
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
              pageSize: Number(resultData.size) || 20,
              total: resultData.total,
            }
          },
        });
      }
    },
    *queryPlist({ payload }, { call, put }) {
        const data = yield call(pList, { size: 1000 });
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
    *queryMlist({ payload }, { call, put }) {
        const data = yield call(mList, { size: 1000 });
        if (isSuccess(data)) {
          const resultData = data.data;
          yield put({
            type: 'querySuccess',
            payload: {
                mList: resultData.records,
            },
          });
        }
      },
    *pDetail({ id, onSuccess }, { call, put }) {
        const data = yield call(pDetail, id);
        if (isSuccess(data)) {
          yield put({
            type: 'querySuccess',
            payload: {
              productDataPoints: data.data.productDataPoints,
            },
          });
          onSuccess && onSuccess();
        }
      },
    * detail({ id }, { call, put }) {
      const data = yield call(detail, id);
      if (isSuccess(data)) {
        yield put({
          type: 'querySuccess',
          payload: {
            detail: data.data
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
