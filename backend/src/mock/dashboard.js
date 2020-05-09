const Mock = require('mockjs')
const config = require('../configs/config')
const { apiPrefix } = config

const Dashboard = Mock.mock({
    'sales|8': [
        {
            'name|+1': 2008,
            'Clothes|200-500': 1,
            'Food|180-400': 1,
            'Electronics|300-550': 1
        }
    ],
    cpu: {
        'usage|50-600': 1,
        space: 825,
        'cpu|40-90': 1,
        'data|20': [
            {
                'cpu|20-80': 1
            }
        ]
    },
    browser: [
        {
            name: 'Google Chrome',
            percent: 43.3,
            status: 1
        },
        {
            name: 'Mozilla Firefox',
            percent: 33.4,
            status: 2
        },
        {
            name: 'Apple Safari',
            percent: 34.6,
            status: 3
        },
        {
            name: 'Internet Explorer',
            percent: 12.3,
            status: 4
        },
        {
            name: 'Opera Mini',
            percent: 3.3,
            status: 1
        },
        {
            name: 'Chromium',
            percent: 2.53,
            status: 1
        }
    ],
    user: {
        name: 'zuiidea',
        email: 'zuiiidea@.gmail.com',
        sales: 3241,
        sold: 3556,
        avatar: 'http://tva4.sinaimg.cn/crop.0.0.996.996.180/6ee6a3a3jw8f0ks5pk7btj20ro0rodi0.jpg'
    },
    'completed|12': [
        {
            'name|+1': 2008,
            'Task complete|200-1000': 1,
            'Cards Complete|200-1000': 1
        }
    ],
    'comments|5': [
        {
            name: '@last',
            'status|1-3': 1,
            content: '@sentence',
            avatar() {
                return Mock.Random.image('48x48', Mock.Random.color(), '#757575', 'png', this.name.substr(0, 1))
            },
            date() {
                return `2016-${Mock.Random.date('MM-dd')} ${Mock.Random.time('HH:mm:ss')}`
            }
        }
    ],
    'recentSales|36': [
        {
            'id|+1': 1,
            name: '@last',
            'status|1-4': 1,
            date() {
                return `${Mock.Random.integer(2015, 2016)}-${Mock.Random.date('MM-dd')} ${Mock.Random.time('HH:mm:ss')}`
            },
            'price|10-200.1-2': 1
        }
    ],
    quote: {
        name: 'Joho Doe',
        title: 'Graphic Designer',
        content: 'I\'m selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can\'t handle me at my worst, then you sure as hell don\'t deserve me at my best.',
        avatar: 'http://img.hb.aicdn.com/bc442cf0cc6f7940dcc567e465048d1a8d634493198c4-sPx5BR_fw236'
    },
    numbers: []
})

const indexPanels = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{
        "map": {
            "北京城区": 6,
            "深圳市": 5
        }, "newRentUser": 0, "timeStr": "2020-04-09", "rentUserTotal": 11
    }, {
        "map": { "北京城区": 6, "深圳市": 5 },
        "newRentUser": 0,
        "timeStr": "2020-04-10",
        "rentUserTotal": 11
    }, {
        "map": { "北京城区": 6, "深圳市": 5 },
        "newRentUser": 0,
        "timeStr": "2020-04-11",
        "rentUserTotal": 11
    }, {
        "map": { "北京城区": 6, "深圳市": 5 },
        "newRentUser": 0,
        "timeStr": "2020-04-12",
        "rentUserTotal": 11
    }, {
        "map": { "北京城区": 5, "深圳市": 5 },
        "newRentUser": 0,
        "timeStr": "2020-04-13",
        "rentUserTotal": 10
    }, {
        "map": { "北京城区": 6, "深圳市": 5 },
        "newRentUser": 0,
        "timeStr": "2020-04-14",
        "rentUserTotal": 11
    }, {
        "map": { "北京城区": 6, "深圳市": 5 },
        "newRentUser": 0,
        "timeStr": "2020-04-15",
        "rentUserTotal": 11
    }],
    "display": null
})

const getBoxData = Mock.mock({
    "code": "200", "message": "本次请求成功!", "data": {
        "city": ["广州市", "深圳市"],
        "dto": [{ "merchantName": "agent", "type": 1, "merchantId": 2015 }, {
            "merchantName": "大中华区总代理",
            "type": 1,
            "merchantId": 2033
        }, { "merchantName": "机智云运营商", "type": 1, "merchantId": 18 }, {
            "merchantName": "享智云运营商测试",
            "type": 1,
            "merchantId": 21
        }, { "merchantName": "test01", "type": 1, "merchantId": 22 }, {
            "merchantName": "广东省代运营商",
            "type": 1,
            "merchantId": 23
        }, { "merchantName": "Gizwitstest", "type": 1, "merchantId": 25 }, {
            "merchantName": "幸福森林运营商",
            "type": 1,
            "merchantId": 26
        }, { "merchantName": "GizwitsOperator", "type": 1, "merchantId": 27 }, {
            "merchantName": "卡励运营商",
            "type": 1,
            "merchantId": 28
        }, { "merchantName": "运营商测试", "type": 1, "merchantId": 29 }, {
            "merchantName": "测试03",
            "type": 1,
            "merchantId": 30
        }, { "merchantName": "测试04", "type": 1, "merchantId": 31 }, {
            "merchantName": "1111111",
            "type": 1,
            "merchantId": 32
        }, { "merchantName": "Gizwits天平架", "type": 1, "merchantId": 33 }, {
            "merchantName": "123",
            "type": 1,
            "merchantId": 34
        }, { "merchantName": "享智云运营商测试001", "type": 1, "merchantId": 35 }, {
            "merchantName": "sad",
            "type": 1,
            "merchantId": 36
        }, { "merchantName": "广东运营商", "type": 1, "merchantId": 37 }, {
            "merchantName": "番禺市桥运营商",
            "type": 1,
            "merchantId": 38
        }, { "merchantName": "华南区域经理", "type": 1, "merchantId": 39 }, {
            "merchantName": "广州市番禺区运营商",
            "type": 1,
            "merchantId": 40
        }, { "merchantName": "享智云运营商子级", "type": 1, "merchantId": 41 }, {
            "merchantName": "享智云代理商下运营商",
            "type": 1,
            "merchantId": 42
        }, { "merchantName": "CS入账测试运营商", "type": 1, "merchantId": 43 }, {
            "merchantName": "CS收款测试代理商",
            "type": 1,
            "merchantId": 44
        }, { "merchantName": "CS代理商的运营商", "type": 1, "merchantId": 45 }, {
            "merchantName": "CSAOO测试运营商",
            "type": 1,
            "merchantId": 46
        }, { "merchantName": "运营商的运营商", "type": 1, "merchantId": 47 }, {
            "merchantName": "子级代的运营商",
            "type": 1,
            "merchantId": 48
        }, { "merchantName": "CSXZY测试运营商", "type": 1, "merchantId": 49 }, {
            "merchantName": "CSXZY代理商的运营商",
            "type": 1,
            "merchantId": 50
        }, { "merchantName": "测试保存", "type": 1, "merchantId": 51 }, {
            "merchantName": "CSXZY运营商的运营商",
            "type": 1,
            "merchantId": 52
        }, { "merchantName": "运营罗", "type": 1, "merchantId": 53 }, {
            "merchantName": "艺骞代理运营商A",
            "type": 1,
            "merchantId": 54
        }, { "merchantName": "123123", "type": 1, "merchantId": 55 }, {
            "merchantName": "运营商天河区",
            "type": 1,
            "merchantId": 56
        }, { "merchantName": "运营商白云区", "type": 1, "merchantId": 57 }, {
            "merchantName": "测试运营商",
            "type": 1,
            "merchantId": 58
        }, { "merchantName": "沁尔康运营商", "type": 1, "merchantId": 59 }, {
            "merchantName": "运营商test",
            "type": 1,
            "merchantId": 60
        }, { "merchantName": "运营商测试autotest", "type": 1, "merchantId": 61 }, {
            "merchantName": "测试",
            "type": 1,
            "merchantId": 62
        }, { "merchantName": "运营商test123", "type": 1, "merchantId": 63 }, {
            "merchantName": "运营商test456",
            "type": 1,
            "merchantId": 64
        }, { "merchantName": "运营商", "type": 1, "merchantId": 65 }, {
            "merchantName": "Test运营商",
            "type": 1,
            "merchantId": 66
        }, { "merchantName": "天平架陶庄路5号运营商", "type": 1, "merchantId": 67 }, {
            "merchantName": "科林诗尔运营",
            "type": 1,
            "merchantId": 68
        }, { "merchantName": "番禺测试运营商", "type": 1, "merchantId": 2011 }, {
            "merchantName": "海科",
            "type": 1,
            "merchantId": 2012
        }, { "merchantName": "机智云代理的运营商", "type": 1, "merchantId": 2013 }, {
            "merchantName": "公司管理员",
            "type": 1,
            "merchantId": 2014
        }, { "merchantName": "跨业联盟1", "type": 1, "merchantId": 2015 }, {
            "merchantName": "测试有设备运营商",
            "type": 1,
            "merchantId": 2017
        }, { "merchantName": "测试有下级运营商", "type": 1, "merchantId": 2018 }, {
            "merchantName": "下级运营商",
            "type": 1,
            "merchantId": 2019
        }, { "merchantName": "测试无设备运营商", "type": 1, "merchantId": 2021 }, {
            "merchantName": "运营商",
            "type": 1,
            "merchantId": 2022
        }, { "merchantName": "搜房到死发你哈迪斯", "type": 0, "merchantId": 39 }, {
            "merchantName": "今飞凯-达所肩负的",
            "type": 0,
            "merchantId": 40
        }, { "merchantName": "供应商111", "type": 0, "merchantId": 41 }]
    }, "display": null
})

const batteryStateData = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{ "titleName": "活跃电池", "batteryNumber": 14, "proportion": "50.00%" }, {
        "titleName": "回收电池",
        "batteryNumber": 0,
        "proportion": "0.00%"
    }, { "titleName": "故障电池", "batteryNumber": 1, "proportion": "3.57%" }, {
        "titleName": "丢失电池",
        "batteryNumber": 3,
        "proportion": "10.71%"
    }],
    "display": null
})

const batteryStateList = Mock.mock({
    "code": "200", "message": "本次请求成功!", "data": [{
        "titleName": "激活电池",
        "list": [{ "count": 14, "time": "2020-05-08" }, { "count": 14, "time": "2020-05-07" }, {
            "count": 14,
            "time": "2020-05-06"
        }, { "count": 10, "time": "2020-05-05" }, { "count": 10, "time": "2020-05-04" }, {
            "count": 10,
            "time": "2020-05-03"
        }, { "count": 10, "time": "2020-05-02" }, { "count": 10, "time": "2020-05-01" }, {
            "count": 10,
            "time": "2020-04-30"
        }, { "count": 10, "time": "2020-04-29" }, { "count": 10, "time": "2020-04-28" }, {
            "count": 10,
            "time": "2020-04-27"
        }, { "count": 10, "time": "2020-04-26" }, { "count": 1, "time": "2020-04-25" }, {
            "count": 1,
            "time": "2020-04-24"
        }, { "count": 0, "time": "2020-04-23" }, { "count": 0, "time": "2020-04-22" }, {
            "count": 0,
            "time": "2020-04-21"
        }, { "count": 0, "time": "2020-04-20" }, { "count": 0, "time": "2020-04-19" }, {
            "count": 0,
            "time": "2020-04-18"
        }, { "count": 0, "time": "2020-04-17" }, { "count": 0, "time": "2020-04-16" }, {
            "count": 0,
            "time": "2020-04-15"
        }, { "count": 0, "time": "2020-04-14" }, { "count": 0, "time": "2020-04-13" }, {
            "count": 0,
            "time": "2020-04-12"
        }, { "count": 0, "time": "2020-04-11" }, { "count": 0, "time": "2020-04-10" }, {
            "count": 0,
            "time": "2020-04-09"
        }, { "count": 0, "time": "2020-04-08" }]
    }, {
        "titleName": "故障电池",
        "list": [{ "count": 1, "time": "2020-05-08" }, { "count": 1, "time": "2020-05-07" }, {
            "count": 1,
            "time": "2020-05-06"
        }, { "count": 1, "time": "2020-05-05" }, { "count": 1, "time": "2020-05-04" }, {
            "count": 1,
            "time": "2020-05-03"
        }, { "count": 1, "time": "2020-05-02" }, { "count": 1, "time": "2020-05-01" }, {
            "count": 1,
            "time": "2020-04-30"
        }, { "count": 1, "time": "2020-04-29" }, { "count": 1, "time": "2020-04-28" }, {
            "count": 1,
            "time": "2020-04-27"
        }, { "count": 1, "time": "2020-04-26" }, { "count": 0, "time": "2020-04-25" }, {
            "count": 0,
            "time": "2020-04-24"
        }, { "count": 0, "time": "2020-04-23" }, { "count": 0, "time": "2020-04-22" }, {
            "count": 0,
            "time": "2020-04-21"
        }, { "count": 0, "time": "2020-04-20" }, { "count": 0, "time": "2020-04-19" }, {
            "count": 0,
            "time": "2020-04-18"
        }, { "count": 0, "time": "2020-04-17" }, { "count": 0, "time": "2020-04-16" }, {
            "count": 0,
            "time": "2020-04-15"
        }, { "count": 0, "time": "2020-04-14" }, { "count": 0, "time": "2020-04-13" }, {
            "count": 0,
            "time": "2020-04-12"
        }, { "count": 0, "time": "2020-04-11" }, { "count": 0, "time": "2020-04-10" }, {
            "count": 0,
            "time": "2020-04-09"
        }, { "count": 0, "time": "2020-04-08" }]
    }, {
        "titleName": "回收电池",
        "list": [{ "count": 0, "time": "2020-05-08" }, { "count": 0, "time": "2020-05-07" }, {
            "count": 0,
            "time": "2020-05-06"
        }, { "count": 0, "time": "2020-05-05" }, { "count": 0, "time": "2020-05-04" }, {
            "count": 0,
            "time": "2020-05-03"
        }, { "count": 0, "time": "2020-05-02" }, { "count": 0, "time": "2020-05-01" }, {
            "count": 0,
            "time": "2020-04-30"
        }, { "count": 0, "time": "2020-04-29" }, { "count": 0, "time": "2020-04-28" }, {
            "count": 0,
            "time": "2020-04-27"
        }, { "count": 0, "time": "2020-04-26" }, { "count": 0, "time": "2020-04-25" }, {
            "count": 0,
            "time": "2020-04-24"
        }, { "count": 0, "time": "2020-04-23" }, { "count": 0, "time": "2020-04-22" }, {
            "count": 0,
            "time": "2020-04-21"
        }, { "count": 0, "time": "2020-04-20" }, { "count": 0, "time": "2020-04-19" }, {
            "count": 0,
            "time": "2020-04-18"
        }, { "count": 0, "time": "2020-04-17" }, { "count": 0, "time": "2020-04-16" }, {
            "count": 0,
            "time": "2020-04-15"
        }, { "count": 0, "time": "2020-04-14" }, { "count": 0, "time": "2020-04-13" }, {
            "count": 0,
            "time": "2020-04-12"
        }, { "count": 0, "time": "2020-04-11" }, { "count": 0, "time": "2020-04-10" }, {
            "count": 0,
            "time": "2020-04-09"
        }, { "count": 0, "time": "2020-04-08" }]
    }], "display": null
})

const batteryProvinceData = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{ "city": "广东省", "batteryCount": 31, "ratio": "110.71%" }],
    "display": null
})

const batteryCityData = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{ "city": "深圳市", "batteryCount": 30, "ratio": "107.14%" }, {
        "city": "广州市",
        "batteryCount": 1,
        "ratio": "3.57%"
    }],
    "display": null
})

const batteryCityList = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{ "city": "深圳市", "batteryCount": 30, "ratio": "107.14%" }, {
        "city": "广州市",
        "batteryCount": 1,
        "ratio": "3.57%"
    }],
    "display": null
})

const cabinetCityData = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{
        "sno": null,
        "mac": "000c29f05c3c",
        "name": "小强电脑模拟测试柜",
        "center": "113.968442,22.532871",
        "doors": 0,
        "batterys": null,
        "repayAvail": null,
        "borrowAvail": null,
        "onlineStatus": 2,
        "energy": null
    }, {
        "sno": null,
        "mac": "b0f1ec8c2ea",
        "name": "小强测试004",
        "center": "114.114645,22.596041",
        "doors": 26,
        "batterys": null,
        "repayAvail": null,
        "borrowAvail": null,
        "onlineStatus": 2,
        "energy": null
    }],
    "display": null
})

const cabinetCityList = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{ "city": "深圳市", "batteryCount": 1, "ratio": "50.00%" }, {
        "city": "广州市",
        "batteryCount": 1,
        "ratio": "50.00%"
    }],
    "display": null
})

const depreciation = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{ "titleName": "0个月", "batteryNumber": 0, "proportion": "0.00%" }, {
        "titleName": "3-6个月",
        "batteryNumber": 0,
        "proportion": "0.00%"
    }, { "titleName": "6-12个月", "batteryNumber": 31, "proportion": "110.71%" }, {
        "titleName": "12-18个月",
        "batteryNumber": 0,
        "proportion": "0.00%"
    }, { "titleName": "18-24个月", "batteryNumber": 0, "proportion": "0.00%" }, {
        "titleName": "大于24个月",
        "batteryNumber": 0,
        "proportion": "0.00%"
    }],
    "display": null
})

const faultBatteryData = Mock.mock({
    "code": "200",
    "message": "本次请求成功!",
    "data": [{
        "titleName": "电池总数",
        "list": [{ "count": 27, "time": "2020-05-07" }, { "count": 27, "time": "2020-05-06" }, {
            "count": 23,
            "time": "2020-05-05"
        }, { "count": 23, "time": "2020-05-04" }, { "count": 23, "time": "2020-05-03" }, {
            "count": 23,
            "time": "2020-05-02"
        }, { "count": 23, "time": "2020-05-01" }, { "count": 23, "time": "2020-04-30" }, {
            "count": 23,
            "time": "2020-04-29"
        }, { "count": 23, "time": "2020-04-28" }, { "count": 23, "time": "2020-04-26" }, {
            "count": 3,
            "time": "2020-04-25"
        }, { "count": 3, "time": "2020-04-24" }]
    }, {
        "titleName": "新增电池数",
        "list": [{ "count": 0, "time": "2020-05-07" }, { "count": 4, "time": "2020-05-06" }, {
            "count": 0,
            "time": "2020-05-05"
        }, { "count": 0, "time": "2020-05-04" }, { "count": 0, "time": "2020-05-03" }, {
            "count": 0,
            "time": "2020-05-02"
        }, { "count": 0, "time": "2020-05-01" }, { "count": 0, "time": "2020-04-30" }, {
            "count": 0,
            "time": "2020-04-29"
        }, { "count": 0, "time": "2020-04-28" }, { "count": 20, "time": "2020-04-26" }, {
            "count": 0,
            "time": "2020-04-25"
        }, { "count": 3, "time": "2020-04-24" }]
    }, {
        "titleName": "故障电池数",
        "list": [{ "count": 0, "time": "2020-05-07" }, { "count": 0, "time": "2020-05-06" }, {
            "count": 0,
            "time": "2020-05-05"
        }, { "count": 0, "time": "2020-05-04" }, { "count": 0, "time": "2020-05-03" }, {
            "count": 0,
            "time": "2020-05-02"
        }, { "count": 0, "time": "2020-05-01" }, { "count": 0, "time": "2020-04-30" }, {
            "count": 0,
            "time": "2020-04-29"
        }, { "count": 0, "time": "2020-04-28" }, { "count": 0, "time": "2020-04-26" }, {
            "count": 0,
            "time": "2020-04-25"
        }, { "count": 0, "time": "2020-04-24" }]
    }, {
        "titleName": "丢失电池数",
        "list": [{ "count": 0, "time": "2020-05-07" }, { "count": 2, "time": "2020-05-06" }, {
            "count": 0,
            "time": "2020-05-05"
        }, { "count": 0, "time": "2020-05-04" }, { "count": 0, "time": "2020-05-03" }, {
            "count": 0,
            "time": "2020-05-02"
        }, { "count": 0, "time": "2020-05-01" }, { "count": 0, "time": "2020-04-30" }, {
            "count": 0,
            "time": "2020-04-29"
        }, { "count": 0, "time": "2020-04-28" }, { "count": 2, "time": "2020-04-26" }, {
            "count": 0,
            "time": "2020-04-25"
        }, { "count": 0, "time": "2020-04-24" }]
    }, {
        "titleName": "电池故障率",
        "list": [{ "count": 0.0, "time": "2020-05-07" }, { "count": 0.0, "time": "2020-05-06" }, {
            "count": 0.0,
            "time": "2020-05-05"
        }, { "count": 0.0, "time": "2020-05-04" }, { "count": 0.0, "time": "2020-05-03" }, {
            "count": 0.0,
            "time": "2020-05-02"
        }, { "count": 0.0, "time": "2020-05-01" }, { "count": 0.0, "time": "2020-04-30" }, {
            "count": 0.0,
            "time": "2020-04-29"
        }, { "count": 0.0, "time": "2020-04-28" }, { "count": 0.0, "time": "2020-04-26" }, {
            "count": 0.0,
            "time": "2020-04-25"
        }, { "count": 0.0, "time": "2020-04-24" }]
    }],
    "display": null
})

module.exports = {
    [`POST /mock/indexPanels`](req, res) {
        res.json(indexPanels)
    },
    [`POST /mock/getBoxData`](req, res) {
        res.json(getBoxData)
    },
    [`POST /mock/batteryStateData`](req, res) {
        res.json(batteryStateData)
    },
    [`POST /mock/batteryStateList`](req, res) {
        res.json(batteryStateList)
    },
    [`POST /mock/batteryProvinceData`](req, res) {
        res.json(batteryProvinceData)
    },
    [`POST /mock/batteryCityData`](req, res) {
        res.json(batteryCityData)
    },
    [`POST /mock/batteryCityList`](req, res) {
        res.json(batteryCityList)
    },
    [`POST /mock/cabinetCityData`](req, res) {
        res.json(cabinetCityData)
    },
    [`POST /mock/cabinetCityList`](req, res) {
        res.json(cabinetCityList)
    },
    [`POST /mock/depreciation`](req, res) {
        res.json(depreciation)
    },
    [`POST /mock/faultBatteryData`](req, res) {
        res.json(faultBatteryData)
    }
}

/**
 indexPanels: "/dms/stat/StatBatteryData/index/data", // 首页面板数据
 getBoxData: "/dms/stat/StatBatteryData/boxData", // 下拉框数据
 batteryStateData: "/dms/stat/StatBatteryData/batteryState/data", // 电池状态分布扇形图
 batteryStateList: "/dms/stat/StatBatteryData/batteryState/list", // 电池状态分布列表
 batteryProvinceData: "/dms/stat/StatBatteryData/battery/province/list", // 电池地理分布图(省)
 batteryCityData: "/dms/stat/StatBatteryData/battery/list", // 电池地理分布图(视)
 batteryCityList: "/dms/stat/StatBatteryData/battery/list", // 电池地理分布列表
 cabinetCityData: "/dms/stat/StatBatteryData/cabinet/data", // 电柜地理分布图
 cabinetCityList: "/dms/stat/StatBatteryData/cabinet/list", // 电柜地理分布列表
 depreciation: "/dms/stat/StatBatteryData/depreciation/data", // 电池折旧分布
 faultBatteryData: "/dms/stat/StatBatteryData/fault/trend/data" // 故障电池趋势图
 */
