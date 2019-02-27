
/**
 * 用户运营数据
 */

import makeApi from './index';

export const api = {
	getRentUser: '/stat/statUserDayTimepack/getRentUser',
};

export const defaultData = {
	query: {
		size: 20,
		current: 1,
		asc: false,
		orderByField: 'utime'
	}
};

const services = makeApi(api);
const {
	getRentUser
} = services;
export {
    getRentUser,
}

export default services;
