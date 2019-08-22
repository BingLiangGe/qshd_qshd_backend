
/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import makeApi from './index';

export const api = {
    query: '/device/deviceLose/list',
    detail: '/device/battery/detail',
    export: '/device/deviceLose/export',
    apply: '/refund/refundLossApply/apply',
    applylist: '/refund/refundLossApply/applylist',
    audit: '/refund/refundLossApply/audit',
    uploadImg: '/refund/refundLossApply/fileUpload',
    removeImg: '/refund/refundLossApply/updateStatus',
    getApplyImgs: '/refund/refundLossApply/applyImg',
    getApplyDetail: '/refund/refundLossApply/lossRecordapply',
};

export const defaultData = {
    query: {
        size: 20,
        current: 1,
        asc: false,
        orderByField: 'ctime'
    }
};

const services = makeApi(api);

export default services;
