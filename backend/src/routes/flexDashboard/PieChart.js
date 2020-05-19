/**
 * 饼图
 */
import React, { Component } from 'react'
import { Spin } from 'antd'
import Echart from '../../components/charts/echart'
import NoData from '../../components/charts/noData'

class FaultTypeBarChart extends Component {
    state = {
        chartVal: 30,
        isQuerying: false
    }

    option = (args) => {
        console.log(args)
        return {
            tooltip: {
                trigger: 'item',
                formatter: "{b} ({d}%)"
            },
            legend: {
                type: 'scroll',
                orient: 'vertical',
                right: 0,
                top: 20,
                bottom: 20,
                data: args.legendData,
                selected: args.selected
            },
            series: [
                {
                    // name: '姓名',
                    type: 'pie',
                    radius: '50%',
                    center: ['45%', '50%'],
                    data: args.seriesData,
                    itemStyle: {
                        emphasis: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        }
                    }
                }
            ]
        }
    }

    render() {
        const { data, loading } = this.props
        const style = { height: '400px' }
        let option = null
        if (data && data.legendData && data.seriesData && data.selected) {
            option = this.option(data)
        }
        return (
            <div style={style}>
                <Spin spinning={loading}>
                    {
                        option ?
                            <Echart option={option} style={style}/> :
                            loading ? null :
                                <NoData/>
                    }
                </Spin>
            </div>

        )
    }
}

export default FaultTypeBarChart