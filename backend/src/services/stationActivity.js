
/**
 * Created by C:\Users\admin on 2019/05/27.
 */

import makeApi from './index';

export const api = {
    query: '/stationmaster/stationmasterActivity/list',
    create: '/stationmaster/stationmasterActivity/add',
    approval: '/stationmaster/stationmasterActivity/approval',
    stationData: '/station/stationData', // 站长数据统计
    detail: '/stationmaster/stationmasterActivity/detailList',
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
