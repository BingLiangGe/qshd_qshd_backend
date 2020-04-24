/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import workOrderList, { defaultData } from '../services/workOrderList'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const {
    query, add, update, getDetail, docremarkscore, getcabinetlist,
    getcity, getdoorList, notfinishcount, imgdelete, imgupload, getOrder,
    getCabintLikeName
}
    = workOrderList

function getTypeListFlag(id, typeList) {
    for (let i = 0; i < typeList.length; i++) {
        if (typeList[i].id === id) {
            return typeList[i].flag
        }
    }
}

export default modelExtend(pageModel, {
    namespace: 'workOrderList',

    state: {
        list: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        tableDisplay: [],
        orderMsg: undefined,
        orderCountsObj: undefined,
        cabinetList: undefined,
        doorList: undefined,
        currentItem: undefined,
        docDetailTableList: [],
        docDetailTableTableDisplay: [],
        docDetailTablePagination: {
            current: 1,
            size: 20,
            total: 0
        }
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                if (location.pathname === "/workOrderList") {
                    dispatch({
                        type: "sysUser/getUserRelationData",
                        payload: {}
                    })
                }
            })
        }
    },

    effects: {

        * query({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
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
        * getDocDetailTable({ payload }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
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
                    type: 'queryDocDetailTableSuccess',
                    payload: {
                        docDetailTableList: records,
                        docDetailTablePagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        docDetailTableTableDisplay: display
                    }
                })
            }
        },
        * getDetail({ payload, key }, { call, put, select }) {
            const data = yield call(getDetail, payload)
            const { userRelationData: { typeList } } = yield select(_ => _.sysUser)
            if (isSuccess(data)) {
                if (data && data.data) {
                    const itemData = data.data.doc
                    const formVisibleFlag = ((itemData.docType !== undefined && itemData.docType !== null) && getTypeListFlag(itemData.docType, typeList))
                    const detailValues = formVisibleFlag === 2 ? data.data.docOrderDetail : data.data.detail
                    data.data.detailValues = detailValues
                }
                yield put({
                    type: 'set',
                    payload: {
                        [key]: { id: data.data }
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
        * update({ payload, resolve }, { call, put }) {
            const res = yield call(update, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        * docremarkscore({ payload, resolve }, { call, put }) {
            const res = yield call(docremarkscore, payload)
            if (isSuccess(res)) {
                resolve && resolve(res.data)
            }
        },
        * getOrder({ payload, resolve }, { call, put }) {
            const res = yield call(getOrder, payload)
            if (isSuccess(res)) {
                const { data: resultData } = res
                yield put({
                    type: 'set',
                    payload: {
                        orderMsg: resultData
                    }
                })
            }
        },
        * notfinishcount({ payload, resolve }, { call, put }) {
            const res = yield call(notfinishcount, payload)
            if (isSuccess(res)) {
                const { data: resultData } = res
                yield put({
                    type: 'set',
                    payload: {
                        orderCountsObj: resultData
                    }
                })
            }
        },
        * getcabinetList({ payload, resolve }, { call, put }) {
            const res = yield call(getcabinetlist, payload)
            if (isSuccess(res)) {
                const { data: resultData } = res
                if (resultData instanceof Array) {
                    resultData.unshift({ name: "请选择站点", sno: "" })
                }
                yield put({
                    type: 'set',
                    payload: {
                        cabinetList: resultData
                    }
                })
            }
        },
        * getdoorList({ payload, resolve }, { call, put }) {
            const res = yield call(getdoorList, payload)
            if (isSuccess(res)) {
                let resultData = res.data || []
                let newData = [{ name: "请选择舱门", value: "" }]
                resultData.forEach(item => {
                    newData.push({ name: item + "号舱门", value: item })
                })
                yield put({
                    type: 'set',
                    payload: {
                        doorList: newData
                    }
                })
            }
        },
        * getCabintLikeName({ payload, resolve }, { call, put }) {
            const res = yield call(getCabintLikeName, payload)
            if (isSuccess(res)) {
                let resultData = res.data || []
                yield put({
                    type: 'set',
                    payload: {
                        cabinetList: resultData
                    }
                })
            }
            resolve && resolve(res)
        }


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        },
        queryDocDetailTableSuccess(state, { payload }) {
            const { docDetailTableList, docDetailTablePagination, docDetailTableTableDisplay } = payload

            return {
                ...state,
                docDetailTableList,
                docDetailTableTableDisplay,
                docDetailTablePagination: {
                    ...state.docDetailTablePagination,
                    ...docDetailTablePagination
                }
            }
        }
    }
})
