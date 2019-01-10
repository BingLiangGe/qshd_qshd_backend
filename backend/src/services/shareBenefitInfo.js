import makeApi from './index';

export const defaultData = {
  size: 20,
  current: 1,
  query: {}
};

export const api = {
  shareBenefitLimitInfo: '/benefit/shareBenefitRule/info',
  shareBenefitSelfList: '/benefit/shareBenefitSheet/benefit/list',
  shareBenefitOrderList: '/benefit/shareBenefitSheetOrder/list',
};

const services = makeApi(api);

const {
  shareBenefitLimitInfo: query,
  shareBenefitSelfList: infoQuery,
  shareBenefitOrderList: orderList,
} = services;

export {
  query,
  infoQuery,
  orderList,
};

// export function query(data) {
//   return request({
//     url: shareBenefitLimitInfo,
//     method: 'post',
//     data,
//   });
// }

// export function infoQuery(data) {
//   return request({
//     url: shareBenefitSelfList,
//     method: 'post',
//     data: { ...defaultData, ...data },
//   });
// }

// export function orderList(data) {
//   return request({
//     url: shareBenefitOrderList,
//     method: 'post',
//     data: data || defaultData,
//   });
// }
