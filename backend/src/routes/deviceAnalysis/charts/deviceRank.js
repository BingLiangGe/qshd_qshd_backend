import React from 'react';
import _ from 'lodash';
import PropTypes from 'prop-types';
import { getDeviceRank } from '../../../services/analysis';
import RankingChart from '../../../components/charts/rankingChart';
import BaseChart from '../../userAnalysis/charts/baseChart';

class DeviceRank extends BaseChart {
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
		let data = { ...queryData };
		if (!queryData.productId) {
			data = undefined;
		}
		return getDeviceRank(data);
	}

	render() {
		const { data } = this.state;
		const { chart: { height } } = this.context.theme;
		return (
			<div className="z-depth-1 chart">
				<div className="chartTitle">设备地区分布排行</div>
				<div style={{ height }}>
					<RankingChart data={data} />
				</div>
			</div>
		);
	}
}

DeviceRank.contextTypes = {
	theme: PropTypes.object
};

export default DeviceRank;
