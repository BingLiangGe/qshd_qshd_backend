import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import batteryStation, { defaultData } from '../services/batteryStation';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, update, doorList, deleteDevice, setCabinet, monthList, devicePassworldNotes,cabinetRebootList,  dayList, settlement } = batteryStation;

export default modelExtend(pageModel, {
	namespace: 'batteryStation',

	state: {
		creating: false,
		tableDisplay: [],
		selectedRowKeys: [],
		detailData: {},
		doorList: [],
		refundVisible: false,
		doorListPagination: {}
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
							pageSize: Number(resultData.size) || 10,
							total: resultData.total,
						},
						tableDisplay: display
					},
				});
			}
		},
		*update({ payload }, { call, select, put }) {
			const res = yield call(update, payload);
			if (isSuccess(res)) {
				message.success('更新成功');
				const bsState = yield select(state => state.batteryStation);
				yield put({ type: 'detail', payload: bsState.detailData.sno });
				return;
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
		*delete({ payload }, { call, put }) {
			const res = yield call(deleteDevice, payload);
			const hasSuccess = res.data && res.data.includes('成功');
			if (isSuccess(res)) {
				message[hasSuccess ? 'success' : 'error'](res.data);
				if (hasSuccess) {
					yield put({
						type: 'query',
						payload: {},
					});
					yield put({
						type: 'updateState',
						payload: {
							selectedRowKeys: [],
						},
					});
				}
			}
		},
		*queryDoors({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const data = yield call(doorList, payload);
			console.log(defaultData)
			if (data) {
				const { data: resultData } = data;

				const records = resultData.records || [];
				console.log(records)
				const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
				records.forEach((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'set',
					payload: {
						doorList: records,
						doorListPagination: {
							current: Number(resultData.current) || 1,
							pageSize: Number(resultData.size) || 10,
							total: resultData.total,
						},
						refundVisible: false,
					},
				});
			}
		},
		*setCabinet({ payload }, { call, put }) {
			const res = yield call(setCabinet, payload);
			if (isSuccess(res)) {
				yield put({
					type: 'queryDoors',
					payload: {
						"pages": 1,
						"query": {
							"sno": payload.sno,
						},
						"size": 10,
						"total": 0,
					},
				});
				message.success('操作成功');
			}
		},
		*monthList({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const data = yield call(monthList, payload);
			console.log(defaultData)
			if (data) {
				const { data: resultData } = data;
				const records = resultData.records || [];
				console.log(records)
				const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
				records.forEach((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'set',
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
		*devicePassworldNotes({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const data = yield call(devicePassworldNotes, payload);
			console.log(defaultData)
			if (data) {
				const { data: resultData } = data;
				const records = resultData.records || [];
				console.log(records)
				const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
				records.forEach((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'set',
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
		*cabinetRebootList({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const data = yield call(cabinetRebootList, payload);
			console.log(defaultData)
			if (data) {
				const { data: resultData } = data;
				const records = resultData.records || [];
				console.log(records)
				const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
				records.forEach((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'set',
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
		*dayList({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const data = yield call(dayList, payload);
			console.log(defaultData)
			if (data) {
				const { data: resultData } = data;
				const records = resultData.records || [];
				console.log(records)
				const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
				records.forEach((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'set',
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
		*settlement({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
			const data = yield call(settlement, payload);
			// const data = yield call(monthList,settlement);
			console.log(defaultData)
			if (isSuccess(data)) {
				const { data: resultData, display } = data;
				const records = resultData || [];
				// const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
				// records.forEach((item, index) => {
				//   item.index = startIndex + index + 1;
				// });
				yield put({
					type: 'monthList',
					payload: {
						query: { sno: resultData.sno }
						// pagination: {
						//     current: Number(resultData.current) || 1,
						//     pageSize: Number(resultData.size) || 10,
						//     total: resultData.total,
						// }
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
