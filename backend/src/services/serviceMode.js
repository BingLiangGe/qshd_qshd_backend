import { request } from '../configs';
import makeApi from './index';

export const defaultData = {
	query: {
		searchCount: true,
		openSort: true,
		isAsc: false,
		orderByField: 'utime',
		size: 20,
		current: 1
	}
};

export const api = {
	query: '/product/productServiceMode/list',
	create: '/product/productServiceMode/add',
	update: '/product/productServiceMode/update',
	remove: '/product/productServiceMode/delete',
	getProductData: '/product/productServiceMode/AddServiceModePageData',
	removePrice: '/product/productServiceMode/deletePrice'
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
	getProductData,
	removePrice,
} = services;

export {
	query,
	create,
	update,
	remove,
	getProductData,
	removePrice,
};
export default services;
