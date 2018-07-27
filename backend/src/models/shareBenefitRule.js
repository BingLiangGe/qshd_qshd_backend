import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import shareBenefitRule, { defaultData } from '../services/shareBenefitRule';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, create, detail, remove } = shareBenefitRule;

export default modelExtend(pageModel, {
	namespace: 'shareBenefitRule',

	state: {
        list: [],
        selectedRowKeys: [],
		detailData: null
	},

	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {});
		},
	},

	effects: {

		*query({ payload }, { call, put }) {
			if (JSON.stringify(payload) === '{}') { payload = { ...defaultData.query }; }
			const data = yield call(query, payload);
			if (isSuccess(data)) {
				const { data: resultData } = data;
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
		*add({ payload }, { put, call }) {
            yield put({ type: 'set', confirmLoading: true });
            const res = yield call(create, payload);
            yield put({ type: 'set', confirmLoading: false });
			if (isSuccess(res)) {
                message.success(payload.id ? '更新成功' : '添加成功');
                yield put({ type: 'set', detailData: null });
                yield put({ type: 'query', payload: {} });
			}
		},
		*detail({ payload }, { call, put }) {
			const res = yield call(detail, payload);
			if (isSuccess(res)) {
				const resultData = res.data;
				yield put({
					type: 'set', detailData: resultData,
				});
			}
        },
        *remove({ payload, success }, { put, call }) {
            yield put({ type: 'set', removeLoading: true });
            const res = yield call(remove, payload);
            yield put({ type: 'set', removeLoading: false });
			if (isSuccess(res)) {
                message[res.data.includes('成功') ? 'success' : 'error'](res.data);
                yield put({ type: 'set', selectedRowKeys: [] });
                yield put({ type: 'query', payload: {} });
                success && success();
			}
		},
	},

	reducers: {
		set(state, { payload, ...others }) {
			return { ...state, ...payload, ...others };
		},
	},
});
