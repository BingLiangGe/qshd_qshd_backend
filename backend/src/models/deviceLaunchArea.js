/**
 * 投放点
 */
import { query, create, remove, update, getMaintainerList, defaultData } from '../services/deviceLaunchArea';
import createModel from './base';
import { isSuccess } from '../configs/error';
import { message } from "antd";


const model = createModel({
	namespace: 'deviceLaunchArea',
	state: {
		userList: [],
		fetchUserList: false
	},
	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {
				if (location.pathname === '/deviceLaunchArea') { // 每次刷新一下，获取最新
					dispatch({
						type: 'query'
					});
				}
			});
		},
	},
	effects: {
		*maintainerList(action, { call, put, select }) {
			const res = yield call(getMaintainerList);
			if (isSuccess(res)) {
				yield put({
					type: 'set',
					payload: {
						userList: res.data
					}
				});
			}
		},
		*detail({ id, self }, obj) {
			const { call, put } = obj;
			yield call(model.effects.query, { payload: { query: { selfOperating: self === 'z' } } }, obj);
			yield put({ type: 'setCurrentItem', id });
		},
		*create({ payload }, { call, put }) {
			const res = yield call(create, payload);
			if (isSuccess(res)) {
				message.success('添加成功');
				yield put({ type: "edit", })
				yield put({ type: 'query', payload: { ...defaultData.query} });
			}
		},
		*multiDelete({ ids }, { call, put, select }) {
			const res = yield call(remove, ids);
			if (isSuccess(res)) {
				message[res.data.includes('成功') ? 'success' : 'error'](res.data);
				yield put({
					type: 'query',
					payload: { ...defaultData.query},
				});
				yield put({
					type: 'updateState',
					payload: {
						selectedRowKeys: [],
					}
				});
			} else {
				message.error(res.message);
			}
		},
	},
	reducers: {
		updateOne(state, { payload }) {
			const list = state.list.map(t => t.id === payload.id ? { ...t, ...payload } : t);
			return { ...state, list };
		},
		assignSuccess(state, { keys, operatorName, operatorId }) {
			const list = state.list.map(t => {
				if (keys.includes(t.id)) {
					return { ...t, operatorName, operatorId };
				} else {
					return t;
				}
			});
			return { ...state, list };
		},
		setCurrentItem(state, { id }) {
			const item = state.list.find(d => d.id === id);
			if (!item) return state;
			return { ...state, currentItem: item };
		}
	}
}, query, create, remove, update);

export default model;
