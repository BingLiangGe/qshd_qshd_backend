import makeApi from './index';

export const defaultData = {
	query: {
		size: 10,
		current: 1,
	}
};

const api = {
	query: '/wallet/rechargeMoneyRule/detail',
	update: '/wallet/rechargeMoneyRule/edit',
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
