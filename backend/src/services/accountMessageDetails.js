import makeApi from './index';

export const defaultData = {
  query: {
    size: 20,
    current: 1,
  }
};

export const api = {
  //query: '/user/page',POST /company/companyWalletChargeOrder/companyRecordList
  query: '/company/companyWalletChargeOrder/companyRecordList',
  detail: '/user/detail',
  movein: '/user/moveIn',
  moveout: '/user/moveOut'
};

const services = makeApi(api);
console.dir(services)
const {
  query,
  detail,
  movein,
  moveout,
} = services;

export {
  query,
  detail,
  movein,
  moveout,
};
export default services;
