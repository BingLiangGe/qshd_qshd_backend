import makeApi from './index';

export const defaultData = {
	query: {
		pagesize: 20,
		currentPage: 1,
	}
};

export const api = {
	query: '/order/orderBase/list',
	detail: '/order/orderBase/orderDetail',
	listByOperator: '/order/orderBase/listByOperator',
	apply: '/refund/apply',
	finish: '/order/orderBase/finish',
  lose:'/order/orderBase/lossBattery',
  recovery:'/order/orderBase/restoreOrder',
};

const services = makeApi(api);

const {
	apply,
	query,
	detail,
	finish,
	listByOperator,
	lose,
	recovery,
} = services;

export {
	apply,
	query,
	detail,
	finish,
	listByOperator,
  lose,
  recovery,
};
export default services;
