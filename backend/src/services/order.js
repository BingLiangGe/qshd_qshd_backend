import makeApi from './index'

export const defaultData = {
    query: {
        pagesize: 20,
        currentPage: 1
    }
}

export const api = {
    query: '/order/orderBase/list',
    detail: '/order/orderBase/orderDetail',
    listByOperator: '/order/orderBase/listByOperator',
    apply: '/refund/apply',
    finish: '/order/orderBase/finish',
    lose: '/order/orderBase/lossBattery',
    recovery: '/order/orderBase/restoreOrder',
    getCitys: '/fee/feeStandard/getCity',
    getMobileAndNickname: '/user/getMobileAndNickname',
    addOrderBase: '/order/orderBase/addOrderBase'
}

const services = makeApi(api)

const {
    apply,
    query,
    detail,
    finish,
    listByOperator,
    lose,
    recovery,
    getCitys,
    getMobileAndNickname,
    addOrderBase
} = services

export {
    apply,
    query,
    detail,
    finish,
    listByOperator,
    lose,
    recovery,
    getCitys,
    getMobileAndNickname,
    addOrderBase
}
export default services
