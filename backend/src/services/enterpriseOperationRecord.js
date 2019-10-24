import makeApi from './index'

export const defaultData = {
    current: 1,
    size: 20,
    query: {}
}

export const api = {
    //query: '/user/page',POST /company/companyWalletChargeOrder/companyRecordList
    query: '/company/companyWalletUseRecord/companyRecordList',
    queryFinance: '/company/companyWalletUseRecord/financeCompanyRecordList'
}

const services = makeApi(api)
const {
    query,
    queryFinance
} = services

export {
    query,
    queryFinance
}
export default services
