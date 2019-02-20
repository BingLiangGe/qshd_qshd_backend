import modelExtend from 'dva-model-extend';
import { defaultData, query, detail, auditt, reauditt, billOrderListt, getSelectedIds, calculate, surePay } from '../services/billList';
import { pageModel } from './common';
import { message } from 'antd';

export default modelExtend(pageModel, {
	namespace: 'billList',

	state: {
		list: [],
		detailList: [],
		detailData: {},
		queryData: {

		},
		pagination: {
			current: 1,
			size: 20,
			total: 0
		},
		detailPagination: {
			current: 1,
			size: 20,
			total: 0
		},
		selectedOrderIds: [],
		unSelectedOrderIds: [],
		payLoading: false,
		payStatus: 0,
		payErrorText: '',
		orderNumber: 0
	},

	subscriptions: {
		setup({ dispatch, history }) { }
	},

	effects: {

		*query({ payload = {} }, { call, put }) {
			if (JSON.stringify(payload) === '{}') {
				payload = { pagesize: 20, currentPage: 1, begin: 1 };
			}
			const data = yield call(query, payload);
			if (data.code === '200') {
				const resultData = data.data;
				const startIndex = (resultData.current - 1) * resultData.size;
				resultData.records.forEach((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'querySuccess',
					payload: {
						list: resultData.records,
						pagination: {
							current: Number(payload.current) || 1,
							pageSize: Number(payload.size) || 10,
							total: resultData.total,
						},
					},
				});
			} else {
				throw data;
			}
		},
		*detail({ payload }, { call, put, select }) {
			const { detailData } = yield select(s => s.billList);
			if (detailData.id === parseInt(payload)) return;
			yield put({
				type: 'querySuccess',
				payload: {
					detailData: {},
					detailList: [],
					detailPagination: {
						current: 1,
						size: 20,
						total: 0
					}
				}
			});
			const data = yield call(detail, payload);
			if (data.code == '200') {
				yield put({
					type: 'querySuccess',
					payload: {
						detailData: data.data,
						orderNumber: data.data.orderCount,
					},
				});
			} else {
				throw data;
			}
		},
		*audit({ payload }, { call, put, select }) {
			const state = yield select(({ billList }) => billList);
			payload = {
				sheetId: state.detailData.id,
				sheetOrderIds: state.selectedOrderIds
			};
			const data = yield call(auditt, payload);
			if (data.code === '200') {
				message.success('操作成功');
				yield put({
					type: 'querySuccess',
					payload: {
						detailData: data.data,
						orderNumber: data.data.orderCount,
					},
				});
			} else {
				throw data;
			}
		},
		*reaudit({ payload }, { call, put, select }) {
			const state = yield select(({ billList }) => billList);
			payload = {
				sheetId: state.detailData.id,
				sheetOrderIds: state.selectedOrderIds
			};
			const data = yield call(reauditt, payload);
			if (data.code === '200') {
				message.success('操作成功');
				yield put({ type: 'getSelectedIds', payload: state.detailData.sheetNo });
				yield put({
					type: 'querySuccess',
					payload: {
						detailData: data.data,
						orderNumber: data.data.orderCount,
					},
				});
			} else {
				throw data;
			}
		},
		*billOrderListQueryDataChange({ payload }, { call, put, select }) {
			const state = yield select(({ billList }) => billList);
			const queryData = { ...state.detailPagination, ...payload };
			const data = yield call(billOrderListt, queryData);
			if (data.code === '200') {
				const resultData = data.data;
				const startIndex = (resultData.current - 1) * resultData.size;
				resultData.records.forEach(
					(item, index) => {
						item.index = startIndex + index + 1;
					}
				);
				yield put({
					type: 'querySuccess',
					payload: {
						detailList: data.data.records,
						detailPagination: {
							current: data.data.current,
							size: data.data.size,
							total: data.data.total
						},
						queryData: payload.query
					},
				});
			} else {
				throw data;
			}
		},
		*billOrderListPageChange({ payload }, { call, put, select }) {
			const state = yield select(({ billList }) => billList);
			const queryData = { ...state.detailPagination, ...payload, query: state.queryData };
			const data = yield call(billOrderListt, queryData);
			if (data.code === '200') {
				const resultData = data.data;
				const startIndex = (resultData.current - 1) * resultData.size;
				resultData.records.forEach(
					(item, index) => {
						item.index = startIndex + index + 1;
					}
				);
				yield put({
					type: 'querySuccess',
					payload: {
						detailList: data.data.records,
						detailPagination: {
							current: data.data.current,
							size: data.data.size,
							total: data.data.total
						}
					},
				});
			} else {
				throw data;
			}
		},
		*getSelectedIds({ payload }, { call, put, select }) {
			const data = yield call(getSelectedIds, payload);
			if (data.code === '200') {
				yield put({
					type: 'querySuccess',
					payload: {
						selectedOrderIds: data.data.passList || [],
						unSelectedOrderIds: data.data.noPassList || []
					}
				});
			} else {
				throw data;
			}
		},
		*select({ payload }, { call, put, select }) {
			const state = yield select(({ billList }) => billList);
			const set = new Set(state.unSelectedOrderIds);
			state.selectedOrderIds.forEach((id) => { set.add(id); }, this);
			payload.selectedRowKeys.forEach((id) => { set.delete(id); }, this);
			const unSelectedOrderIds = [];
			set.forEach((id) => { unSelectedOrderIds.push(id); });
			yield put({
				type: 'updateMoney',
				payload: {
					excludeOrderList: unSelectedOrderIds,
					sheetNo: state.detailData.sheetNo
				}
			});
			yield put({
				type: 'querySuccess',
				payload: {
					selectedOrderIds: payload.selectedRowKeys,
					unSelectedOrderIds
				}
			});
		},
		*updateMoney({ payload }, { call, put, select }) {
			const data = yield call(calculate, payload);
			const state = yield select(({ billList }) => billList);
			const detailData = state.detailData;
			detailData.shareMoney = data.data ? data.data.totalMoney : 0;
			detailData.orderCount = data.data ? data.data.count : 0;
			if (data.code === '200') {
				yield put({
					type: 'querySuccess',
					payload: {
						detailData,
					}
				});
			} else {
				throw data;
			}
		},
		*surePay({ payload }, { call, put, select }) {
			const state = yield select(({ billList }) => billList);
			yield put({
				type: 'querySuccess',
				payload: {
					payLoading: true,
					payStatus: 0
				}
			});
			const data = yield call(surePay, state.detailData.id);
			if (data.code === '200') {
				message.success('分润成功');
				yield put({
					type: 'querySuccess',
					payload: {
						payLoading: true,
						payStatus: 1
					}
				});
				const res = yield call(detail, state.detailData.id);
				if (res.code === '200') {
					yield put({
						type: 'querySuccess',
						payload: {
							detailData: res.data,
						},
					});
				} else {
					throw data;
				}
			} else {
				yield put({
					type: 'querySuccess',
					payload: {
						payLoading: true,
						payStatus: 2,
						payErrorText: data.message
					}
				});
			}
		}
	},
	reducers: {
		querySuccess(state, { payload }) {
			return { ...state, ...payload };
		}
	},
});
