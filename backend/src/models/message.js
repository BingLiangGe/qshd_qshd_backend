import modelExtend from 'dva-model-extend';
import { query, defaultData } from '../services/message';
import { pageModel } from './common';
import { config } from '../configs';

const { prefix } = config;

export default modelExtend(pageModel, {
  namespace: 'message',

  state: {

  },

  subscriptions: {
    setup({ dispatch, history }) {
      history.listen(location => {
        if (location.pathname === '/messageList') {
          dispatch({
            type: 'query',
            payload: defaultData
          });
        }
      });
    },
  },

  effects: {

    *query({ payload = {} }, { call, put }) {
      if (JSON.stringify(payload) === '{}') {
        payload = { pagesize: 20, currentPage: 1, begin: 1 };
      }

      const data = yield call(query, payload);
      if (data.code === '200') {
        const resultData = data.data;
        const startIndex = (resultData.current - 1) * resultData.size;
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
            },
          },
        });
      } else {
        throw data;
      }
    }

  },

  reducers: {

    showModal(state, { payload }) {
      return { ...state, ...payload, modalVisible: true };
    },

    hideModal(state) {
      return { ...state, modalVisible: false };
    },

    switchIsMotion(state) {
      return { ...state, isMotion: !state.isMotion };
    },

    querySuccess(state, { payload }) {
      return { ...state, ...payload };
    }
  },
});
