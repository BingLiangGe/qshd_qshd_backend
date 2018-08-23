/**
 * 充值设定
 */
import { message } from 'antd';
import createModel from './base';
import { isSuccess } from '../configs/error';
import { query, update } from '../services/rechargeSettings';
import { projectId } from '../configs/config';

export default createModel({
	namespace: 'rechargeSettings',

	state: {
		rate: 0,
		details: [
			{
				discountMoney: 0,
				rechargeMoney: 0
			}
		]
	},

	effects: {
		*query(action, { call, put }) {
			const res = yield call(query, projectId);
			if (isSuccess(res)) {
				yield put({
					type: 'querySuccess',
					payload: {
						...res.data,
						data: res.data
					}
				});
			} else {
				throw res;
			}
		},
		*save(action, { call, put, select }) {
			const { details, rate } = yield select(state => state.rechargeSettings);
			if (!rate && rate !== 0) {
				message.error('请输入自定义的优惠金额');
				return;
			}
			const data = {
				details: details.filter(d => d.rechargeMoney && d.discountMoney),
				rate,
				projectId
			};
			const res = yield call(update, data);
			if (isSuccess(res)) {
				message.success('保存成功');
				yield put({
					type: 'querySuccess',
					payload: {
						data
					}
				});
			}
		}
	},

	reducers: {
		querySuccess(state, { payload }) {
			return { ...state, ...payload };
		},
		add(state, { payload = {} }) {
			return { ...state, details: state.details.concat({ ...payload }) };
		},
		remove(state, { payload }) {
			return { ...state, details: state.details.filter((v, i) => i !== payload) };
		},
		moneyChange(state, { payload: { index, key, value } }) {
			return { ...state, details: state.details.map((v, i) => i === index ? { ...v, [key]: value } : v) };
		},
		cancel(state) {
			return { ...state, ...state.data };
		}
	},
});
