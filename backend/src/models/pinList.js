import modelExtend from 'dva-model-extend';
import { queryUser } from '../services/pinList';
import { pageModel } from './common';

export default modelExtend(pageModel, {
  namespace: 'pinList',

  state: {
    list: [],
    detailData: {},
    pagination: {
			current: 1,
			size: 20,
			total: 0
		},
  },

  subscriptions: {},

  effects: {

    *query({ payload = {} }, { call, put }) {
      console.log(payload)
      if (JSON.stringify(payload) === '{}') {
        payload = { size: 20, current: 1};
      }
      const data = yield call(queryUser, payload);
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
              size: Number(resultData.size) || 10,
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
});
