
/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import makeApi from './index';

export const api = {
    query: '/station/list', // 站长列表
    detail: '/station/detailList', // 站长详情邀请人分页
    detailMsg: '/station/detail', // 站长详情
};

export const defaultData = {
    query: {
        size: 20,
        current: 1,
        asc: false,
        orderByField: 'utime'
    }
};

const services = makeApi(api);

export default services;
