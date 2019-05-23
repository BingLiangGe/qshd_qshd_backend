import modelExtend from 'dva-model-extend';
import { message } from 'antd';
import batteryList, { defaultData } from '../services/batteryList';
import monthlyFreezing from '../services/monthlyFreezing';
import { pageModel } from './common';
import { isSuccess } from '../configs/error';
const { query, detail, getLocationByGps, getLocationByLbs, getTrajectoryLocation, update } = batteryList;
const { getCity } = monthlyFreezing;

export default modelExtend(pageModel, {
    namespace: 'batteryList',

    state: {
        creating: false,
        tempDetail: {},
        tableDisplay: [],
        detailData: {},
        mapDataGps: {},
        mapDataLbs: {},
        mapDataTrajectory: [],
        cityList: [], // 柜子城市列表
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => { });
        },
    },

    effects: {
        *clearMapMsg({ payload }, { call, put }) {
            yield put({//清除数据
                type: 'set', payload: {
                    tempDetail: {},
                    mapDataGps: {},
                    mapDataLbs: {},
                    mapDataTrajectory: [],
                    detailData: {}
                }
            });
        },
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
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total,
                        },
                        tableDisplay: display
                    },
                });
            }
            yield put({
                type: "getCity",
                payload: {}

            })
        },
        *update({ payload }, { call }) {
            const res = yield call(update, payload);
            if (isSuccess(res)) {
                message.success('更新成功');
                return;
            }
        },
        *detail({ payload }, { call, put }) {
            yield put({ type: 'set', payload: { tempDetail: {} } });
            const res = yield call(detail, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                const { mac, barCode } = resultData;
                yield put({
                    type: 'set',
                    payload: {
                        detailData: resultData,
                        tempDetail: { mac, barCode }
                    }
                });
            }
        },
        *getMapMsg({ payload }, { call, put, select }) {
            const sno = yield select(_ => _.batteryList.detailData.sno)
            let params = payload
            let payloads = null
            let queryName = null
            let typeName = ""
            switch (params) {
                case "mapDataGps":
                    payloads = sno
                    queryName = getLocationByGps
                    typeName = "mapDataGps"
                    break
                case "mapDataLbs":
                    payloads = sno
                    queryName = getLocationByLbs
                    typeName = "mapDataLbs"
                    break;
                case "mapDataTrajectory":
                    payloads = { sno, showTime: String(parseInt(Date.now() / 1000) - (3600 * 1)) } //多少小时之前
                    queryName = getTrajectoryLocation
                    typeName = "mapDataTrajectory"
                    break;
            }

            let isHave = yield select(_ => {
                if ((typeName === "mapDataTrajectory" && _.batteryList[typeName].length > 0) || (typeName !== "mapDataTrajectory" && JSON.stringify(_.batteryList[typeName]) !== "{}")) {
                    return true
                }
                return false
            })
            if (!isHave) {
                const res = yield call(queryName, payloads);
                if (isSuccess(res)) {
                    const resultData = res.data;
                    if (JSON.stringify(resultData) !== "{}" && JSON.stringify(resultData) !== "[]") {
                        yield put({
                            type: 'set',
                            payload: {
                                [typeName]: resultData,
                            }
                        });
                    } else {
                        message.warning("暂无数据, 请切换到其它模式查看!")
                    }

                }
            }

        },
        *getCity({ payload }, { call, put, select }) {
            const cityList = yield select(({ batteryList }) => batteryList.cityList)
            if (cityList.length) return
            const res = yield call(getCity, payload);
            if (isSuccess(res)) {
                const resultData = res.data;
                const citys = [{ name: "请选择城市", value: "" }]
                res.data && res.data.forEach(item => {
                    citys.push({ name: item, value: item })
                })
                yield put({
                    type: "set",
                    payload: {
                        cityList: citys
                    }
                })
            }
        }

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
