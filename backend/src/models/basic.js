/**
 * 包含基本的增删改查功能
 */
import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';

export default function basicModel(model, query, create, remove, update, detail) {
  const base = modelExtend(pageModel, {
    namespace: 'basic',

    state: {
      list: [],
      versionList: null,
      currentItem: {},
      selectedRowKeys: [],
      total: 0,
      page: 1,
      creating: false,
      pagination: {
        size: 20,
        current: 1,
      },
      queryParams: {},
    },

    effects: {
      * query({ payload = {} }, { call, put, select }) {
        const selState = yield select(state => state[model.namespace]);
        const { pagination, queryParams } = selState;
        payload = { ...pagination, ...payload };
        payload.query = { ...queryParams };
        delete payload.total;
        const res = yield call(query, payload);
        if (isSuccess(res)) {
          const { current, size, records, total } = res.data;
          const startIndex = (current - 1) * size;
          records.forEach((r, i) => {
            r.index = startIndex + i + 1;
          });
          yield put({
            type: 'updateState',
            payload: {
              list: records,
              current, size, total,
              pagination: {
                size,
                current,
                query: payload.query,
              }
            }
          });
        }
      },

      *'delete'({ id }, { call, put }) {
        const res = yield call(remove, [id]);
        if (isSuccess(res)) {
          if (typeof res.data === 'string') {
            message[res.data.includes('成功') ? 'success' : 'error'](res.data);
          } else {
            message.success('删除成功');
          }
          yield put({
            type: 'updateState',
            payload: {
              selectedRowKeys: [],
            },
          });
          yield put({
            type: 'query',
            payload: {},
          });
        } else {
          message.error(res.massage);
        }
      },

      *multiDelete({ ids }, { call, put }) {
        const res = yield call(remove, ids);
        if (isSuccess(res)) {
          if (typeof res.data === 'string') {
            message[res.data.includes('成功') ? 'success' : 'error'](res.data);
          } else {
            message.success('删除成功');
          }
          yield put({
            type: 'updateState',
            payload: {
              selectedRowKeys: [],
            },
          });
          yield put({
            type: 'query',
            payload: {},
          });
        } else {
          message.error(res.message);
        }
      },

      *create({ payload }, { select, call, put, race }) {
        const { list, creating } = yield select(state => ({ list: state[model.namespace].list, creating: state[model.namespace].creating }));
        if (creating) {
          message.warning('请等待上一次创建成功');
          return;
        }
        yield put({ type: 'add', payload });
        yield put({ type: 'set', creating: true });
        const per = { ...payload };
        delete per.id;
        const { res, timeout } = yield race({ // 超时控制
          res: call(create, per),
          timeout: call(delay)
        });
        yield put({ type: 'set', creating: false });
        if (isSuccess(res)) {
          // yield put({ type: 'updateOne', payload: { ...payload, ...res.data } });
          yield put({ type: 'query' });
        } else {
          yield put({ type: 'edit', payload });
          yield put({ type: 'list', list });
          if (timeout) {
            message.error('任务超时');
          }
        }
      },

      *update({ payload }, { select, call, put }) {
        const old = yield select(state => state[model.namespace].list.find(t => t.id === payload.id));
        yield put({ type: 'updateOne', payload });
        const res = yield call(update, payload);
        if (isSuccess(res)) {
          message.success('更新成功');
          return;
        } else {
          yield put({ type: 'updateOne', payload: old });
        }
      },

      *detail({ payload }, { call, put }) {
        const res = yield call(detail, payload);
        if (isSuccess(res)) {
          yield put({
            type: 'updateState',
            payload: {
              currentItem: res.data,
            }
          });
        }
      },

      *updateParams({ payload }, { select, put }) {
        const queryParams = yield select(state => state[model.namespace].queryParams);
        yield put({
          type: 'updateState',
          payload: {
            queryParams: { ...queryParams, ...payload }
          }
        });
      },

      *updateSearchKey({ payload }, { select, put }) {
        const currState = yield select(state => state[model.namespace]);
        const { searchKey, queryParams } = currState;
        const oldWord = queryParams[searchKey];
        if (searchKey) { delete queryParams[searchKey]; }
        yield put({
          type: 'updateState',
          payload: {
            queryParams: {
              ...queryParams,
              [payload]: oldWord || '',
            },
            searchKey: payload,
          }
        });
      },

      *updateSearchWord({ payload }, { select, put }) {
        const currState = yield select(state => state[model.namespace]);
        const { searchKey, queryParams } = currState;
        yield put({
          type: 'updateState',
          payload: {
            queryParams: {
              ...queryParams,
              [searchKey]: payload,
            },
            keyword: payload,
          }
        });
      },

      *reset({ payload }, { put }) {
        yield put({
          type: 'updateState',
          payload: {
            queryParams: {},
            searchKey: payload.defaultKey,
            keyword: '',
          }
        });
        yield put({ type: 'query' });
      }
    },

    reducers: {
      edit(state, { payload }) {
        return { ...state, currentItem: payload };
      },
      add(state, { payload }) {
        return { ...state, list: state.list.concat(payload), currentItem: null };
      },
      updateOne(state, { payload }) {
        const list = state.list.map(t => t.id === payload.id ? { ...t, ...payload } : t);
        return { ...state, list, currentItem: null };
      },
      remove(state, { id, ids }) {
        const list = ids
          ? state.list.filter(t => !ids.includes(t.id))
          : state.list.filter(t => t.id !== id);
        return { ...state, list };
      },
      list(state, { list }) {
        return { ...state, list };
      },
      set(state, { payload, type, ...other }) {
        return { ...state, ...payload, ...other };
      },
      save(state, { payload }) {
        return { ...state, ...payload };
      }
    },
  });

  const keys = ['state', 'subscriptions', 'effects', 'reducers'];
  const newModel = { ...base, ...model };
  keys.forEach(k => newModel[k] = { ...base[k], ...model[k] });
  return newModel;
}

export function delay(timeout = 10000) {
  return new Promise(res => {
    setTimeout(() => res(true), timeout);
  });
}
