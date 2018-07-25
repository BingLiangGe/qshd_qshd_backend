/**
 * 活跃用户趋势图
 */
import BaseLineChart from './baseLineChart';
import { alarmAnalysis } from '../../../services/analysis';

class ActiveTrendAnalysis extends BaseLineChart {
	title = '报警设备数趋势'

	componentWillReceiveProps(nextProps) {
		this.setState({
			queryData: { ...this.state.queryData, productId: nextProps.productId }
		});
	}

	queryData(queryData) {
		return alarmAnalysis(queryData);
	}
}

export default ActiveTrendAnalysis;
