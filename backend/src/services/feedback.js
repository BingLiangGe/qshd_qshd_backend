import makeApi from './index';

export const api = {
	queryUser: '/message/feedbackUser/list',
	queryBusiness: '/message/feedbackBusiness/list',
	userDetail: '/message/feedbackUser/detail',
	businessDetail: '/message/feedbackBusiness/detail'
};

export const defaultData = {
	query: {
		size: 10,
		current: 1,
		origin: 1
	}
};

const services = makeApi(api);

const {
	queryUser,
	queryBusiness,
	userDetail,
	businessDetail,
} = services;

export {
	queryUser,
	queryBusiness,
	userDetail,
	businessDetail,
};
export default services;

