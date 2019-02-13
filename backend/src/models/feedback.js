import modelExtend from 'dva-model-extend';
import { queryUser, queryBusiness, userDetail, businessDetail, defaultData } from '../services/feedback';
import { pageModel } from './common';

export default modelExtend(pageModel, {
  namespace: 'feedback',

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
      if (JSON.stringify(payload) === '{}') {
        payload = { pagesize: 20, currentPage: 1, begin: 1 };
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
              pageSize: Number(resultData.size) || 20,
              total: resultData.total,
            },
          },
        });
      } else {
        throw data;
      }
    },
    *userdetail({ payload = {} }, { call, put }) {
      const data = yield call(userDetail, payload);
      if (data.code === '200') {
        yield put({
          type: 'querySuccess',
          payload: {
            detailData: data.data,
          },
        });
      } else {
        throw data;
      }
    },
    *businessdetail({ payload = {} }, { call, put }) {
      const data = yield call(businessDetail, payload);
      if (data.code === '200') {
        yield put({
          type: 'querySuccess',
          payload: {
            detailData: data.data,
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
