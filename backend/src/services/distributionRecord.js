/**
 * Created by C:\Users\admin on 2020/04/29.
 */

import makeApi from './index'

export const api = {
    query: '/sharebenefit/shareBenefitRecord/list'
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
