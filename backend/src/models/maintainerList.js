import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { pageModel } from './common';
import { query, add, del, detail, isSuccess } from '../services/maintainer';

export default modelExtend(pageModel, {
  namespace: 'maintainerList',
  state: {
    list: [],
    currentItem: {},
    selectedKeys: [],
    addVisible: false,
    queryData: {
      size: 10,
      current: 1,
      total: 0,
      query: {},
    }
  },
  subscriptions: {

  },
  effects: {
    * query({ payload = {} }, { call, put, select }) {
      const queryData = yield select(({ maintainerList }) => maintainerList.queryData);
      payload = { ...queryData, ...payload };
      delete payload.total;
      const res = yield call(query, payload);
      if (isSuccess(res)) {
        const { total, records, current, size } = res.data;
        const startIndex = (current - 1) * size;
        records.forEach((r, i) => {
          r.index = startIndex + i + 1;
        });
        yield put({
          type: 'updateState',
          payload: {
            list: records,
            queryData: {
              size,
              current,
              total,
              query: payload.queryData || {},
            }
          }
        });
      }
    },
    * add({ payload }, { call, put }) {
      const res = yield call(add, payload);
      if (isSuccess(res)) {
        message.success('添加成功!');
        yield put({
          type: 'updateState',
          payload: {
            addVisible: false,
          }
        });
        yield put({
          type: query,
        });
      }
    },
    * remove({ payload }, { call, put }) {
      const res = yield call(del, payload);
      if (isSuccess(res)) {
        message.success('删除成功');
        yield put({
          type: 'updateState',
          payload: {
            selectedKeys: [],
          }
        });
        yield put({
          type: 'query',
        });
      }
    },
    * detail({ payload }, { call, put }) {
      const res = yield call(detail, payload);
      if (isSuccess(res)) {
        yield put({
          type: 'updateState',
          payload: {
            currentItem: res.data,
          }
        });
      }
    }
  },
  reducers: {

  }
});
