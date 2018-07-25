/**
 * 用户性别分布
 */
import React from 'react';
import PropTypes from 'prop-types';
import { userSexAnalysis } from '../../../services/analysis';
import Echart from '../../../components/charts/echart';
import NoData from '../../../components/charts/noData';
import BaseChart from './baseChart';

class UserSexAnalysis extends BaseChart {
	option = {
		title: {
			text: '用户性别分布',
			x: 'center'
		},
		tooltip: {
			trigger: 'item',
			formatter: '{b} : {c} ({d}%)'
		},
		legend: {
			orient: 'vertical',
			left: 'left',
			data: []
		},
		series: [
			{
				name: '访问来源',
				type: 'pie',
				radius: '55%',
				center: ['50%', '60%'],
				data: [],
				itemStyle: {
					emphasis: {
						shadowBlur: 10,
						shadowOffsetX: 0,
						shadowColor: 'rgba(0, 0, 0, 0.5)'
					}
				}
			}
		]
	};

	pretreatment(data) {
		const tem = Object.keys(data).map(k => {
			return {
				value: data[k],
				name: k === 'male' ? '男' : '女'
			};
		}).filter(d => d.value);
		this.option.series[0].data = tem;
		this.option.legend.data = tem.map(d => d.name);
		this.option = { ...this.option };
		return data;
	}

	queryData(queryData) {
		return userSexAnalysis(queryData);
	}

	render() {
		const { width } = this.state;
		const { chart: { height } } = this.context.theme;
		const style = { width: `${width}px`, height };
		return (
			<div className="chart">
				<div className="chartTitle">用户性别占比</div>
				<div ref={this.refReady}>{
					this.option.series[0].data && this.option.series[0].data.length
					? <Echart option={this.option} style={style} />
					: <NoData />
				}</div>
			</div>
		);
	}
}

UserSexAnalysis.contextTypes = {
	theme: PropTypes.object
};

export default UserSexAnalysis;
