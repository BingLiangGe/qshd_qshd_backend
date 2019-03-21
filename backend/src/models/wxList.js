import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { query, defaultData, detail, movein, moveout, queryAgent, updateMobile } from '../services/wxList';
import { pageModel } from './common';
import { config } from '../configs';
import { isSuccess } from '../configs/error';

const { prefix } = config;

export default modelExtend(pageModel, {
  namespace: 'wxList',

  state: {
    detailData: {},
    detailDisplay: []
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

    *queryAgent({ payload = {} }, { call, put }) {
      if (JSON.stringify(payload) === '{}') {
        payload = { pagesize: 20, currentPage: 1, begin: 1 };
      }
      const data = yield call(queryAgent, payload);
      if (isSuccess(data)) {
        const { data: resultData, display } = data;
        const startIndex = (resultData.current - 1) * resultData.size;
        resultData.records.forEach((item, index) => {
          item.index = startIndex + index + 1;
        });
        yield put({
          type: 'querySuccess',
          payload: {
            list: resultData.records,
            tableDisplay: display,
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
    *query({ payload = {} }, { call, put }) {
      if (JSON.stringify(payload) === '{}') {
        payload = { pagesize: 20, currentPage: 1, begin: 1 };
      }
      const data = yield call(query, payload);
      if (isSuccess(data)) {
        const { data: resultData, display } = data;
        const startIndex = (resultData.current - 1) * resultData.size;
        resultData.records.forEach((item, index) => {
          item.index = startIndex + index + 1;
        });
        yield put({
          type: 'querySuccess',
          payload: {
            list: resultData.records,
            tableDisplay: display,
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
    *detail({ payload }, { select, call, put }) {
      const data = yield call(detail, payload);
      if (isSuccess(data)) {
          data.data.bindMobile = data.data.mobile ? "是" : "否"
        yield put({
          type: 'querySuccess',
          payload: {
            detailData: data.data,
            detailDisplay: data.display
          },
        });
      }
    },
    *moveIn({ payload }, { select, call, put }) {
      const data = yield call(movein, payload);
      if (isSuccess(data)) {
        message.success('移入成功');
        yield put({
          type: 'querySuccess',
          payload: {
            isMoveIn: true
          }
        });
      } else {
        message.error(data.message);
      }
    },
    *moveOut({ payload }, { select, call, put }) {
      const data = yield call(moveout, payload);
      if (isSuccess(data)) {
        message.success('移出成功');
        yield put({
          type: 'querySuccess',
          payload: {
            isMovenOut: true
          }
        });
      } else {
        message.error(data.message);
      }
    },
    *updateMobile({ payload, resolve }, { select, call, put }) {
      const data = yield call(updateMobile, payload);
      if (isSuccess(data)) {
        if (data.data) {
          message.success('更改成功');
          yield put({
            type: 'detail',
            payload: payload.userId
          });
          resolve(1)
        } else {
          message.error('更改失败');
        }
      }
    },

  },

  reducers: {

    querySuccess(state, { payload }) {
      return { ...state, ...payload };
    }
  },
});
