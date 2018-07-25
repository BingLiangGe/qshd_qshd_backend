import makeApi from './index';

export const defaultData = {
	query: {
		size: 10,
		current: 1,
	}
};

export const api = {
	query: '/user/page',
	detail: '/user/detail',
	movein: '/user/moveIn',
	moveout: '/user/moveOut'
};

const services = makeApi(api);

const {
	query,
	detail,
	movein,
	moveout,
} = services;

export {
	query,
	detail,
	movein,
	moveout,
};
export default services;
