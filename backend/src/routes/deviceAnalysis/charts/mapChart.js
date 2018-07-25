/**
 * 设备地区分布地图
 */
import React from 'react';
import _ from 'lodash';
import PropTypes from 'prop-types';
import { getDeviceDitribution } from '../../../services/analysis';
import { MapChart } from '../../../components/charts';
import BaseChart from '../../userAnalysis/charts/baseChart';

class MyMapChart extends BaseChart {

	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {
				productId: props.productId
			},
			data: []
		};
	}

	componentWillReceiveProps(nextProps) {
		this.setState({
			queryData: {
				productId: nextProps.productId
			}
		});
	}

	componentDidUpdate(prevProps, prevState) {
		if (!_.isEqual(prevState.queryData, this.state.queryData)) {
			this.query();
		}
	}

	pretreatment(data) {
		data.forEach(d => {
			d.name = d.province;
			d.value = d.count;
		});
		return data;
	}

	queryData(queryData) {
		return getDeviceDitribution(queryData);
	}

	render() {
		const { width, data } = this.state;
		const { chart: { height } } = this.context.theme;
		const max = data.reduce((p, v) => p > v.count ? p : v.count, 0);
		return (
			<div className="chart">
				<div className="chartTitle">设备地区分布</div>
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

