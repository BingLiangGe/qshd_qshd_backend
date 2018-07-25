import modelExtend from 'dva-model-extend';
import { message } from 'dva';
import { pageModel } from './common';
import { config } from '../configs';
import { delay } from './base';
import { isSuccess } from '../configs/error';

const { prefix } = config;

const defaultData = {
  searchCount: true,
  openSort: true,
  isAsc: false,
  showTotal: null,
  orderByField: 'ctime',
};

export default modelExtend(pageModel, {
  namespace: 'shareBenefitInfo',

  state: {
    currentItem: {},
  },

  effects: {
  },

  reducers: {

  },
});
