import makeApi from './index';

export const defaultData = {
	query: {
	}
};

const api = {
	query: '/wallet/userWalletChargeOrder/list'
};

const services = makeApi(api);

const {
	query,
} = services;

export {
	query,
};
export default services;

