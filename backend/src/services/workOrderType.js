/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import makeApi from './index'

export const api = {
    query: '/doc/doctype/page',
    add: '/doc/doctype/add',
    remove: '/doc/doctype/delete',
    update: '/doc/doctype/update'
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
