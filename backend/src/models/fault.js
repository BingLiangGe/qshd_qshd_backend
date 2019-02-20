import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { query, detail, queryName, changeToWorkOrder } from '../services/alarm';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';

export default modelExtend(pageModel, {
  namespace: 'fault',

  state: {
    list: [],
    selectedKeys: [],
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
    *toWorkOrder({ payload }, { call, put }) {
      const res = yield call(changeToWorkOrder, payload);
      if (isSuccess(res)) {
        message.success('转为工单成功!');
        yield put({
          type: 'query',
          payload: {
            pageSize: 20, currentPage: 1, begin: 1, type: 1
          }
        });
      }
    }
  },

  reducers: {
    querySuccess(state, { payload }) {
      return { ...state, ...payload };
    }
  },
});
