
/**
 * Created by C:\Users\admin on 2018/12/25.
 */

import modelExtend from 'dva-model-extend';
import recordList, { defaultData } from '../services/recordList';
import { routerRedux } from 'dva/router';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, getAllMsg } = recordList;

export default modelExtend(pageModel, {
	namespace: 'recordList',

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
			history.listen(location => {
				if (location.pathname === "/recordList") {
					dispatch({
						type: "getAllMsg",
						payload: {}
					})
				}
			});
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
		*getAllMsg({ payload }, { call, put }) {
			const res = yield call(getAllMsg, payload);
			if (isSuccess(res)) {
				const resultData = res.data;
				yield put({
					type: 'set',
					payload: {
						carMsgList: resultData,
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
