
/**
 * Created by C:\Users\admin on 2019/03/27.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import protocol, { defaultData } from '../services/protocol';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, create, editor } = protocol;

export default modelExtend(pageModel, {
	namespace: 'protocol',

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
				const records = resultData || [];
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
        *create({ payload }, { put, call }) {
            const res = yield call(create, payload);
            if (isSuccess(res)) {
                if (res.data) {
                    message.success('添加成功!');
                    yield put({
                        type: 'edit',
                        payload: null,
                    });
                    yield put({
                        type: 'query',
                        payload: {}
                    });
                } else {
                    message.error('添加失败: ' + res.message);
                }
            }
        },
        *editor({ payload }, { put, call }) {
            const res = yield call(editor, payload);
            if (isSuccess(res)) {
                if (res.data) {
                    message.success('编辑成功!');
                    yield put({
                        type: 'edit',
                        payload: null,
                    });
                    yield put({
                        type: 'query',
                        payload: {}
                    });
                } else {
                    message.error('编辑失败: ' + res.message);
                }
            }
        },


	},

	reducers: {
		set(state, { payload }) {
			return { ...state, ...payload };
        },
        edit(state, { payload }) {
            return { ...state, currentItem: payload };
        },
	},
});
