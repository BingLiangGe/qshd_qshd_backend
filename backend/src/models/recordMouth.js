
/**
 * Created by C:\Users\admin on 2018/12/26.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import recordMouth, { defaultData } from '../services/recordMouth';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail } = recordMouth;
import { routerRedux } from 'dva/router';
import pathToRegexp from 'path-to-regexp';

export default modelExtend(pageModel, {
	namespace: 'recordMouth',

	state: {
		list: [],
		selectedRowKeys: [],
		pagination: {
			current: 1,
			size: 20,
			total: 0
		},
		detail: {},
		tableDisplay: [],
		month: ""
	},

	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {
				if (pathToRegexp('/recordList/:mouth').exec(location.pathname)) {
					dispatch({
						type: "set",
						payload: {
							month: location.pathname.split("/")[2],
							carMsgList: JSON.parse(location.query.carMsgList)
						}
					})
				}
				if (pathToRegexp('/recordList/:mouth/:id').exec(location.pathname)) {
					dispatch({
						type: "set",
						payload: {
							month: location.pathname.split("/")[2],
							affiliatedEnterprises: decodeURI(location.pathname.split("/")[3]),
							enterpriseId: location.query.enterpriseId
						}
					})
				}
			});
		},
	},

	effects: {
		*callBack({ payload }, { call, put }) {
			if (isSuccess(payload)) {
				const { data: resultData, display } = payload;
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
		*query({ payload }, { call, put, select }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			payload.query.mt = yield select(_ => {
				let date = new Date(parseInt(_.recordMouth.month))
				const Y = date.getFullYear() + '-';
				const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1);
				return Y + M;
			})
			const data = yield call(query, payload);
			yield put({
				type: "callBack",
				payload: data
			})

		},
		*detail({ payload }, { call, put, select }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			payload.query.enterpriseId = yield select(_ => _.recordMouth.enterpriseId)
			payload.query.month = yield select(_ => _.recordMouth.month)
			const data = yield call(detail, payload);
			yield put({
				type: "callBack",
				payload: data
			})
		},


	},

	reducers: {
		set(state, { payload }) {
			return { ...state, ...payload };
		},
	},
});
