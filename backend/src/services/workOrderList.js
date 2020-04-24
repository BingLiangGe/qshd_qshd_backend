/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import makeApi from './index'

export const api = {
    query: '/doc/page',
    add: '/doc/add',
    update: '/doc/update',
    getDetail: '/doc/detail', //工单详情
    docremarkscore: '/doc/docremarkscore', //备注评分
    getcabinetlist: '/doc/getcabinetlist', //根据省市区查询柜子名称、sno
    getcity: '/doc/getcity', //根据柜子sno查询柜子所在地区
    getdoorList: '/doc/getdoorList', //根据柜子sno查询柜子仓门
    imgdelete: '/doc/imgdelete', //图片删除
    notfinishcount: '/doc/notfinishcount', //工单数量
    imgupload: '/doc/upload', //图片上传
    getOrder: '/doc/getorder', //根据订单号查询相关信息
    getCabintLikeName: '/doc/getcabintlikename' //根据站点名模糊搜索柜子信息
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
