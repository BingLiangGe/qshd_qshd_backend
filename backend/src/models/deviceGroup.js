import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { query, defaultData, delGroup } from '../services/deviceGroup';
import { pageModel } from './common';
import { config } from '../configs';
import { isSuccess } from '../configs/error';

const { prefix } = config;

export default modelExtend(pageModel, {
  namespace: 'deviceGroup',

  state: {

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
        resultData.records.map((item, index) => {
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
    *delGroup({ payload }, { select, call, put }) {
      const list = yield select(state => state.device.list);
      // yield put({ type: 'remove', ids: payload });
      const res = yield call(delGroup, payload);
      if (isSuccess(res)) {
        message[res.data.includes('成功') ? 'success' : 'warn'](res.data);
        yield put({
          type: 'query',
          payload: {}
        });
      } else {
        yield put({ type: 'list', list });
      }
    },
  },

  reducers: {
    querySuccess(state, { payload }) {
      return { ...state, ...payload };
    }
  },
});
