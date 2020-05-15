import React from 'react'
import { Spin } from 'antd'
import { Echart } from '@c/charts'

class UserFeatureChart extends React.Component {
    option = {
        legend: {
            icon: 'react',
            orient: 'vertical',
            width: '100%',
            top: '30%',
        },
        tooltip: {
            trigger: 'axis',
            showContent: false
        },
        dataset: {
            source: [
                ['product', '2012', '2013', '2014', '2015', '2016', '2017'],
                ['Matcha Latte', 41.1, 30.4, 65.1, 53.3, 83.8, 98.7],
                ['Milk Tea', 86.5, 92.1, 85.7, 83.1, 73.4, 55.1],
                ['Cheese Cocoa', 24.1, 67.2, 79.5, 86.4, 65.2, 82.5],
                ['Walnut Brownie', 55.2, 67.1, 69.2, 72.4, 53.9, 39.1]
            ]
        },
        xAxis: {type: 'category'},
        yAxis: {gridIndex: 0},
        grid: {top: '55%'},
        series: [
            {type: 'line', smooth: true, seriesLayoutBy: 'row'},
            {type: 'line', smooth: true, seriesLayoutBy: 'row'},
            {type: 'line', smooth: true, seriesLayoutBy: 'row'},
            {type: 'line', smooth: true, seriesLayoutBy: 'row'},
            {
                type: 'pie',
                id: 'pie',
                radius: '30%',
                center: ['50%', '12%'],
                encode: {
                    itemName: 'product',
                    value: '2012',
                    tooltip: '2012'
                }
            }
        ]
    };
    state = {
        loading: true
    }
    componentDidMount() {
        this.setState({loading: false})
    }
    render() {
        const style = { height: '100%'}
        const { loading } = this.state
        // console.log(loading)
        return (
            <div style={style} ref={echartsBox => this.echartsBox = echartsBox}>
                {!loading && <Spin spinning={loading} style={style}>
                    <Echart option={this.option} style={{height: this.echartsBox.offsetHeight}}/>
                </Spin>}
                {/* <div ref={this.refReady} {...props} style={sty}/> */}
            </div>

        )
    }
}

export default UserFeatureChart