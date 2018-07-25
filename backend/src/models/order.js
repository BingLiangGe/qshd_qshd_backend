import { query, detail, defaultData } from '../services/order';
import createModel from './base';
import { isSuccess } from '../configs/error';

export default createModel({
	namespace: 'order',
	state: {},
	subscriptions: {},
	effects: {
		*query({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') {
				payload = { ...defaultData };
			}
			const res = yield call(query, payload);
			if (isSuccess(res)) {
				const { data: resultData, display } = res;
				yield put({
					type: 'querySuccess',
					payload: {
						list: resultData.records,
						pagination: {
							current: Number(resultData.current) || 1,
							pageSize: Number(resultData.size) || 10,
							total: resultData.total,
						},
						tableDisplay: display
					},
				});
			}
		},
		*detail({ payload }, { call, put }) {
			const data = yield call(detail, payload);
			const resultData = data.data;
			if (data.code === '200') {
				yield put({
					type: 'set',
					data: resultData
				});
			} else {
				throw data;
			}
		}
	},
	reducers: {}
}, query);
