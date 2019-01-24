import makeApi from './index';

export const defaultData = {
	query: {
		size: 20,
		current: 1,
	}
};

export const api = {
  queryAgent: '/user/getAgentList',
	query: '/user/page',
	detail: '/user/detail',
	movein: '/user/moveIn',
	moveout: '/user/moveOut',
	updateMobile: '/user/updateMobile',
};

const services = makeApi(api);

const {
	query,
	detail,
	movein,queryAgent,
	moveout,
	updateMobile,
} = services;

export {
	query,
	detail,
	movein,queryAgent,
	moveout,
	updateMobile,
};
export default services;
