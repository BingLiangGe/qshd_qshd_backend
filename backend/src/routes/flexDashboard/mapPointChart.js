/**
 * @Description: echarts集合高德地图散点图
 * @author pdl
 * @date 2020/5/8
*/

import React, { Component } from 'react'
import { Spin } from 'antd'
import Echart from '../../components/charts/echart'
import NoData from '../../components/charts/noData'
import mapOnLoad, { isMapOnLoad } from '../../utils/map'
import { randomStr } from '../../utils/util'

require('echarts-amap')


class FaultTypeBarChart extends Component {
    constructor(props) {
        super(props)
        this.state = {
            value: [113.32058, 23.162637],
            mapInited: false
        }
        this.key = randomStr()
    }

    componentDidMount() {
        mapOnLoad(this.init)
    }


    init = () => {
        this.setState({ mapInited: true })
    }

    option = (args) => {
        return {
            tooltip: {
                trigger: 'item',
                formatter: (params, ticket, callback) => {
                    const data = params.data
                    let nodeItem = `<b>${data.name}</b><br/> ${params.marker}电池数: ${data.batterys || 0}`
                    return nodeItem

                }
            },
            amap: {
                center: [113.32058, 23.162637],
                zoom: 7,
                resizeEnable: true,
                lang: 'zh_en'

            },
            series: [{
                type: 'scatter',
                coordinateSystem: 'amap',
                symbolSize: function (val) {
                    return val[2] * 2
                },
                itemStyle: {
                    normal: {
                        color: '#465cf4'
                    }
                },
                data: args
            }]
        }
    }

    render() {
        const { data, loading } = this.props
        const { mapInited } = this.state
        const style = { height: '100%' }
        let option = null
        if (data) {
            option = this.option(data)
        }
        return (
            <div style={style} ref={echartsBox => this.echartsBox = echartsBox}>
                <Spin spinning={loading} style={style}>
                    <div id={this.key}>
                        {
                            mapInited && option ?
                                <Echart option={option} style={{height: this.echartsBox.offsetHeight}}/> :
                                null
                        }
                    </div>
                </Spin>
            </div>

        )
    }
}

export default FaultTypeBarChart

