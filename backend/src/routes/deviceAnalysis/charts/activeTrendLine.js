/**
 * 设备活跃趋势
 */
import BaseLineChart from '../../userAnalysis/charts/baseLineChart';
import { deviceActiveTrendAnalysis } from '../../../services/analysis';

class ActiveTrendAnalysis extends BaseLineChart {
	constructor(props, context) {
		super(props, context);
		this.state.queryData.productId = props.productId;
		this.dataKey = '设备数';
		this.title = '设备活跃趋势';
	}

	componentWillReceiveProps(nextProps) {
		this.setState({
			queryData: { ...this.state.queryData, productId: nextProps.productId }
		});
	}

	queryData(queryData) {
		return deviceActiveTrendAnalysis(queryData);
	}
}

export default ActiveTrendAnalysis;
