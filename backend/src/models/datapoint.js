import modelExtend from 'dva-model-extend';
import { query, update } from '../services/datapoint';
import { pageModel } from './common';
import { config } from '../configs';
import createModel from './base';

const { prefix } = config;

export default createModel({
  namespace: 'datapoint',

  state: {

  },

  subscriptions: {
    setup({ dispatch, history }) {
      history.listen(location => {
        if (location.pathname === '/datapointList') {
          // dispatch({
          //   type: 'query',
          //   payload: location.query,
          // });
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
      if (data.code == '200') {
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
              pageSize: Number(resultData.size) || 10,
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
    querySuccess(state, { payload }) {
      return { ...state, ...payload };
    }
  },
}, query, () => { }, () => { }, update);
