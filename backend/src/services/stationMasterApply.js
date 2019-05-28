
/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import makeApi from './index';

export const api = {
    query: '/station/list', // 申请列表
    approval: '/station/approval', // 站长审核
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
