
/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import makeApi from './index';

export const api = {
	query: '/wallet/userWalletUseRecord/refundList',
	detail: '/wallet/userWalletUseRecord/getById',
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
