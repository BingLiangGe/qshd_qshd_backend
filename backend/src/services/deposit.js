import makeApi from './index';

export const api = {
	queryDepositList: '/wallet/userWalletChargeOrder/depositList',
	queryDepositDetail: '/wallet/userWalletChargeOrder/depositDetail',
	refund: '/wallet/userWalletChargeOrder/refund',
  lossBattery:'/order/orderBase/lossBattery',
};

export const defaultData = {
    query: {
        size: 20,
        current: 1,
        begin: 1,
        query: {
            productId: ''
        }
    }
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
