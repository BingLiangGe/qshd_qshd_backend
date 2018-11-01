import makeApi from './index';

export const api = {
	queryDepositList: '/wallet/userWalletChargeOrder/depositList',
	queryDepositDetail: '/wallet/userWalletChargeOrder/depositDetail',
	refund: '/wallet/userWalletChargeOrder/refund',
  lossBattery:'/order/orderBase/lossBattery',
};

const services = makeApi(api);

const {
	queryDepositList,
	queryDepositDetail,
	refund,
  lossBattery,
} = services;

export {
	queryDepositList,
	queryDepositDetail,
	refund,
  lossBattery,
};
export default services;
