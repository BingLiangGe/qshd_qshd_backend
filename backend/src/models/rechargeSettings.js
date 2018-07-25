/**
 * 充值设定
 */
import createModel, { delay } from './base';
import { isSuccess } from '../configs/error';
import { query, add } from '../services/rechargeSettings';

export default createModel({
	namespace: 'rechargeSettings',

	state: {
		tags: [],
		inputValue: ''
	},

	effects: {
		*query({ payload }, { call, put }) {
			const res = yield call(query, payload);
			if (isSuccess(res)) {
				yield put({
					type: 'querySuccess',
					payload: {
						tags: res.data
					}
				});
			} else {
				throw res;
			}
		},
		*add({ payload }, { call, put, select, race }) {
			const state = yield select(state => state.rechargeSettings);
			if (state.inputValue !== '') {
				const { res, timeout } = yield race({ // 超时控制
					res: call(add, { money: Number(state.inputValue) }),
					timeout: call(delay)
				});
				if (isSuccess(res)) {
					yield put({
						type: 'querySuccess',
						payload: {
							inputValue: ''
						}
					});
					yield put({
						type: 'query'
					});
				}
			}
		},
	},

	reducers: {
		querySuccess(state, { payload }) {
			window.state = { ...state, ...payload };
			return { ...state, ...payload };
		}
	},
});
