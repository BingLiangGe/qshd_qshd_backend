
/**
 * Created by C:\Users\admin on 2019/01/14.
 */

import makeApi from './index';

export const api = {
	query: '/company/companyWalletChargeOrder/recordPage',
	revoke: '/company/companyWallet/revoke',
};

export const defaultData = {
	query: {
		size: 20,
		current: 1,
		asc: false,
		orderByField: 'utime'
	}
};

const services = makeApi(api);

export default services;
