/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import makeApi from './index'

export const api = {
    query: '/doc/docfault/page',
    add: '/doc/docfault/add',
    remove: '/doc/docfault/delete',
    update: '/doc/docfault/update',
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
