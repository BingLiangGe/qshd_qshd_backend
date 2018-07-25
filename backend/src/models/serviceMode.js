import { message } from 'antd';
import _ from 'lodash';
import { query, create, remove, update, removePrice, defaultData } from '../services/serviceMode';
import createModel from './base';
import { config } from '../configs';
import { isSuccess } from '../configs/error';

const { prefix } = config;

export default createModel({
	namespace: 'serviceMode',
	state: {},
	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {
				if (location.pathname === '/serviceMode') { // 每次刷新一下，获取最新
					dispatch({
						type: 'query',
						payload: defaultData.query
					});
				}
			});
		},
	},
	effects: {
		*update({ payload, queryData }, { select, call, put }) {
			const old = yield select(state => state.serviceMode.list.find(t => t.id === payload.id));
			yield put({ type: 'updateOne', payload });
			let res = null;
			if (!_.isEqual(old.priceAndNumDtoList, payload.priceAndNumDtoList)) {
				// 找到被删除的价格，调用删除价格接口
				const oldKeys = old.priceAndNumDtoList.map(p => p.id);
				payload.priceAndNumDtoList.forEach(p => {
					const i = oldKeys.indexOf(p.id);
					if (i !== -1) oldKeys.splice(i, 1);
				});
				if (oldKeys.length) {
					res = yield call(removePrice, oldKeys);
				}
			}
			if (!res || isSuccess(res)) res = yield call(update, payload);
			if (isSuccess(res)) {
				yield put({ type: 'query', payload: queryData });
				message.success('更新成功');
				return;
			} else {
				yield put({ type: 'updateOne', payload: old });
				throw res;
			}
		}
	}
}, query, create, remove, update);
