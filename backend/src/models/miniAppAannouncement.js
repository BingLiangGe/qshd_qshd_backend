import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { query, addNotice, editNotice, deleteNotice, defaultData } from '../services/miniAppAannouncement';
import { pageModel } from './common';
import { config } from '../configs';
import { isSuccess } from '../configs/error';
import pathToRegexp from 'path-to-regexp';

const { prefix } = config;

export default modelExtend(pageModel, {
  namespace: 'miniAppAannouncement',

  state: {
    detailData: {},
    detailDisplay: []
  },

  subscriptions: {
    setup({ dispatch, history }) {
      history.listen(location => {
        // const id = location.pathname.split("/")[2]
        // if (pathToRegexp('/miniAppAannouncement/:id').exec(location.pathname)) {
        //   console.log(1111111111)
        //   dispatch({
        //     type: 'detail',
        //     payload: { ...defaultData, query: { id } }
        //   });
        // }
      });
    },
  },

  effects: {
    *query({ payload = {} }, { call, put }) {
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
    *detail({ payload = {} }, { call, put }) {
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
            detailData: resultData.records[0],
          },
        });
      } else {
        throw data;
      }
    },
    *addNotice({ payload, resolve }, { select, call, put }) {
      const data = yield call(addNotice, payload);
      if (isSuccess(data)) {
        if (data.data) {
          message.success("添加成功")
          yield put({ type: "query", payload: { ...defaultData } })
          resolve()
        } else {
          message.error("添加失败")
        }

      }

    },
    *editNotice({ payload, resolve, queryData }, { select, call, put }) {
      const data = yield call(editNotice, payload);
      if (isSuccess(data)) {
        if (data.data) {
          message.success("编辑成功")
          yield put({ type: "query", payload: { ...queryData } })
          resolve()
        } else {
          message.error("编辑失败")
        }

      }

    },
    *deleteNotice({ payload, resolve, queryData }, { select, call, put }) {
      const data = yield call(deleteNotice, payload.id);
      if (isSuccess(data)) {
        if (data.data) {
          message.success("删除成功")
          yield put({ type: "query", payload: { ...queryData } })
          resolve()
        } else {
          message.error("删除失败")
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
