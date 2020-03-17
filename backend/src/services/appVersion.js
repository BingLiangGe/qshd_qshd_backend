import axios from 'axios';
import makeApi from './index';

const api = {
	create: '/version/appVersion/add',
	remove: '/version/appVersion/delete',
	detail: '/version/appVersion/detail',
	query: '/version/appVersion/list'
};

const services = makeApi(api);

services.create = async (data, args) => {
	const params = new FormData();
	Object.keys(data).forEach(key => {
		if (key === 'file') {
			params.append(key, data[key], data[key].name);
		} else {
			params.append(key, data[key]);
		}
	});
	const res = await axios.post(api.create, params, {
		headers: {
			Authorization: window.localStorage.getItem('access_token')
		},
        ...args
	});
	return res.data;
};

const {
	create,
	remove,
	detail,
	query
} = services;

export {
	create,
	remove,
	detail,
	query
};

export default services;
