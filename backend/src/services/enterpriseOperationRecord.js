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
};

const services = makeApi(api);
const {
  query,
} = services;

export {
  query,
};
export default services;
