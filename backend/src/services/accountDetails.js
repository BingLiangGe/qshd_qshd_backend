/**
 * Created by home on 2018/9/12.
 */
import makeApi from './index';
import { request, config } from '../configs';
export const api = {
  create: '/company/company/add',
  update: '/company/company/edit',
  detail: '/company/company/detail',
  querybase: '/company/company/list',
  addMoney: '/company/companyWallet/addMoney',

  switchStatus: '/agent/switch',

};
export const defaultData = {// 请求数据
  current: 1,
  size: 20,
  total: 0
};
const services = makeApi(api);

const {
  create,
  update,
  detail,
  querybase,
  addMoney
} = services;

services.querybase = function querybase(params) {
  return request({
    url: api.querybase,
    method: 'get',
    data: params,
  });
};
function bindingAccountList(data) {
  return request({
    data,
    url: config.api.bindingAccountList,
    method: 'get',
  });
}
export {
  create,
  update,
  detail,	bindingAccountList,
  querybase,
  addMoney
};

export default services;
