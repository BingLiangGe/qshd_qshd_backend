import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import DMSbatteryList, { defaultData } from '../services/DMSbatteryList';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, setOff, batchOff } = DMSbatteryList;

export default modelExtend(pageModel, {
    namespace: 'DMSbatteryList',

    state: {
        creating: false,
        tempDetail: {},
        tableDisplay: [],
        detailData: {},
        mapDataGps: {},
        mapDataLbs: {},
        mapDataTrajectory: [],
        modalVisible: false,
        selectedRowKeys: [],
        activateStatus: true,
        barCodes: []
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => { });
        },
    },

    effects: {
        *query({ payload }, { call, put, select }) {
            yield put({ type: 'set', payload: { barCodes: [] } });
            if (JSON.stringify(payload) === '{}') { payload = { ...defaultData }; }
            const activateStatus = yield select(_ => _.DMSbatteryList.activateStatus)
            payload.query.isCancellation = activateStatus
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
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total,
                        },
                        tableDisplay: display
                    },
                });
            }
        },
        *setOff({ payload }, { select, put, call }) {
            const state = yield select(({ DMSbatteryList }) => DMSbatteryList);
            const selectKey = state.selectedRowKeys
            let newArr = []
            selectKey.forEach(item => {
                newArr.push(state.list[item].barCode)
            })
            const res = yield call(setOff, {
                barCodes: newArr,
                isCancellation: false,
                reasons: payload || "",
            });
            if (isSuccess(res) && res.data) {
                yield put({
                    type: 'query',
                    payload: {
                    },
                });
                yield put({
                    type: 'set',
                    payload: {
                        modalVisible: false,
                        selectedRowKeys: []
                    },
                });
                message.success("注销成功")
            } else {
                message.success("注销失败")
            }
        },
        *refund({ payload = true }, { select, put, call }) {
            const state = yield select(({ DMSbatteryList }) => DMSbatteryList);
            if (state.selectedRowKeys.length > 0) {
                yield put({
                    type: 'set',
                    payload: {
                        modalVisible: payload
                    },
                });
            } else {
                message.error('请选择需要注销的电池');
            }
        },
        *batchOff({ payload }, { call, put, select }) {
            yield put({ type: 'set', payload: { barCodes: [] } });
            const res = yield call(batchOff, payload);
            const resultData = res.data || [];
            yield put({
                type: 'set',
                payload: {
                    barCodes: resultData
                }
            });
            if (!res.data) {
                message.error(res.message)
            }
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
