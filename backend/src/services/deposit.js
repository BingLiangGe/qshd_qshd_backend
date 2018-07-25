import makeApi from './index';

export const api = {
	queryDepositList: '/wallet/userWalletChargeOrder/depositList',
	queryDepositDetail: '/wallet/userWalletChargeOrder/depositDetail',
	refund: '/wallet/userWalletChargeOrder/refund'
};

const services = makeApi(api);

const {
	queryDepositList,
	queryDepositDetail,
	refund,
} = services;

export {
	queryDepositList,
	queryDepositDetail,
	refund,
};
export default services;
