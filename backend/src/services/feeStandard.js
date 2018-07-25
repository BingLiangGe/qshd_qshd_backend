
/**
 * Created by lcchen on 2018/07/10.
 */

import makeApi from './index';

export const api = {
	query: '/fee/feeStandard/list',
	detail: '/fee/feeStandard/detail',
	remove: '/fee/feeStandard/delete',
	edit: '/fee/feeStandard/edit',
	add: '/fee/feeStandard/add'
};

export const defaultData = {
	query: {
		size: 10,
		current: 1,
		asc: false,
		orderByField: 'utime'
	}
};

const services = makeApi(api);

export default services;
