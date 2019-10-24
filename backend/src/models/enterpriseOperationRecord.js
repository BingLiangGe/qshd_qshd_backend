/**
 * Created by C:\Users\admin on 2019/01/08.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import enterpriseOperationRecord, { defaultData } from '../services/enterpriseOperationRecord'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, queryFinance } = enterpriseOperationRecord

export default modelExtend(pageModel, {
    namespace: 'enterpriseOperationRecord',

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
        payTypeIds: [4, 6, 8, 10, 13]//[4, 6, 8, 10, 13]=余额流水记录 , [7, 9, 11, 12]=保证金流水记录
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
            })
        }
    },

    effects: {

        * query({ payload, payTypeIds }, { call, put, select }) {
            if (!payload) {
                payload = { ...defaultData }
            }
            payload.current = payload.current || 1
            payload.size = payload.size || 20
            let newPayTypeIds = yield select(_ => _.enterpriseOperationRecord.payTypeIds)
            const isFinance = yield select(_ => {
                return _.routing.locationBeforeTransitions.pathname === "/enterpriseOperationRecordFinance"
            })
            if (payTypeIds) {
                newPayTypeIds = payTypeIds
            } else if (payload.query && payload.query.payTypeIds !== undefined) {
                newPayTypeIds = payload.query.payTypeIds
            }
            if (payTypeIds) {
                yield put({ type: "set", payload: { payTypeIds: payTypeIds } })
            }
            payload.query.payTypeIds = newPayTypeIds
            const data = yield call(isFinance ? queryFinance : query, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: records,
                        pagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        tableDisplay: display
                    }
                })
            }
        }


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        }
    }
})
