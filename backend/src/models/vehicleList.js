import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import vehicleList, { defaultData } from '../services/vehicleList';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, create, queryMerchant } = vehicleList;
import pathToRegexp from 'path-to-regexp';

export default modelExtend(pageModel, {
	namespace: 'vehicleList',

	state: {
		creating: false,
		tempDetail: {},
		detailData: {},
		frameNumber: null,
	},

	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {
				const match = pathToRegexp('/vehicleList/:id').exec(location.pathname);
				if (match) {
					dispatch({ type: 'set', payload: { frameNumber: match[1] } });
				}
			});
		},
	},

	effects: {
		*callBack({ payload }, { call, put, select }) {
			const { data } = payload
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
					},
				});
			}
		},
		*query({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const data = yield call(query, payload);
			yield put({
				type: 'callBack',
				payload: {
					data,
				},
			});
		},
		*queryMerchant({ payload }, { call, put }) {
			const merchantMsg = yield call(queryMerchant, { query: {} });
			if (isSuccess(merchantMsg)) {
				yield put({
					type: 'setData',
					payload: {
						merchantMsg: merchantMsg.data
					}
				})
			}
		},
		*create({ payload, callBack }, { call, put }) {
			const res = yield call(create, payload);
			if (isSuccess(res)) {
				message.success('添加成功');
			}
			callBack(false)
			yield put({
				type: 'queryMerchant',
				payload: {},
			});
		},
		*detail({ payload }, { call, put, select }) {
			yield put({ type: 'set', payload: { tempDetail: {} } });
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const frameNumber = yield select(({ vehicleList }) => vehicleList.frameNumber)
			console.log(frameNumber)
			payload.query.frameNumber = frameNumber
			console.log(payload)
			const data = yield call(detail, payload);
			yield put({
				type: 'callBack',
				payload: {
					data,
				},
			});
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
