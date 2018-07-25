/**
 * 用户分布地图
 */
import React from 'react';
import PropTypes from 'prop-types';
import { userDitributionAnalysis } from '../../../services/analysis';
import { MapChart } from '../../../components/charts';
import BaseChart from './baseChart';

class MyMapChart extends BaseChart {

	pretreatment(data) {
		data.forEach(d => {
			d.name = d.province;
			d.value = d.count;
		});
		return data;
	}

	queryData(queryData) {
		return userDitributionAnalysis(queryData);
	}

	render() {
		const { width, data } = this.state;
		const { chart: { height } } = this.context.theme;
		const max = data.reduce((p, v) => p > v.count ? p : v.count, 0);
		return (
			<div className="chart">
				<div className="chartTitle">用户地区分布</div>
				<div ref={this.refReady}>
					<MapChart data={data} max={max} min={0} height={height} width={width} />
				</div>
			</div>
		);
	}
}

MyMapChart.contextTypes = {
	theme: PropTypes.object
};

export default MyMapChart;

