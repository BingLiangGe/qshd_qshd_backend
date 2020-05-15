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
                data: args.legendData
            },
            toolbox: {
                feature: {
                    dataZoom: {
                        yAxisIndex: 'none'
                    },
                    restore: {},
                    saveAsImage: {}
                }
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'line',
                    label: {
                        backgroundColor: '#6a7985'
                    }
                },
                position: function (pt) {
                    return [pt[0], '10%']
                },
                confine: true,
                textStyle: {
                    fontSize: 11
                },
                formatter: function (params, ticket, callback) {
                    const nodeName = new Set()
                    let nodeItem = ""

                    params.forEach((item) => {
                        nodeName.add(item.name)
                        if (!item.axisIndex) {
                            const preVal = params.find(_ => item.axisIndex !== _.axisIndex && item.seriesName === _.seriesName)
                            const val = (item.value / preVal.value).toFixed(2) + "%"
                            nodeItem += `<br />${item.marker}${item.seriesName}: ${val}`
                        }
                    })
                    return Array.from(nodeName).join(" vs ") + nodeItem
                }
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
                data: args.xAxisData,
                boundaryGap: false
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
            dataZoom: [
                {
                    type: 'inside',
                    start: 0,
                    end: 25
                },
                {
                    start: 0,
                    end: 25,
                    handleIcon: 'M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4v1.3h1.3v-1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7V23h6.6V24.4z M13.3,19.6H6.7v-1.4h6.6V19.6z',
                    handleSize: '80%',
                    xAxisIndex: [0, 1],
                    handleStyle: {
                        color: '#fff',
                        shadowBlur: 3,
                        shadowColor: 'rgba(0, 0, 0, 0.6)',
                        shadowOffsetX: 2,
                        shadowOffsetY: 2
                    }
                }
            ],
            series: [...args.seriesData, ...args.seriesDataPre]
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
        if (data && data.legendData && data.seriesData) {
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

