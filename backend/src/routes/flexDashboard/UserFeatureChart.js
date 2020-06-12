import React from 'react'
import { Tabs, Spin } from 'antd'
import { Echart } from '@c/charts'
import classes from './index.less'
import classNames from 'classnames'

const TabPane = Tabs.TabPane;

class UserFeatureChart extends React.Component {
    createOption(data) {
        return {
            title: {
                text: '用户特征'
            },
            tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b} : {c} ({d}%)'
            },
            legend: {
                orient: 'vertical',
                top: '70%',
                data: data.map(({title}) => title)
            },
            series: [
                {
                    name: '访问来源',
                    type: 'pie',
                    radius: '55%',
                    center: ['50%', '40%'],
                    data: data.map(({data, title}) => ({name: title, value: data})),
                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        }
                    }
                }
            ]
        }
    }
    state = {
        index: '1'
    }
    setIndex (index) {
        this.setState({ index })
    }
    render() {
        const { loading, data } = this.props
        const { index } = this.state
        return (
            <div style={{ height: '100%' }} ref={echartsBox => this.echartsBox = echartsBox} className={classes.user_feature}>
                <Spin spinning={loading} style={{ height: '100%' }}>
                    {
                        data.length && <Tabs tabPosition='bottom' tabBarStyle={{border: 'none'}} type='line' onChange={index => this.setState({ index })}>
                            <TabPane tab={<div className={classNames(classes.tag, index === '1' ? classes.active : '')}></div>} key='1'>
                                <Echart option={this.createOption(data[0])} style={{ height: this.echartsBox.offsetHeight - 100 }} />
                            </TabPane>
                            <TabPane tab={<div className={classNames(classes.tag, index === '2' ? classes.active : '')}></div>} key='2' onChange={index => this.setState({ index })}>
                                <Echart option={this.createOption(data[1])} style={{ height: this.echartsBox.offsetHeight - 100 }} />
                            </TabPane>
                            <TabPane tab={<div className={classNames(classes.tag, index === '3' ? classes.active : '')}></div>} key='3' onChange={index => this.setState({ index })}>
                                <Echart option={this.createOption(data[2])} style={{ height: this.echartsBox.offsetHeight - 100 }} />
                            </TabPane>
                        </Tabs>
                    }
                </Spin>
            </div>

        )
    }
}

export default UserFeatureChart