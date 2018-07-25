import React from 'react';
import PropTypes from 'prop-types';
import { userRankAnalysis } from '../../../services/analysis';
import RankingChart from '../../../components/charts/rankingChart';
import BaseChart from './baseChart';

class UserRank extends BaseChart {
	pretreatment(data) {
		data.forEach(d => {
			d.name = d.province;
			d.value = d.count;
		});
		return data;
	}

	queryData(queryData) {
		return userRankAnalysis(queryData);
	}

	render() {
		const { data } = this.state;
		const { chart: { height } } = this.context.theme;
		return (
			<div className="z-depth-1 chart">
				<div className="chartTitle">用户地区分布排行</div>
				<div style={{ height }}>
					<RankingChart data={data} />
				</div>
			</div>
		);
	}
}


UserRank.contextTypes = {
	theme: PropTypes.object
};

export default UserRank;
