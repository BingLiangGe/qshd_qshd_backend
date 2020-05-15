import React from 'react'
import { Spin } from 'antd'
import { Echart } from '@c/charts'

class AssertChart extends React.Component {
    option = {
        title: {
            text: '同名数量统计',
            subtext: '纯属虚构',
            left: 'center'
        },
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b} : {c} ({d}%)'
        },
        legend: {
            type: 'scroll',
            orient: 'vertical',
            right: 10,
            top: 20,
            bottom: 20,
            // data: data.legendData,
    
            // selected: data.selected
        },
        series: [
            {
                name: '姓名',
                type: 'pie',
                radius: '55%',
                center: ['40%', '50%'],
                data: data.seriesData,
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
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

export default AssertChart