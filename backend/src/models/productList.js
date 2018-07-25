/**
 * 产品列表
 */
import { query, create, remove, update } from '../services/product';
import createModel from './base';

export default createModel({
	namespace: 'productList',

	state: {
    list: [],
		permissionIds: []
	},

	subscriptions: {
		// setup({ dispatch, history }) {
		// 	history.listen(location => {
		// 		if (location.pathname === '/productList') { // 每次刷新一下，获取最新
		// 			dispatch({
		// 				type: 'query'
		// 			});
		// 		}
		// 	});
		// },
	},

	effects: {

	},
	reducers: {},
}, query, create, remove, update);
