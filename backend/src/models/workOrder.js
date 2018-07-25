import modelExtend from 'dva-model-extend';
import { query, getPointList, getHandleList, getMaintainerList, detail } from '../services/workOrder';
import { pageModel } from './common';
import { config } from '../configs';
import { isSuccess } from '../configs/error';

const { prefix } = config;

export default modelExtend(pageModel, {
  namespace: 'workOrder',

  state: {
    list: [],
    detail: {},
    placeList: [],
    handleList: [],
    maintainerList: [],
    selectedRowKeys: [],
    pagination: {
      current: 1,
      size: 10,
      total: 0
    },
    handlePagination: {
      current: 1,
      size: 10,
      total: 0
    },
    placePagination: {
      current: 1,
      size: 10,
      total: 0
    },
  },

  subscriptions: {},

  effects: {
    *query({ payload }, { call, put }) {
      const data = yield call(query, payload);
      if (isSuccess(data)) {
        const resultData = data.data;
        yield put({
          type: 'querySuccess',
          payload: {
            list: resultData.records,
            pagination: {
              current: Number(resultData.current) || 1,
              pageSize: Number(resultData.size) || 10,
              total: resultData.total,
            }
          },
        });
      }
    },
    * queryPlaceList({ payload }, { call, put }) {
      const data = yield call(getPointList, payload);
      if (isSuccess(data)) {
        const resultData = data.data;
        yield put({
          type: 'querySuccess',
          payload: {
            placeList: resultData.records || [],
            placePagination: {
              current: Number(resultData.current) || 1,
              pageSize: Number(resultData.size) || 10,
              total: resultData.total,
            }
          },
        });
      }
    },
    * queryHandleList({ payload }, { call, put }) {
      const data = yield call(getHandleList, payload);
      if (isSuccess(data)) {
        const resultData = data.data;
        yield put({
          type: 'querySuccess',
          payload: {
            handleList: resultData.records || [],
            handlePagination: {
              current: Number(resultData.current) || 1,
              pageSize: Number(resultData.size) || 10,
              total: resultData.total,
            }
          },
        });
      }
    },
    * getMaintainerList({ payload, onSuccess }, { call, put }) {
      const data = yield call(getMaintainerList, payload);
      if (isSuccess(data)) {
        yield put({
          type: 'querySuccess',
          payload: {
            maintainerList: data.data || []
          },
        });
        onSuccess && onSuccess(data.data);
      }
    },
    * wDetail({ id }, { call, put }) {
      const data = yield call(detail, id);
      if (isSuccess(data)) {
        yield put({
          type: 'querySuccess',
          payload: {
            detail: data.data
          },
        });
      }
    },
  },

  reducers: {

    showModal(state, { payload }) {
      return { ...state, ...payload, modalVisible: true };
    },
    hideModal(state) {
      return { ...state, modalVisible: false };
    },
    showHandleModal(state, { payload }) {
      return { ...state, ...payload, modalHandleVisible: true };
    },
    hideHandleModal(state) {
      return { ...state, modalHandleVisible: false };
    },
    showPlaceModal(state, { payload }) {
      return { ...state, ...payload, modalPlaceVisible: true };
    },
    hidePlaceModal(state) {
      return { ...state, modalPlaceVisible: false };
    },

    querySuccess(state, { payload }) {
      return { ...state, ...payload };
    },

    switchIsMotion(state) {
      localStorage.setItem(`${prefix}userIsMotion`, !state.isMotion);
      return { ...state, isMotion: !state.isMotion };
    },

  },
});
