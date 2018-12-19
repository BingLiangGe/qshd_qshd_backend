import makeApi from './index';

export const api = {
	queryUser: '/cabinet/pinkey/getPinkeyOrder',
};

export const defaultData = {
	query: {
		size: 10,
		current: 1,
	}
};

const services = makeApi(api);

const {
	queryUser,
} = services;

export {
	queryUser,
};
export default services;

