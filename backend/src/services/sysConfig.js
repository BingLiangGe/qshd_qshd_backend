import makeApi from './index';

const api = {
	query: '/sys/sysConfig/getListByPage',
	create: '/sys/sysConfig/add',
	update: '/sys/sysConfig/update',
	remove: '/sys/sysConfig/delete'
};

const services = makeApi(api);

const {
	query,
	create,
	update,
	remove,
} = services;

export {
	query,
	create,
	update,
	remove,
};
export default services;

