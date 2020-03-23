/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import makeApi from './index'

export const api = {
    query: '/doc/departmen/page',
    add: '/doc/departmen/add',
    remove: '/doc/departmen/delete',
    update: '/doc/departmen/update',
    lowerleveldepartment: '/doc/departmen/lowerleveldepartment', //下级部门
    departmentalstaff: '/doc/departmen/departmentalstaff', //下级部门及人员
    getcopygive: '/doc/departmen/getcopygive' //部门抄送人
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
