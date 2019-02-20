/**
 * 充值卡详情
 */
import createModel from '../base';
import { isSuccess } from '../../configs/error';
import { getPayType } from '../../utils/util';
import { queryDetail, queryOrderList, queryChargeList, queryOperateList } from '../../services/card';

const defaultCardDetailState = {
    radioValue: 'order',
    detailData: {}, // 充值卡详情
    orderList: [],
    orderListRowSelection: [],
    orderListColumns: [
        {
            title: '订单号',
            dataIndex: 'orderNo',
            key: 'orderNo'
        },
        {
            title: '用户昵称',
            dataIndex: 'userName',
            key: 'userName'
        },
        {
            title: '投放点',
            dataIndex: 'deviceLaunchArea',
            key: 'deviceLaunchArea'
        },
        {
            title: '设备MAC',
            dataIndex: 'deviceMac',
            key: 'deviceMac',
        },
        {
            title: '支付费用',
            dataIndex: 'pay',
            key: 'pay',
        },
        {
            title: '支付时间',
            dataIndex: 'payTime',
            key: 'payTime',
        },
        {
            title: '支付方式',
            dataIndex: 'payType',
			key: 'payType',
			render: text => getPayType(text)
        },
        {
            title: '收费名称',
            dataIndex: 'serviceMode',
            key: 'serviceMode',
        },
        {
            title: '订单状态',
            dataIndex: 'orderStatus',
            key: 'orderStatus',
        }
    ],
    orderListPagination: { // 分页参数
        current: 1,
        size: 20,
        total: 0
    },
    chargeList: [],
    chargeListRowSelection: [],
    chargeListColumns: [
        {
            title: '序号',
            dataIndex: 'index',
            fixed: 'left',
            width: 70,
        },
        {
            title: '充值方式',
            dataIndex: 'payTypeDesc',
            key: 'payTypeDesc'
        },
        {
            title: '充值金额',
            dataIndex: 'money',
            key: 'money'
        },
        {
            title: '充值时间',
            dataIndex: 'ctime',
            key: 'ctime'
        },
        {
            title: '充值状态',
            dataIndex: 'statusDesc',
            key: 'statusDesc',
        }
    ],
    chargeListPagination: { // 分页参数
        current: 1,
        size: 20,
        total: 0
    },
    operateList: [],
    operateListRowSelection: [],
    operateListColumns: [
        {
            title: '序号',
            dataIndex: 'index',
            fixed: 'left',
            width: 70,
        },
        {
            title: '用户名',
            dataIndex: 'sysUserName',
            key: 'sysUserName'
        },
        {
            title: '操作内容',
            dataIndex: 'operateTypeDesc',
            key: 'operateTypeDesc'
        },
        {
            title: '访问IP地址',
            dataIndex: 'ip',
            key: 'ip'
        },
        {
            title: '操作时间',
            dataIndex: 'ctime',
            key: 'ctime',
        }
    ],
    operateListPagination: { // 分页参数
        current: 1,
        size: 20,
        total: 0
    }
};

export default createModel({
    namespace: 'cardDetail',

    state: { ...defaultCardDetailState },

    effects: {
        *querybase({ payload = {} }, { select, call, put }) {
            const data = yield call(queryDetail, payload);
            if (isSuccess(data)) {
                yield put({
                    type: 'querySuccess',
                    payload: {
                        detailData: data.data
                    },
                });
                yield put({
                    type: 'queryOrderList',
                    payload: {
                        current: 1,
                        size: 20
                    }
                });
                yield put({
                    type: 'queryChargeList',
                    payload: {
                        current: 1,
                        size: 20

                    }
                });
                yield put({
                    type: 'queryOperateList',
                    payload: {
                        current: 1,
                        size: 20

                    }
                });
            }
        },
        *queryOrderList({ payload = {} }, { select, call, put }) {
            const state = yield select(({ cardDetail }) => cardDetail);
			const query = { ...payload.query, payCardNum: state.detailData.cardNum };
            const res = yield call(queryOrderList, { ...payload, query: {
				...query,
				currentPage: payload.current || state.orderListPagination.current,
				pagesize: payload.size || state.orderListPagination.size
			} });
            if (isSuccess(res)) {
                const resultData = res.data;
                const startIndex = (resultData.current - 1) * resultData.size;
                resultData.records.forEach((item, index) => {
                    item.index = startIndex + index + 1;
                    item.deviceLaunchArea = item.orderBaseListDto.deviceLaunchArea;
                    item.deviceMac = item.orderBaseListDto.deviceMac;
                    item.orderNo = item.orderBaseListDto.orderNo;
                    item.pay = item.orderBaseListDto.pay;
                    item.payTime = item.orderBaseListDto.payTime;
                    item.payType = item.orderBaseListDto.payType;
                    item.serviceMode = item.orderBaseListDto.serviceMode;
                    item.status = item.orderBaseListDto.status;
                    item.userName = item.orderBaseListDto.deviceLaunchArea;
                });
                yield put({
                    type: 'querySuccess',
                    payload: {
                        orderList: res.data.records,
                        orderListPagination: {
                            current: Number(payload.current) || 1,
                            size: Number(payload.size) || 10,
                            total: res.data.total
                        }
                    },
                });
            }
        },
        *queryChargeList({ payload = {} }, { select, call, put }) {
            const state = yield select(({ cardDetail }) => cardDetail);
            const query = { ...payload.query, cardNum: state.detailData.cardNum };
            const res = yield call(queryChargeList, { ...state.chargeListPagination, ...payload, query });
            if (isSuccess(res)) {
                const resultData = res.data;
                const startIndex = (resultData.current - 1) * resultData.size;
                resultData.records.forEach((item, index) => {
                    item.index = startIndex + index + 1;
                });
                yield put({
                    type: 'querySuccess',
                    payload: {
                        chargeList: res.data.records,
                        chargeListPagination: {
                            current: Number(res.data.current) || 1,
                            size: Number(res.data.size) || 10,
                            total: res.data.total
                        }
                    },
                });
            }
        },
        *queryOperateList({ payload = {} }, { select, call, put }) {
            const state = yield select(({ cardDetail }) => cardDetail);
            const query = { ...payload.query, cardNum: state.detailData.cardNum };
            const res = yield call(queryOperateList, { ...state.operateListPagination, ...payload, query });
            if (isSuccess(res)) {
                const resultData = res.data;
                const startIndex = (resultData.current - 1) * resultData.size;
                resultData.records.forEach((item, index) => {
                    item.index = startIndex + index + 1;
                });
                yield put({
                    type: 'querySuccess',
                    payload: {
                        operateList: res.data.records,
                        operateListPagination: {
                            current: Number(res.data.current) || 1,
                            size: Number(res.data.size) || 10,
                            total: res.data.total
                        }
                    },
                });
            }
        }
    },

    reducers: {
        querySuccess(state, { payload }) {
            return { ...state, ...payload };
        },
        radioValueChange(state, { payload }) {
            return { ...state, ...payload };
        },
        reset() {
            return {
                ...defaultCardDetailState
            };
        }
    },
});
