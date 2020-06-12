/**
 * @Description: 对比折线图
 * @author pdl
 * @date 2020/5/8
 */

import React, { Component } from 'react'
import moment from 'moment'
import { Spin } from 'antd'
import Echart from '../../components/charts/echart'
import NoData from '../../components/charts/noData'
import { addCommaToThousands } from "@/utils/util"

class FaultTypeBarChart extends Component {
    state = {}

    option = (args) => {
        return {
            legend: {
                data: ['在押用户', '在租用户', '流失用户']
            },
            tooltip: {
                trigger: 'axis'
            },
            xAxis: [{
                type: 'category',
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#6173A3'
                    }
                },
                axisLabel: {
                    interval: 0,
                    textStyle: {
                        color: '#9ea7c4',
                        fontSize: 14
                    }
                },
                axisTick: {
                    show: false
                },
                data: args.list.map(({ time }) => new Date(time).getDate()).reverse(),
                boundaryGap: false,
                axisPointer: {
                    label: {
                        formatter: params => {
                            const index = params.seriesData[0].dataIndex
                            const { time, timeCompare } = args.list[index]
                            return `${time} vs ${timeCompare}`
                        }
                    }
                }
            },
            {
                type: 'category',
                show: false,
                data: args.xAxisDataPre,
                boundaryGap: false
            }
            ],
            yAxis: [{
                axisTick: {
                    show: false
                },
                splitLine: {
                    show: false
                },
                axisLabel: {
                    textStyle: {
                        color: '#9ea7c4',
                        fontSize: 14
                    }
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: '#6173A3'
                    }
                }
            }],
            series: [
                {
                    name: '在押用户',
                    type: 'line',
                    symbol: 'arrow',
                    data: args.list.map(item => item.userDepositCount).reverse()
                },
                {
                    name: '在租用户',
                    type: 'line',
                    symbol: 'arrow',
                    data: args.list.map(item => item.userTimepackCount).reverse()
                },
                {
                    name: '流失用户',
                    type: 'line',
                    symbol: 'arrow',
                    data: args.list.map(item => item.userLossCount).reverse()
                },
            ]
        }
    }

    datazoom = (e) => {
        if (e.type === "datazoom") {
            const isZoom = (e.end && e.end === 100) || (e.batch instanceof Array && e.batch.length && e.batch[0].end === 100)
            if (isZoom) {
                const { queryApiName, data, dispatch, queryData } = this.props
                const endTime = moment(data.xAxisData[data.xAxisData.length - 1]).format("YYYY-MM-DD HH:mm:ss")
                const beginTime = moment(endTime).add(-30, "days").format("YYYY-MM-DD HH:mm:ss")
                if (moment(beginTime).valueOf() > moment(queryData.beginTime).add(-30, "days").valueOf()) return
                dispatch({
                    type: queryApiName,
                    payload: {
                        beginTime,
                        endTime
                    }
                })
            }
        }
    }

    render() {
        const { data, loading } = this.props
        const style = { height: '400px' }
        let option = null
        if (data) {
            option = this.option(data)
        }
        return (
            <div style={style}>
                <Spin spinning={loading} style={style}>
                    {
                        option ?
                            <Echart option={option} style={style} onEvents={{
                                datazoom: this.datazoom
                            }} /> :
                            loading ? null :
                                <NoData />
                    }
                </Spin>
            </div>

        )
    }
}

export default FaultTypeBarChart

