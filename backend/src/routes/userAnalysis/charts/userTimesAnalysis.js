/**
 * 用户性别分布
 */
import React from 'react';
import PropTypes from 'prop-types';
import { userTimesAnalysis } from '../../../services/analysis';
import Echart from '../../../components/charts/echart';
import NoData from '../../../components/charts/noData';
import BaseChart from './baseChart';

const styles = {
	maim: {
		boxShadow: 'rgba(0, 0, 0, 0.3) 2px 2px 10px',
		borderRadius: '4px',
		padding: '1em'
	}
};

const times = {
	fiveSix: '5-6次',
	nineTen: '9-10次',
	oneTwo: '1-2次',
	sevenEight: '7-8次',
	tenMore: '10次以上',
	threeFour: '3-4次',
	zero: '0次'
};

class UserTimesAnalysis extends BaseChart {
	option = {
		title: {
			text: '使用次数占比',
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
				name: times[k]
			};
		}).filter(d => d.value);
		this.option.series[0].data = tem;
		this.option.legend.data = tem.map(d => d.name);
		this.option = { ...this.option };
		return data;
	}

	queryData(queryData) {
		return userTimesAnalysis(queryData);
	}

	render() {
		const { chart: { height } } = this.context.theme;
		const style = { height };
		return (
			<div className="chart">
				<div className="chartTitle">使用次数占比</div>
				<div ref={this.refReady}>{
					this.option.series[0].data && this.option.series[0].data.length
					? <Echart option={this.option} style={style} />
					: <NoData />
				}</div>
			</div>
		);
	}
}

UserTimesAnalysis.contextTypes = {
	theme: PropTypes.object
};


export default UserTimesAnalysis;
