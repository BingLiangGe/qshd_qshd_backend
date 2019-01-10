
/**
 * Created by lcchen on 2018/07/10.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import feeStandard, { defaultData } from '../services/feeStandard';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, add, edit, remove } = feeStandard;

export default modelExtend(pageModel, {
	namespace: 'feeStandard',

	state: {
        list: [],
        selectedRowKeys: [],
		pagination: {
			current: 1,
			size: 20,
			total: 0
        },
        detail: null,
		tableDisplay: [],
	},

	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {});
		},
	},

	effects: {

		*query({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData.query, query: {} }; }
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
		*detail({ id }, { call, put }) {
			const res = yield call(detail, id);
			if (isSuccess(res)) {
				const resultData = res.data;
				yield put({
					type: 'set',
					payload: {
						detail: resultData,
					}
				});
			}
		},

		*add({ payload }, { call, put }) {
			yield put({ type: 'set', confirmLoading: true });
			const res = yield call(add, payload);
			yield put({ type: 'set', confirmLoading: false });
			if (isSuccess(res)) {
				message.success('添加成功');
				yield put({ type: 'query', payload: {} });
				yield put({ type: 'set', detail: null });
			}
		},

		*edit({ payload }, { call, put }) {
			yield put({ type: 'set', confirmLoading: true });
			const res = yield call(edit, payload);
			yield put({ type: 'set', confirmLoading: false });
			if (isSuccess(res)) {
				message.success('修改成功');
				yield put({ type: 'query', payload: {} });
				yield put({ type: 'set', detail: null });
			}
		},

		*remove({ payload, success }, { call, put }) {
			const res = yield call(remove, payload);
			if (isSuccess(res)) {
				message.success('删除成功');
				yield put({ type: 'query', payload: {} });
				yield put({ type: 'set', selectedRowKeys: [] });
				success();
			}
		},

	},

	reducers: {
		set(state, { payload, ...others }) {
			return { ...state, ...payload, ...others };
		},
	},
});
