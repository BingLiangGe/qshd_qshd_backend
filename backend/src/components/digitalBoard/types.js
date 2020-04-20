/**
 * 数字看板的所有类型
 */
import {
    getOrderBoard, getUserBoard, getDeviceBoard, getAlarmBoard, getCountAll,
    getTotalRent,
    getOrderDayCount,
    getOrderAllCount,
    getGeneralSite,
    getTotalBattery,
    getNumberOfOnlineStations,
    getDaySignCount,
    getThereIsNoRent,
    getNewDepositUsersToday,
    getUserRefundToday,
    getRentIncreaseToday,
    getPureNew,

    getAgentBoard
} from '../../services/analysis'

const types = [
    {
        itemId: 1,
        type: 'device',
        name: '累计设备总数',
        dataKey: 'totalCount',
        query: getDeviceBoard,
        url: {
            博力威电池: '/batteryList',
            博力威电池柜: '/batteryStation'
        }
    },
    {
        itemId: 121,
        type: 'device',
        name: '设备总数(台)',
        dataKey: 'allCount',
        query: getDeviceBoard,
        url: {
            博力威电池: '/batteryList',
            博力威电池柜: '/batteryStation'
        }
    },
    // {
    // 	itemId: 33,
    // 	type: 'device',
    // 	name: '设备在线率(%)',
    // 	datakey: 'onlineRate',
    // 	dataKey: d => `${Math.round((d.onlineRate || 0) * 100)}%`,
    // 	query: getDeviceBoard,
    // 	url: '/deviceList'
    // },
    // {
    // 	itemId: 2,
    // 	type: 'device',
    // 	name: '昨日新增设备数(台)',
    // 	dataKey: 'yesterNewCount',
    // 	query: getDeviceBoard,
    // 	url: '/deviceList'
    // },
    {
        itemId: 34,
        type: 'device',
        name: '设备活跃率(%)',
        datakey: 'activatedRate',
        dataKey: d => `${Math.round((d.activatedRate || 0) * 100)}%`,
        query: getDeviceBoard,
        url: {
            博力威电池: '/batteryList',
            博力威电池柜: '/batteryStation'
        }
    },
    {
        itemId: 4,
        type: 'device',
        name: '新增设备台数',
        dataKey: 'newCount',
        query: getDeviceBoard
    },
    {
        itemId: 42,
        type: 'device',
        // name: '今日新增设备数',
        name: '租赁设备台数',
        dataKey: 'orderedCount',
        query: getDeviceBoard
    },
    // {
    // 	itemId: 3,
    // 	type: 'device',
    // 	name: '今日设备订单率',
    // 	dataKey: d => `${Math.round((d.orderedPercent || 0) * 100)}%`,
    // 	datakey: 'orderedPercent',
    // 	query: getDeviceBoard
    // },
    {
        itemId: 3,
        type: 'device',
        name: '故障设备台数',
        dataKey: 'faultDeviceCount',
        query: getDeviceBoard
    },
    // {
    // 	itemId: 4,
    // 	type: 'device',
    // 	name: '当前设备故障数',
    // 	dataKey: 'alarmCount',
    // 	query: getDeviceBoard,
    // },
    // {
    // 	itemId: 100,
    // 	type: 'device',
    // 	name: '今日新激活设备数',
    // 	dataKey: 'todayActivatedCount',
    // 	query: getDeviceBoard,
    // },


    {
        itemId: 5,
        type: 'user',
        name: '累计用户总数',
        dataKey: 'totalCount',
        query: getUserBoard,
        url: '/wxList'
    },
    // {
    // 	itemId: 6,
    // 	type: 'user',
    // 	name: '昨日用户增长率',
    // 	dataKey: d => `${Math.round((d.newPercent || 0) * 100)}%`,
    // 	query: getUserBoard
    // },
    {
        itemId: 36,
        type: 'user',
        name: '新增用户人数',
        dataKey: 'newCount',
        query: getUserBoard
    },
    {
        itemId: 40,
        type: 'user',
        name: '新增租赁人数',
        dataKey: 'newOrderedCount',
        query: getUserBoard
    },
    {
        itemId: 41,
        type: 'user',
        name: '累计租赁人数',
        dataKey: 'orderedCount',
        query: getUserBoard
    },
    {
        itemId: 7,
        type: 'user',
        name: '昨日活跃用户数',
        dataKey: 'activeCount',
        query: getUserBoard
    },
    {
        itemId: 8,
        type: 'user',
        name: '昨日用户活跃率',
        dataKey: d => `${Math.round((d.activePercent || 0) * 100)}%`,
        datakey: 'activePercent',
        query: getUserBoard
    },
    {
        itemId: 9,
        type: 'order',
        name: '新增订单数',
        dataKey: 'orderCountYesterday',
        query: getOrderBoard,
        url: '/orderList'
    },
    {
        itemId: 10,
        type: 'order',
        name: '本月订单数',
        dataKey: 'orderCountMonth',
        query: getOrderBoard
    },
    {
        itemId: 11,
        type: 'order',
        name: '订单完成数',
        dataKey: 'orderFinishCount',
        query: getOrderBoard
    },
    {
        itemId: 12,
        type: 'order',
        name: '累计订单总数',
        dataKey: 'orderTotalCount',
        query: getOrderBoard
    },

    {
        itemId: 13,
        type: 'alarm',
        name: '当前告警设备数',
        dataKey: 'warnCount',
        query: getAlarmBoard,
        url: '/alarmList'
    },
    {
        itemId: 14,
        type: 'alarm',
        name: '今日新增告警记录',
        dataKey: 'warnRecord',
        query: getAlarmBoard
    },
    {
        itemId: 15,
        type: 'alarm',
        name: '设备故障率',
        dataKey: d => `${Math.round((d.alarmPercent || 0) * 100)}%`,
        datakey: 'alarmPercent',
        query: getAlarmBoard
    },

    {
        itemId: 31,
        type: 'share',
        name: '今日分润账单数',
        dataKey: 'shareOrderCount',
        query: getOrderBoard
    },
    {
        itemId: 32,
        type: 'share',
        name: '今日分润金额',
        dataKey: 'shareOrderMoney',
        query: getOrderBoard
    },
    /**
     * 告警分析
     */
    {
        itemId: 43,
        type: 'fault',
        name: '设备故障数',
        dataKey: 'faultDeviceCount',
        query: getDeviceBoard
    },
    {
        itemId: 42,
        type: 'fault',
        name: '设备故障率',
        dataKey: d => `${Math.round((d.faultDeviceRate || 0) * 100)}%`,
        datakey: 'faultDeviceRate',
        query: getDeviceBoard
    },
    {
        itemId: 43,
        type: 'fault',
        name: '设备报警数',
        dataKey: 'alertDeviceCount',
        query: getDeviceBoard
    },
    {
        itemId: 42,
        type: 'fault',
        name: '设备报警率',
        dataKey: d => `${Math.round((d.alertDeviceRate || 0) * 100)}%`,
        datakey: 'alertDeviceRate',
        query: getDeviceBoard
    },
    /**
     * newDashboard
     */
    {
        itemId: 50,
        type: 'user',
        name: '总租金用户',
        dataKey: 'totalRent',
        query: getTotalRent
    },
    {
        itemId: 51,
        type: 'order',
        name: '今日订单数',
        dataKey: 'orderDayCount',
        query: getOrderDayCount
    },
    {
        itemId: 52,
        type: 'device',
        name: '在线站点数',
        dataKey: 'numberOfOnlineStations',
        query: getNumberOfOnlineStations
    },
    {
        itemId: 53,
        type: 'device',
        name: '今日打卡电池数',
        dataKey: 'daySignCount',
        query: getDaySignCount
    },
    {
        itemId: 54,
        type: 'user',
        name: '总押金用户',
        dataKey: 'countAll',
        query: getCountAll
    },
    {
        itemId: 55,
        type: 'order',
        name: '总订单',
        dataKey: 'orderAllCount',
        query: getOrderAllCount
    },
    {
        itemId: 56,
        type: 'device',
        name: '总站点',
        dataKey: 'generalSite',
        query: getGeneralSite
    },
    {
        itemId: 57,
        type: 'device',
        name: '流通电池数',
        dataKey: 'totalBattery',
        query: getTotalBattery,
        tip: "统计维度: 30日内活跃电池数"
    },
    //电池
    {
        itemId: 58,
        type: 'device',
        battery: 'battery',
        name: '注册电池数',
        dataKey: 'totalCount',
        query: getDeviceBoard
    },
    {
        itemId: 53,
        type: 'device',
        battery: 'battery',
        name: '今日打卡电池数',
        dataKey: 'daySignCount',
        query: getDaySignCount
    },
    //订单
    {
        itemId: 51,
        type: 'order',
        name: '今日订单数',
        order: 'order',
        dataKey: 'orderDayCount',
        query: getOrderDayCount
    },
    {
        itemId: 55,
        type: 'order',
        name: '总订单',
        order: 'order',
        dataKey: 'orderAllCount',
        query: getOrderAllCount
    },
    {
        itemId: 56,
        type: 'device',
        cabinet: 'cabinet',
        name: '注册站点',
        dataKey: 'generalSite',
        query: getGeneralSite
    },
    {
        itemId: 52,
        type: 'device',
        cabinet: 'cabinet',
        name: '在线站点数',
        dataKey: 'numberOfOnlineStations',
        query: getNumberOfOnlineStations
    },
    //用户
    {
        itemId: 5,
        type: 'user',
        name: '累计用户总数',
        user: 'user',
        dataKey: 'totalCount',
        query: getUserBoard
    },
    {
        itemId: 54,
        type: 'user',
        name: '总押金用户',
        user: 'user',
        dataKey: 'countAll',
        query: getCountAll
    },
    {
        itemId: 50,
        type: 'user',
        name: '总租金用户',
        user: 'user',
        dataKey: 'totalRent',
        query: getTotalRent
    },
    {
        itemId: 59,
        type: 'user',
        name: '有押无租用户',
        user: 'user',
        dataKey: 'thereIsNoRent',
        query: getThereIsNoRent
    },
    {
        itemId: 60,
        type: 'user',
        name: '本日新增押金用户',
        user: 'user',
        dataKey: 'newDepositUsersToday',
        query: getNewDepositUsersToday
    },
    {
        itemId: 61,
        type: 'user',
        name: '本日退押用户',
        user: 'user',
        dataKey: 'userRefundToday',
        query: getUserRefundToday
    },
    {
        itemId: 61,
        type: 'user',
        name: '本日新增租金用户',
        user: 'user',
        dataKey: 'rentIncreaseToday',
        query: getRentIncreaseToday
    },
    {
        itemId: 62,
        type: 'user',
        name: '本日纯新增用户',
        user: 'user',
        dataKey: 'pureNew',
        query: getPureNew
    },
    {
        itemId: 63,
        type: 'agent',
        name: '本日订单数',
        user: 'agent',
        dataKey: 'todayOrderNumber',
        query: getAgentBoard
    },
    {
        itemId: 64,
        type: 'agent',
        name: '本日收入',
        user: 'agent',
        dataKey: 'todayIncome',
        query: getAgentBoard
    },
    {
        itemId: 65,
        type: 'agent',
        name: '本月订单数',
        user: 'agent',
        dataKey: 'monthOrderNumber',
        query: getAgentBoard
    },
    {
        itemId: 66,
        type: 'agent',
        name: '本月收入',
        user: 'agent',
        dataKey: 'monthIncome',
        query: getAgentBoard
    },
    {
        itemId: 67,
        type: 'agent',
        name: '在线站点数/总站点数',
        user: 'agent',
        dataKey: 'onLineCabinetNumber',
        query: getAgentBoard
    },
    {
        itemId: 68,
        type: 'agent',
        name: '本日交租用户',
        user: 'agent',
        dataKey: 'dailyRentalUser',
        query: getAgentBoard
    },
    {
        itemId: 69,
        type: 'agent',
        name: '本月服务人数',
        user: 'agent',
        dataKey: 'monthlyServiceNumber',
        query: getAgentBoard
    },
    {
        itemId: 70,
        type: 'agent',
        name: '本日退租用户',
        user: 'agent',
        dataKey: 'rentReleaseUsersToday',
        query: getAgentBoard
    }

]


export default types
