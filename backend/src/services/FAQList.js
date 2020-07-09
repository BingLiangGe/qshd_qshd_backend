/**
 * Created by C:\Users\Peng on 2020/05/08.
 */

import makeApi from './index'

export const api = {
    query: '/course/courseRecord/list',
    updateFAQ: '/course/courseRecord/insertOrUpdate',
    updateIsTop: '/course/courseRecord/updateIsTop',
    remove: '/course/courseRecord/delete',
	listType: '/question/questionRecord/listType',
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
