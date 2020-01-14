/**
 * Created by C:\Users\admin on 2020/01/13.
 */

import makeApi from './index'

export const api = {
    query: '/meituan/meituanRefundChargeOrder/list', //列表
    approval: '/meituan/meituanRefundChargeOrder/approval', //操作退款
    aduitimg: '/meituan/meituanRefundChargeOrder/aduitimg', //上传凭证
    deleteApplyImgs: '/meituan/meituanRefundChargeOrder/updateStatus', //删除凭证
    getApplyImgs: '/meituan/meituanRefundChargeOrder/applyImg' //查看凭证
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

export default services
