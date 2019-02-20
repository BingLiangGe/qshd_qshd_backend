import modelExtend from 'dva-model-extend';
import { query, detail, queryName } from '../services/alarm';
import { pageModel } from './common';

export default modelExtend(pageModel, {
  namespace: 'alarm',

  state: {

  },

  subscriptions: {
    setup({ dispatch, history }) {
      history.listen(location => {
        if (location.pathname === '/alarmList') {
          // dispatch({
          //   type: 'query',
          //   payload: defaultData.query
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
    },
    *queryName({ payload = {} }, { call, put }) {
      const data = yield call(queryName, payload);
      if (data.code === '200') {
        const resultData = data.data;
        yield put({
          type: 'querySuccess',
          payload: {
            alarmNameList: resultData
          },
        });
      } else {
        throw data;
      }
    },
    *detail({ payload }, { select, call, put }) {
      const data = yield call(detail, payload);
      if (data.code === '200') {
        const resultData = data.data;
        const startIndex = (resultData.page.current - 1) * resultData.page.size;
        resultData.page.records.forEach((item, index) => {
          item.index = startIndex + index + 1;
        });

        yield put({
          type: 'querySuccess',
          payload: {
            detailData: resultData
          }
        });
      } else {
        throw data;
      }
    },

  },

  reducers: {
    querySuccess(state, { payload }) {
      return { ...state, ...payload };
    }
  },
});
