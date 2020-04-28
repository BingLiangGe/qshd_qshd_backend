import modelExtend from 'dva-model-extend'
import { message } from 'antd'
import {
    query,
    create,
    remove,
    update,
    getDeatil,
    getUserRelationData,
    getLowerleveldepartment,
    getTreeData
} from '../services/sysUser'
import { pageModel } from './common'
import { config } from '../configs'
import { isSuccess } from '../configs/error'
import { delay } from './base'
import _ from "lodash"
import { ergodicArray } from "../utils/util"

const { prefix } = config

export default modelExtend(pageModel, {
    namespace: 'sysUser',

    state: {
        currentItem: {},
        modalVisible: false,
        modalType: 'create',
        selectedRowKeys: [],
        isMotion: localStorage.getItem(`${prefix}userIsMotion`) === 'true',
        userRelationData: [],
        lowerleveldepartment: [],
        departmentId: undefined,
        personnelId: undefined,
        treeData: [],
        treeDataPersonnel: [],
        treeDataClassDisabled: []
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
                if (location.pathname === '/sysUser') {
                    dispatch({
                        type: 'query',
                        payload: location.query
                    })
                    dispatch({
                        type: "getTreeData",
                        payload: {
                            departmentId: 0, //部门ID下级所有
                            type: 0 //0 查询部门树  1 查询部门+人员树
                        }
                    })
                    dispatch({
                        type: "getUserRelationData",
                        payload: {}
                    })
                }
            })
        }
    },

    effects: {

        * query({ payload = {} }, { call, put }) {
            if (JSON.stringify(payload) === '{}') {
                payload = { searchCount: true, openSort: true, isAsc: false, orderByField: 'utime' }
            }
            if (payload.query) {
                payload = {
                    searchCount: true, openSort: true, isAsc: false, orderByField: 'utime', query: payload.query
                }
            }

            const data = yield call(query, payload)
            if (data) {
                const resultData = data.data

                yield put({
                    type: 'querySuccess',
                    payload: {
                        list: resultData.records,
                        pagination: {
                            current: Number(payload.page) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        }
                    }
                })
            }
        },

        * 'delete'({ payload }, { call, put, select }) {
            const list = yield select(state => state.sysUser.list)
            const res = yield call(remove, [payload])
            if (isSuccess(res)) {
                message[res.data.includes('删除成功') ? 'success' : 'warn'](res.data)
                yield put({
                    type: 'query'
                })
            } else {
                yield put({ type: 'list', list })
            }
        },

        * 'multiDelete'({ ids }, { select, call, put }) {
            const list = yield select(state => state.sysUser.list)
            const pagination = yield select(state => state.sysUser.pagination)
            const res = yield call(remove, ids)
            if (isSuccess(res)) {
                message[res.data.includes('删除成功') ? 'success' : 'warn'](res.data)
                yield put({
                    type: 'query'
                })
            } else {
                yield put({ type: 'list', list })
            }
        },

        * create({ payload }, { call, put, select, race }) {
            const creating = yield select(state => state.sysUser.creating)
            if (creating) {
                message.warning('请等待上一次创建成功')
                return
            }
            const { data, timeout } = yield race({ // 超时控制
                data: call(create, payload),
                timeout: call(delay)
            })
            if (isSuccess(data)) {
                yield put({ type: 'hideModal' })
                yield put({ type: 'query' })
            }
        },

        * update({ payload }, { select, call, put }) {
            const id = yield select(({ sysUser }) => sysUser.currentItem.id)
            const newUser = { ...payload, id }
            const data = yield call(update, newUser)
            if (isSuccess(data)) {
                yield put({ type: 'hideModal' })
                yield put({ type: 'query' })
            }
        },

        * detail({ payload }, { call, put, select }) {
            const res = yield call(getDeatil, payload)
            const currentItem = yield select(({ sysUser }) => sysUser.currentItem)
            if (isSuccess(res)) {
                yield put({
                    type: 'sysUser/showModal',
                    payload: {
                        modalType: 'update',
                        currentItem: { ...currentItem, ...res.data }
                    }
                })
            }
        },
        * getUserRelationData({ payload }, { call, put }) {
            const data = yield call(getUserRelationData, payload)
            if (isSuccess(data)) {
                const { data: records } = data
                for (let i in records) {
                    (records[i] || []).forEach((item, index) => {
                        if (i === "dtoList" && item.defaultType) {
                            records[i][0].value = index + 1
                            item.value = 1
                        } else {
                            item.value = (i === "dtoList" ? (index + 1) : item.id)
                        }

                    })
                    const str = i === "typeList" ? "请选择工单类型" : i === "faultList" ? "请选择工单故障类型" : "请选择商家类型"
                    records[i] = [{ name: str, id: null, value: "" }, ...(records[i] || [])]
                }
                yield put({
                    type: 'set',
                    payload: {
                        userRelationData: records
                    }
                })
            }
        },
        // 获取部门片段接口
        * getLowerleveldepartment({ payload, resolve }, { call, put, select }) {
            const data = yield call(getLowerleveldepartment, payload)
            if (isSuccess(data)) {
                const { data: records } = data
                if (payload === 0) {
                    yield put({
                        type: 'set',
                        payload: {
                            lowerleveldepartment: records
                        }
                    })
                } else if (payload > 0 && records && records instanceof Array && records.length) {
                    resolve && resolve(records)
                }

            }
        },
        * getTreeData({ payload, resolve }, { call, put, select }) {
            const data = yield call(getTreeData, { ...payload, type: payload.type ? 1 : 0 })
            if (isSuccess(data)) {
                const { data: records } = data
                let treeDataClassDisabledArray = []
                if (records && records instanceof Array) {
                    treeDataClassDisabledArray = ergodicArray(_.cloneDeep(records), (obj) => {
                        if (obj.flag === 1) {
                            obj.disabled = true
                        }
                    })
                }
                const obj = {
                    [payload.type === 1 || payload.type === 2 ? "treeDataPersonnel" : "treeData"]: records
                }
                if (payload.type === 2) {
                    obj["treeDataClassDisabled"] = treeDataClassDisabledArray
                }
                yield put({
                    type: "set",
                    payload: obj
                })
            }
        }
    },

    reducers: {

        showModal(state, { payload }) {
            return { ...state, ...payload, modalVisible: true }
        },

        hideModal(state) {
            return { ...state, modalVisible: false }
        },

        switchIsMotion(state) {
            localStorage.setItem(`${prefix}userIsMotion`, !state.isMotion)
            return { ...state, isMotion: !state.isMotion }
        },

        remove(state, { id, ids }) {
            const list = ids
                ? state.list.filter(t => !ids.includes(t.id))
                : state.list.filter(t => t.id !== id)
            return { ...state, list }
        },
        set(state, { payload }) {
            return { ...state, ...payload }
        }
    }
})
