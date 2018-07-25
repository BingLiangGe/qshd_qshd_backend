/**
 * 活跃用户趋势图
 */
import BaseLineChart from './baseLineChart';
import { activeTrendAnalysis } from '../../../services/analysis';

class ActiveTrendAnalysis extends BaseLineChart {
	title = '活跃用户趋势'

	queryData(queryData) {
		return activeTrendAnalysis(queryData);
	}
}

export default ActiveTrendAnalysis;
