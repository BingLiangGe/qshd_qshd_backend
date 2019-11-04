/**
 * 双十一活动
 * @type {number[]}
 */
const Mock = require('mockjs')

const data = Mock.mock([
    {
        'id|+1': 2008,
        'Clothes|200-500': 1,
        'Food|180-400': 1,
        'Electronics|300-550': 1
    }
])

const result = {
    asc: false,
    condition: null,
    current: 1,
    limit: 2147483647,
    offset: 0,
    offsetCurrent: 0,
    openSort: true,
    optimizeCount: false,
    orderByField: "utime",
    pages: 0,
    records: data,
    searchCount: true,
    size: 20,
    total: data.length
}

module.exports = {
    [`POST /doubleElevenActivities/page/list`](req, res) {
        res.json({ code: 200, data: result, display: null, message: "本次请求成功!" })
    }
}