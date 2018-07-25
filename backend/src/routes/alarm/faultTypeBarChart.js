/**
 * 售后类型柱状图
 */
import React, { Component } from 'react';
import _ from 'lodash';
import moment from 'moment';
import Echart from '../../components/charts/echart';
import NoData from '../../components/charts/noData';
import { statFaultAlertType } from '../../services/analysis';
import { isSuccess } from '../../configs/error';

class FaultTypeBarChart extends Component {
	state = {
		data: {}
	}

	componentDidMount() {
		this.query();
	}

	componentDidUpdate(prevProps) {
		if (!_.isEqual(prevProps.queryData, this.props.queryData)) {
			this.query();
		}
	}

	async query() {
		const { queryData } = this.props;
		const res = await statFaultAlertType({
			...queryData,
			fromDate: moment().subtract(30, 'days').format('YYYY-MM-DD'),
			toDate: moment().format('YYYY-MM-DD')
		});
		if (isSuccess(res)) {
			this.option.xAxis[0].data = res.data.map(d => {
				this.option.series[0].data.push(d.count);
				return d.remark;
			});
			this.setState({ data: res.data });
		}
	}

	option = {
		title: {
			text: '售后类型'
		},
		color: ['#3398DB'],
		tooltip: {
			trigger: 'axis',
			axisPointer: {            // 坐标轴指示器，坐标轴触发有效
				type: 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
			}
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
				data: [],
				axisTick: {
					alignWithLabel: true
				}
			}
		],
		yAxis: [
			{
				type: 'value'
			}
		],
		series: [
			{
				name: '占比',
				type: 'bar',
				barWidth: '60%',
				data: []
			}
		]
	};
	render() {
		const { data } = this.state;
		const style = { height: '400px' };
		return data.length ? <Echart option={this.option} style={style} /> : <NoData />;
	}
}

export default FaultTypeBarChart;

