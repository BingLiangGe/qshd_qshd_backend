
/**
 * Created by C:\Users\admin on 2019/04/03.
 */

import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import otaDeviceList, { defaultData } from '../services/otaDeviceList';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail } = otaDeviceList;
import pathToRegexp from 'path-to-regexp';

export default modelExtend(pageModel, {
	namespace: 'otaDeviceList',

	state: {
        list: [],
        selectedRowKeys: [],
        selectedRowKeysDetail: [],
		pagination: {
			current: 1,
			size: 20,
			total: 0
        },
		paginationDetail: {
			current: 1,
			size: 20,
			total: 0
        },
        detail: [],
        cabinet_mac: "",//mac地址
		tableDisplay: [],
		tableDisplayDetail: [],
	},

	subscriptions: {
		setup({ dispatch, history }) {
			history.listen(location => {
                if(pathToRegexp("/otaDeviceList/:id").exec(location.pathname)) {
                    dispatch({
                        type: "set",
                        payload: {
                            cabinet_mac: location.pathname.split("/")[2] || ""
                        }
                    })
                }
            });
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
					type: 'set',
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
        *detail({ payload }, { call, put, select }) {
            if (JSON.stringify(payload) === '{}') { payload = { ...defaultData.query, query: {} }; }
            const cabinet_mac = yield select(_=>_.otaDeviceList.cabinet_mac)
            payload.query.cabinet_mac = cabinet_mac
			const data = yield call(detail, payload);
			if (isSuccess(data)) {
				const { data: resultData, display } = data;
				const records = resultData.records || [];
				const startIndex = (Number(resultData.current) - 1) * Number(resultData.size);
				records.forEach((item, index) => {
					item.index = startIndex + index + 1;
				});
				yield put({
					type: 'set',
					payload: {
						detail: records,
						paginationDetail: {
							current: Number(resultData.current) || 1,
							pageSize: Number(resultData.size) || 20,
							total: resultData.total,
						},
						tableDisplayDetail: display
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
