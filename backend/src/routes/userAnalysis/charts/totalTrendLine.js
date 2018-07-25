/**
 * 新增用户趋势图
 */
import BaseLineChart from './baseLineChart';
import { totalTrendAnalysis } from '../../../services/analysis';

class TotalTrendAnalysis extends BaseLineChart {
	title = '用户总数趋势'

	queryData(queryData) {
		return totalTrendAnalysis(queryData);
	}
}

export default TotalTrendAnalysis;
