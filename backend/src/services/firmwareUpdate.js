/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import makeApi from './index'

export const api = {
    query: '/device/cabinet/ota/list',
    create: '/device/cabinet/ota/package/create',
    precheck: '/device/cabinet/ota/package/create/precheck',
    remove: '/device/cabinet/ota/package/delete',
    ruleList: '/device/cabinet/otarule/list',
    addRule: '/device/cabinet/otarule/create',
    macList: '/device/cabinet/list/android',
    deleteRule: '/device/cabinet/otarule/deleted',
    startRule: '/device/cabinet/otarule/start',
    verificationStart: '/device/cabinet/ota/package/verify',
    otaRuleUpgradeRecord: '/device/cabinet/otaRuleUpgradeRecord/list'
}


export const defaultData = {
    query: {
        size: 20,
        current: 1,
        asc: false,
        orderByField: 'utime'
    }
}

const services = makeApi(api)

const {
    query,
    create,
    precheck,
    remove,
    ruleList,
    addRule,
    macList,
    deleteRule,
    startRule,
    verificationStart,
    otaRuleUpgradeRecord
} = api

export {
    query,
    create,
    precheck,
    remove,
    ruleList,
    addRule,
    macList,
    deleteRule,
    startRule,
    verificationStart,
    otaRuleUpgradeRecord
}

export default services
