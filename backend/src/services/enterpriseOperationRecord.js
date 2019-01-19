import makeApi from './index';

export const defaultData = {
  current: 1,
  size: 20,
  query: {
    
  }
};

export const api = {
  //query: '/user/page',POST /company/companyWalletChargeOrder/companyRecordList
  query: '/company/companyWalletUseRecord/companyRecordList',
  detail: '/user/detail',
  movein: '/user/moveIn',
  moveout: '/user/moveOut'
};

const services = makeApi(api);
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
