import React from 'react'
import { Spin } from 'antd'
import { Echart } from '@c/charts'
import moment from 'moment'

const week = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

class WorkOrderChart extends React.Component {
    createOption = (data) => {
        return {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'cross',
                    label: {
                        backgroundColor: '#6a7985'
                    }
                }
            },
            legend: {
                data: data[0].dateList.map(({ dateName }) => dateName)
            },
            // toolbox: {
            //     feature: {
            //         saveAsImage: {}
            //     }
            // },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: [
                {
                    type: 'category',
                    boundaryGap: false,
                    data: data.map(({time}) => week[+moment(time).format('d')]).reverse()
                }
            ],
            yAxis: [
                {
                    type: 'value'
                }
            ],
            series: data[0].dateList.map((item, index) => ({
                name: item.dateName,
                type: 'line',
                stack: '总量',
                areaStyle: {},
                data: data.map(({ dateList }) => dateList[index].dateCount)
            })).reverse()
        }
    }
    render() {
        const { loading, data } = this.props
        let option
        if (data) {
            option = this.createOption(data)
        }
        return (
            <div style={{ height: '100%' }} ref={echartsBox => this.echartsBox = echartsBox}>
                <Spin spinning={loading} style={{ height: '100%' }}>
                    {
                        !loading && <Echart option={option} style={{ height: this.echartsBox ? this.echartsBox.offsetHeight : 0 }}/>
                    }
                </Spin>
            </div>
        )
    }
}

export default WorkOrderChart