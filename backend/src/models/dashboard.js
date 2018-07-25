/**
 * 首页看板
 */
import { getUserPanel, getPanel, update } from '../services/dashboard';
import { isSuccess } from '../configs/error';

export default {
	namespace: 'dashboard',
	state: {
		panels: {}, // 可以选择的选项
		userPanels: [],
		visible: false
	},
	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {
				if (location.pathname === '/dashboard') { // 每次刷新一下，获取最新
					dispatch({ type: 'query' });
					dispatch({ type: 'queryPanel' });
				}
			});
		}
	},
	effects: {
		*query({ payload }, { call, put }) {
			const res = yield call(getUserPanel, payload);
			if (isSuccess(res)) {
				const items = res.data ? res.data.items : [];
				yield put({
					type: 'set',
					payload: {
						userPanels: items
					}
				});
			} else {
				throw res;
			}
		},
		*queryPanel({ payload }, { call, put }) {
			const res = yield call(getPanel, payload);
			if (isSuccess(res)) {
				const panels = res.data;
				yield put({
					type: 'set',
					payload: {
						panels
					}
				});
			} else {
				throw res;
			}
		},
		*update({ payload }, { call, put }) {
			yield put({ type: 'set', payload: { visible: false } });
			const res = yield call(update, payload);
			if (isSuccess(res)) {
				yield put({ type: 'query' });
			} else {
				throw res;
			}
		}
	},
	reducers: {
		set(state, { payload }) {
			return { ...state, ...payload };
		}
	},
};
