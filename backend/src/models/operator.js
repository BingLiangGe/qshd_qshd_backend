/**
 * 运营商
 */
import { query, create, remove, update, defaultData, querybase } from '../services/operator';
import createModel from './base';
import { message } from 'antd';
import { isSuccess } from '../configs/error';

export default createModel({
	namespace: 'operator',

	state: {

	},

	subscriptions: {
		setup({ dispatch, history }) {
			// history.listen(location => {
			// 	console.log(`location.pathname =${location.pathname}`);
			// 	if (location.pathname === '/operatorList') {
			// 		dispatch({
			// 			type: 'querybase',
			// 			payload: defaultData.query,
			// 		});
			// 	}
			// });
		},
	},

	effects: {
		*querybase({ payload = {} }, { call, put }) {
			if (
				JSON.stringify(payload) == '{}' ||
				JSON.stringify(payload.query) == '{}' ||
				!payload.current ||
				!payload.size
			) {
				payload = { ...payload, current: 1, size: 20, begin: 1 };
			}
			const data = yield call(querybase, payload);
			if (data.code == '200') {
				const resultData = data.data;
				const startIndex = (resultData.current - 1) * resultData.size;
				resultData.records.map((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'querySuccess',
					payload: {
						list: resultData.records,
						pagination: {
							current: Number(resultData.current) || 1,
							pageSize: Number(resultData.size) || 20,
							total: resultData.total,
						},
					},
				});
			} else {
				throw data;
			}
		},
		*delete({ payload }, { select, call, put }) {
			const res = yield call(remove, payload);
			if (isSuccess(res)) {
				message[res.data === '删除成功' ? 'success' : 'warn'](res.data);
				yield put({
					type: 'querybase',
				});
			}
		},
	},
	reducers: {
		querySuccess(state, { payload }) {
			return { ...state, ...payload };
		}
	},
}, query, create, remove, update);
