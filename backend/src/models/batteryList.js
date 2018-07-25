import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import batteryList, { defaultData } from '../services/batteryList';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, update } = batteryList;

export default modelExtend(pageModel, {
	namespace: 'batteryList',

	state: {
		creating: false,
		tempDetail: {},
		tableDisplay: [],
		detailData: {}
	},

	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {});
		},
	},

	effects: {

		*query({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const data = yield call(query, payload);
			if (isSuccess(data)) {
				const { data: resultData, display } = data;
				const records = resultData.records || [];
				const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
				records.forEach((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'querySuccess',
					payload: {
						list: records,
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
		*update({ payload }, { call }) {
			const res = yield call(update, payload);
			if (isSuccess(res)) {
				message.success('更新成功');
				return;
			}
		},
		*detail({ payload }, { call, put }) {
			yield put({ type: 'set', payload: { tempDetail: {} } });
			const res = yield call(detail, payload);
			if (isSuccess(res)) {
				const resultData = res.data;
				const { mac, barCode } = resultData;
				yield put({
					type: 'set',
					payload: {
						detailData: resultData,
						tempDetail: { mac, barCode }
					}
				});
			}
		},


	},

	reducers: {
		set(state, { payload }) {
			return { ...state, ...payload };
		},
		setData(state, { payload }) {
			return {
				...state,
				tempDetail: { ...state.tempDetail, ...payload }
			};
		},
	},
});
