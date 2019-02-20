import makeApi from './index';

const api = {
	query: '/product/productDataPoint/listPage',
	update: '/product/productDataPoint/update'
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
	query,
	update,
} = services;

export {
	query,
	update,
};
export default services;
