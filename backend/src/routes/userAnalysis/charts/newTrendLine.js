/**
 * 新增用户趋势图
 */
import BaseLineChart from './baseLineChart';
import { newTrendAnalysis } from '../../../services/analysis';

class NewTrendAnalysis extends BaseLineChart {
	title = '新增用户趋势'

	async queryData(queryData) {
		return newTrendAnalysis(queryData);
	}
}

export default NewTrendAnalysis;
