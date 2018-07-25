/**
 * 新增用户趋势图
 */
import BaseLineChart from './baseLineChart';
import { faultAnalysis } from '../../../services/analysis';

class NewTrendAnalysis extends BaseLineChart {
	title = '故障设备数趋势'

	componentWillReceiveProps(nextProps) {
		this.setState({
			queryData: { ...this.state.queryData, productId: nextProps.productId }
		});
	}

	async queryData(queryData) {
		return faultAnalysis(queryData);
	}
}

export default NewTrendAnalysis;
