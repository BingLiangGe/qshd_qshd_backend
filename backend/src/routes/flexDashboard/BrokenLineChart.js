/**
 * @Description: 折线图
 * @author pdl
 * @date 2020/5/8
*/

import React, { Component } from 'react'
import moment from 'moment'
import { Spin } from 'antd'
import Echart from '../../components/charts/echart'
import NoData from '../../components/charts/noData'

class FaultTypeBarChart extends Component {
    state = {}

    option = (args) => {
        return {
            tooltip: {
                trigger: 'axis',
                // position: function (pt) {
                //     return [pt[0], '10%']
                // }
            },
            // toolbox: {
            //     feature: {
            //         dataZoom: {
            //             yAxisIndex: 'none'
            //         },
            //         restore: {},
            //         saveAsImage: {}
            //     }
            // },
            xAxis: {
                type: 'category',
                boundaryGap: false,
                data: args.list.map(({time}) => new Date(time).getDate()).reverse(),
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
            yAxis: {
                type: 'value',
                boundaryGap: [0, '100%']
            },
            // dataZoom: [
            //     {
            //         type: 'inside',
            //         start: 0,
            //         end: 10
            //     }, {
            //         start: 0,
            //         end: 10,
            //         handleIcon: 'M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4v1.3h1.3v-1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7V23h6.6V24.4z M13.3,19.6H6.7v-1.4h6.6V19.6z',
            //         handleSize: '80%',
            //         handleStyle: {
            //             color: '#fff',
            //             shadowBlur: 3,
            //             shadowColor: 'rgba(0, 0, 0, 0.6)',
            //             shadowOffsetX: 2,
            //             shadowOffsetY: 2
            //         }
            //     }
            // ],
            series: [
                {
                    name: '订单数',
                    type: 'line',
                    symbol: 'arrow',
                    data: args.list.map(item => item.orderCount).reverse()
                },
                {
                    name: '订单比',
                    type: 'line',
                    symbol: 'arrow',
                    data: args.list.map(item => item.orderCountRatio).reverse()
                },
                {
                    name: '周期',
                    type: 'line',
                    symbol: 'arrow',
                    data: args.list.map(item => `${item.time} vs ${item.timeCompare}`).reverse()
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
                            }}/> :
                            loading ? null :
                                <NoData/>
                    }
                </Spin>
            </div>

        )
    }
}

export default FaultTypeBarChart

