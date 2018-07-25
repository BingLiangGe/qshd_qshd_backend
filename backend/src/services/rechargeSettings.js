import makeApi from './index';

export const defaultData = {
	query: {
		size: 10,
		current: 1,
	}
};

const api = {
	query: '/setting/chargeSetting/list',
	add: '/setting/chargeSetting/add',
	dele: '/setting/chargeSetting/delete'
};

const services = makeApi(api);

const {
	query,
	add,
	dele,
} = services;

export {
	query,
	add,
	dele,
};
export default services;
