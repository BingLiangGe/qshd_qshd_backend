
/**
 * Created by C:\Users\admin on 2019/01/08.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import enterpriseOperationRecord, { defaultData } from '../services/enterpriseOperationRecord';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail } = enterpriseOperationRecord;

export default modelExtend(pageModel, {
	namespace: 'enterpriseOperationRecord',

	state: {
        list: [],
        selectedRowKeys: [],
		pagination: {
			current: 1,
			size: 10,
			total: 0
        },
        detail: {},
		tableDisplay: [],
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
		*detail({ payload }, { call, put }) {
			const res = yield call(detail, payload);
			if (isSuccess(res)) {
				const resultData = res.data;
				yield put({
					type: 'set',
					payload: {
						detailData: resultData,
					}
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
