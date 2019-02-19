
/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import depositRdefund, { defaultData } from '../services/depositRdefund';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail } = depositRdefund;

export default modelExtend(pageModel, {
	namespace: 'depositRdefund',

	state: {
		list: [],
		selectedRowKeys: [],
		pagination: {
			current: 1,
			size: 20,
			total: 0
		},
		detailData: {},
		tableDisplay: [],
	},

	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => { });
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
							pageSize: Number(resultData.size) || 20,
							total: resultData.total,
						},
						tableDisplay: display
					},
				});
			}
		},
		*detail({ payload }, { select, call, put }) {
			const data = yield call(detail, payload);
			if (isSuccess(data)) {
				yield put({
					type: 'set',
					payload: {
						detailData: data.data,
						detailDisplay: data.display
					},
				});
			}
		},


	},

	reducers: {
		set(state, { payload }) {
			return { ...state, ...payload };
		},
	},
});
