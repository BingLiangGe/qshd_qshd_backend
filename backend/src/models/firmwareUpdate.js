/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import modelExtend from 'dva-model-extend'
import { message, notification, Icon } from 'antd'
import firmwareUpdate, { defaultData, create } from '../services/firmwareUpdate'
import { pageModel } from './common'
import { isSuccess } from '../configs/error'

const { query, remove, ruleList, addRule, deleteRule, startRule, verificationStart, macList, precheck, otaRuleUpgradeRecord } = firmwareUpdate
import { getVersion } from '../utils/request'
import axios from 'axios'
import { Set } from 'immutable'

export default modelExtend(pageModel, {
    namespace: 'firmwareUpdate',

    state: {
        currentItem: null,
        list: [],
        selectedRowKeys: [],
        pagination: {
            current: 1,
            size: 20,
            total: 0
        },
        tableDisplay: [],
        detailData: {},
        ruleCurrentItem: null,//规则
        ruleSelectedRowKeys: [],//规则选择keys
        ruleList: [],//规则列表
        rulePagination: {//规则分页
            current: 1,
            size: 20,
            total: 0
        },
        ruleTableDisplay: {},//规则权限
        verificationVisible: false,//验证弹窗显示/隐藏
        ruleRecordPagination: {
            current: 1,
            size: 20,
            total: 0
        }
    },

    subscriptions: {
        setup({ dispatch, history }) {
            history.listen(location => {
            })
        }
    },

    effects: {

        * query({ payload }, { call, put }) {
            yield put({ type: "set", payload: { detailData: {} } })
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
        * detail({ payload }, { call, put }) {
            const res = yield call(query, { ...defaultData.query, query: { id: payload, isDetail: true } })
            if (isSuccess(res)) {
                const resultData = res.data.records[0]
                yield put({
                    type: 'set',
                    payload: {
                        detailData: resultData
                    }
                })
            }
        },
        * otaRuleUpgradeRecord({ payload }, { call, put }) {
            yield put({ type: "set", payload: { detailData: {} } })
            if (JSON.stringify(payload) === '{}') {
                payload = { ...defaultData }
            }
            const data = yield call(otaRuleUpgradeRecord, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        ruleRecordList: records,
                        ruleRecordPagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        ruleRecordTableDisplay: display
                    }
                })
            }
        },
        * macList({ payload }, { call, put }) {
            const res = yield call(macList, { ...defaultData.query, query: {}, size: 99999999 }) //接口有分页, 这里未做
            if (isSuccess(res)) {
                const resultData = res.data.records
                const macList = []
                let cityList = []
                resultData.forEach(item => {
                    macList.push({ mac: item.mac, name: item.name })
                    cityList.push(item.city)
                })
                cityList = Array.from(new Set(cityList))
                yield put({
                    type: 'set',
                    payload: {
                        macList,
                        cityList
                    }
                })
            }
        },
        * create({ payload }, { put, call }) {
            let formData = new FormData()
            for (let i in payload) {
                formData.append([i], payload[i])
            }

            const Authorization = localStorage.getItem('access_token')
            const res = yield axios({
                method: 'post',
                url: create,
                data: formData,
                //data:{appkey: "njssdjtkj",sign:sign,sign_method:"MD5",timestamp:time,mobile:"15951971791",engine_no:"070939",plate_type:"02",plate_no:"苏EXW365"},
                headers: {
                    Authorization,
                    version: getVersion(create),
                    'Content-Type': 'multipart/form-data'
                }
            })

            if (res.data) {
                let err = ""
                if (res.data.data) {
                    yield put({
                        type: 'edit',
                        payload: null
                    })
                    yield put({
                        type: 'query',
                        payload: {}
                    })
                } else {
                    err = res.data.message
                }
                notification.open({
                    duration: 0,
                    message: !err ? "添加固件成功" : ("添加固件失败: " + err),
                    icon: <Icon type={!err ? "smile" : "frown"} style={{ color: !err ? "#108ee9" : "#ff0000" }}/>
                })
            }
        },
        * precheck({ payload }, { put, call }) {
            const res = yield call(precheck, payload)
            if (res.code === "200") {
                yield put({
                    type: 'create',
                    payload
                })
            } else {
                notification.open({
                    duration: 0,
                    message: "添加固件失败: " + res.message,
                    icon: <Icon type={"frown"} style={{ color: "#ff0000" }}/>
                })
            }
        },
        * addRule({ payload }, { put, call }) {
            const res = yield call(addRule, payload)
            if (isSuccess(res)) {
                if (res.data) {
                    message.success('添加成功!')
                    yield put({
                        type: 'editRule',
                        payload: null
                    })
                    yield put({
                        type: 'ruleList',
                        payload: {}
                    })
                } else {
                    message.error('添加失败: ' + res.message)
                }
            }
        },
        * remove({ payload, callback }, { put, call }) {
            const res = yield call(remove, { packageIdList: payload })
            if (isSuccess(res)) {
                if (res.data) {
                    message.success('删除成功!')
                    callback && callback()
                    yield put({
                        type: 'query',
                        payload: {}
                    })
                } else {
                    message.error('删除失败: ' + res.message)
                }
            }
        },
        * verificationStart({ payload, callback }, { put, call }) {
            const res = yield call(verificationStart, payload)
            if (isSuccess(res)) {
                if (res.data) {
                    message.success('提交验证中...')
                    callback && callback()
                    yield put({
                        type: "set",
                        payload: {
                            verificationVisible: false
                        }
                    })
                    yield put({
                        type: 'query',
                        payload: {}
                    })
                } else {
                    message.error('提交验证失败: ' + res.message)
                }
            }
        },
        * startRule({ payload, callback }, { put, call }) {
            const res = yield call(startRule, payload)
            if (isSuccess(res)) {
                if (res.data) {
                    message.success('开始执行升级规则中...')
                    callback && callback()
                    yield put({
                        type: 'ruleList',
                        payload: {}
                    })
                } else {
                    message.error('执行升级规则失败: ' + res.message)
                }
            }
        },
        * deleteRule({ payload, callback }, { put, call }) {
            const res = yield call(deleteRule, payload)
            if (isSuccess(res)) {
                if (res.data) {
                    message.success('删除成功!')
                    callback && callback()
                    yield put({
                        type: 'ruleList',
                        payload: {}
                    })
                } else {
                    message.error('删除失败: ' + res.message)
                }
            }
        },
        * ruleList({ payload }, { call, put, select }) {
            const paramsId = yield select(_ => _.routing.locationBeforeTransitions.pathname.split("/")[3])
            if (JSON.stringify(payload) === '{}') {
                payload = { query: {}, ...defaultData.query }
            }
            payload.query.packageId = paramsId
            const data = yield call(ruleList, payload)
            if (isSuccess(data)) {
                const { data: resultData, display } = data
                const records = resultData.records || []
                const startIndex = (Number(resultData.current) - 1) * Number(resultData.size)
                records.forEach((item, index) => {
                    item.index = startIndex + index + 1
                })
                yield put({
                    type: 'set',
                    payload: {
                        ruleList: records,
                        rulePagination: {
                            current: Number(resultData.current) || 1,
                            pageSize: Number(resultData.size) || 20,
                            total: resultData.total
                        },
                        ruleTableDisplay: display
                    }
                })
            }
        }


    },

    reducers: {
        set(state, { payload }) {
            return { ...state, ...payload }
        },
        edit(state, { payload }) {
            return { ...state, currentItem: payload }
        },
        editRule(state, { payload }) {
            return { ...state, ruleCurrentItem: payload }
        }
    }
})
