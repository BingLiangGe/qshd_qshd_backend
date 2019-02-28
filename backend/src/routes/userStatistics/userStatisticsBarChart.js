/**
 * 用户运营数据柱状图
 */
import React, { Component } from 'react';
import _ from 'lodash';
import moment from 'moment';
import { Radio, Spin } from 'antd';
import Echart from '../../components/charts/echart';
import NoData from '../../components/charts/noData';
import { getRentUser, api } from '../../services/userStatistics';
import { isSuccess } from '../../configs/error';

class FaultTypeBarChart extends Component {
    state = {
        data: {},
        chartVal: 30,
        isQuerying: false,
    }

    componentDidMount() {
        this.query();
    }

    // componentDidUpdate(prevProps) {
    //     if (!_.isEqual(prevProps.queryData, this.props.queryData)) {
    //         this.query();
    //     }
    // }

    async query() {
        this.setState({ isQuerying: true })
        const { chartVal } = this.state
        const { queryData } = this.props;
        const res = await getRentUser({
            ...queryData,
            fromDate: moment().subtract(chartVal, 'days').format('YYYY-MM-DD'),
            toDate: moment().subtract(1, 'days').format('YYYY-MM-DD'),
        });
        let xAxisData = []
        let newSeries = []
        let citysArr = []
        let SelectCitys = {}
        if (isSuccess(res)) {
            res.data.map(d => {
                const cityMap = d.map
                Object.keys(cityMap).forEach(val => {
                    if (!newSeries.length || !newSeries.find(_ => {
                        return _.name === val
                    })) {
                        citysArr.push(val)
                        newSeries.push({
                            name: val,
                            type: 'bar',
                            stack: '城市',
                            data: []
                        })
                    }
                })
                xAxisData.push(d.timeStr)
            })
            citysArr.forEach((cityItem, cityIndex) => {
                newSeries[cityIndex].data = new Array(xAxisData.length).fill(0)
                res.data.map((d, idx) => {
                    const cityMap = d.map
                    Object.keys(cityMap).forEach(val => {
                        if (cityItem === val) {
                            newSeries[cityIndex].data[idx] = cityMap[val]
                        }
                    })

                })
                if(cityItem === "深圳市" || cityItem === "广州市" || cityItem === "东莞市" || cityItem === "佛山市" ) {
                    SelectCitys[cityItem] = true
                }else {
                    SelectCitys[cityItem] = false
                }
            })
            this.option.legend.data = citysArr
            this.option.legend.selected = SelectCitys
            this.option.series = newSeries
            this.option.xAxis[0].data = xAxisData
            this.setState({ data: res.data });
        }
        this.setState({ isQuerying: false })
    }

    option = {
        title: {
            text: `近${this.state.chartVal}天总租金用户数`,
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {            // 坐标轴指示器，坐标轴触发有效
                type: 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
            },
            formatter: (params, ticket, callback) => {
                const { data } = this.state
                let itemStr = ""
                let rentUserTotal = 0
                for (let i = 0; i < data.length; i++) {
                    if (data[i].timeStr === params[0].name) {
                        rentUserTotal = data[i].rentUserTotal
                        break
                    }
                }
                itemStr += `<div>
                        <div>${params[0].name}</div>
                        <div>总数: ${rentUserTotal}</div>`
                params.forEach((item, index) => {
                    itemStr += `<div>
                        ${item.marker}${item.seriesName}: ${item.value}
                    </div>`
                })
                itemStr += `</div>`
                return itemStr
            }
        },
        legend: {
            data: [],
            selected: {},
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                data: []
            }
        ],
        yAxis: [
            {
                type: 'value'
            }
        ],
        series: [
            // {
            //     name: '直接访问',
            //     type: 'bar',
            //     stack: '城市',
            //     data: [320, 332, 301, 334, 390, 330, 320]
            // },
        ]
    };

    changeChart = (e) => {
        this.setState({ chartVal: e.target.value }, () => {
            this.option.title.text = `近${this.state.chartVal}天总租金用户数`
            this.query()
        })
    }

    render() {
        const { data, chartVal, isQuerying } = this.state;
        const { loading } = this.props;
        const style = { height: '400px' };
        return (
            <div style={{ ...style, ...{ marginBottom: "60px" } }}>
                <Spin spinning={isQuerying}>
                    <Radio.Group value={chartVal} onChange={this.changeChart} style={{ marginBottom: "20px" }}>
                        <Radio.Button value={7}>7天</Radio.Button>
                        <Radio.Button value={15}>15天</Radio.Button>
                        <Radio.Button value={30}>30天</Radio.Button>
                    </Radio.Group>

                    {data.length ? <Echart option={this.option} style={style} /> : isQuerying ? null : <NoData />}
                </Spin>
            </div>

        )
    }
}

export default FaultTypeBarChart;

