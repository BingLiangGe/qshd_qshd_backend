/**
 * 退款相关接口
 */
import makeApi from './index';

export const defaultData = {
  query: {
    searchCount: true,
    openSort: true,
    isAsc: false,
    orderByField: 'utime',
    size: 10
  }
};

const api = {
  queryList: '/refund/list',
  apply: '/refund/apply',
  audit: '/refund/audit',
  detail: '/refund/detail',
  perform: '/refund/refund',
  statistics: '/refund/statistics',
};

const services = makeApi(api);

const {
	apply,
  audit,
  queryList,
  detail,
  perform,
  statistics,
} = services;

export {
  apply,
  audit,
  queryList,
  detail,
  perform,
  statistics,
};
export default services;
