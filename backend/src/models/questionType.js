/**
 * Created by C:\Users\admin on 2020/05/08.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import api from '../services/questionType'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'
import { addNotice, deleteNotice } from "../services/miniAppAannouncement"

export default modelExtend(pageModel, {
    namespace: 'questionType',

    state: {
        list: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        detail: {},
        tableDisplay: []
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                if (location.pathname === '/questionType') {
                    api.refreshQuestion()
                }
            })
        }
    },

    effects: {
        * query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
			const data = yield call(api.query, payload)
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
		* updateQuestionType({ payload, resolve }, { select, call, put }) {
			const data = yield call(api.update, payload)
            if (isSuccess(data)) {
                const str = payload.id ? "编辑" : "添加"
                message.success(str + "成功")
                resolve()
            }
		},
        * updateIsTop({ payload, resolve }, { select, call, put }) {
            const data = yield call(api.updateIsTop, payload)
            if (isSuccess(data)) {
                message.success("操作成功")
                resolve()
            }
        },
        * remove({ payload, resolve }, { select, call, put }) {
            const data = yield call(api.delete, payload.id)
            if (isSuccess(data)) {
                message.success("删除成功")
                resolve()
            }
        }
    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        }
    }
})
