import makeApi from './index';

export const defaultData = {
	query: {
		size: 20,
		current: 1,
		type: 1
	}
};

const api = {
	query: '/message/sysMessage/list',
	add: '/message/sysMessage/add',
	role: '/message/sysMessage/role'
};

const services = makeApi(api);

const {
	query,
	add,
	role,
} = services;

export {
	query,
	add,
	role,
};
export default services;
