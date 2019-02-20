// import { query, detail } from '../services/charityBill';
// import { orderList } from '../services/serviceEvalustion';
import { message } from 'antd';
import basicModel from './basic';
import { isSuccess } from '@s/maintainer';
import { list, add, detail, del } from '@s/installedRule';
import { assignDevice, getPreAssign, unbind, api as apiPaths } from '@s/device';

export default basicModel({
  namespace: 'installedRule',
  state: {
    addVisible: false,
    linkVisible: false,
    targets: [],
    linkRuleId: '',
    operator_pagination: {
      size: 20,
      current: 1,
    }
  },
  effects: {
    *addNew({ payload }, { put, call }) {
      const res = yield call(add, payload);
      if (isSuccess(res)) {
        message.success('添加成功!');
        yield put({
          type: 'updateState',
          payload: {
            addVisible: false,
          },
        });
        yield put({
          type: 'query',
        });
      }
    },
    *queryHandleList({ payload }, { put, call }) {
      const res = yield call(getPreAssign, payload);
      if (isSuccess(res)) {
        yield put({
          type: 'updateState',
          payload: {
            targets: res.data,
          },
        });
      }
    }
  },
}, list, add, del, 1, detail);
