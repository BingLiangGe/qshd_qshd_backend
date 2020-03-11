/**
 * Created by lcchen on 2018/07/10.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import feeStandard, { defaultData } from '../services/feeStandard'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, detail, add, edit, remove } = feeStandard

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
        currentItem: null,
        tableDisplay: []
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
            })
        }
    },

    effects: {

        * query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData.query, query: {} }
            }
            const data = yield call(query, payload)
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
        },
        * detail({ id }, { call, put }) {
            const res = yield call(detail, id)
            if (isSuccess(res)) {
                const resultData = res.data
                const { promotionList, giveList } = resultData
                if (promotionList && promotionList.length) {
                    const arr = promotionList.map(v => ({ ...v, price: v.fee }))
                    resultData.promotionList = arr
                }
                if (giveList && giveList.length) {
                    const arr = giveList.map(v => ({ ...v, price: v.fullNum, num: v.giveNum }))
                    resultData.giveList = arr
                }
                yield put({
                    type: 'set',
                    payload: {
                        currentItem: { id: resultData }
                    }
                })
            }
        },
        * add({ payload, resolve }, { call, put }) {
            const res = yield call(add, payload)
            if (isSuccess(res)) {
                resolve && resolve()
            }
        },
        * editItem({ payload, resolve }, { call, put }) {
            const res = yield call(edit, payload)
            if (isSuccess(res)) {
                resolve && resolve()
            }
        },
        * remove({ payload, success }, { call, put }) {
            const res = yield call(remove, payload)
            if (isSuccess(res)) {
                message.success('删除成功')
                yield put({ type: 'query', payload: {} })
                yield put({ type: 'set', selectedRowKeys: [] })
                success()
            }
        }

    },

    reducers: {
        set(state, { payload, ...others }) {
            return { ...state, ...payload, ...others }
        }
    }
})
