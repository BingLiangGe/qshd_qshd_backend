import { request } from '../configs';
import makeApi from './index';

export const defaultData = {
	query: {
		searchCount: true,
		openSort: true,
		isAsc: false,
		orderByField: 'utime',
		size: 10,
		current: 1,
	}
};

const api = {
	query: '/benefit/shareBenefitRule/list',
	create: '/benefit/shareBenefitRule/add',
	update: '/benefit/shareBenefitRule/update',
	remove: '/benefit/shareBenefitRule/delete',
	nameIsExist: '/benefit/shareBenefitRule/nameIsExist',
	detail: '/benefit/shareBenefitRule/detail',
	getBenefitRange: '/benefit/shareBenefitRule/range'
};

const services = makeApi(api);

services.query = function query(params) {
	return request({
		url: api.query,
		method: 'post',
		data: params || defaultData.query,
	});
};

const {
	query,
	create,
	update,
	remove,
	nameIsExist,
	detail,
	getBenefitRange,
} = services;

export {
	query,
	create,
	update,
	remove,
	nameIsExist,
	detail,
	getBenefitRange,
};
export default services;
