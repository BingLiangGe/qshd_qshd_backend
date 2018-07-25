/**
 * 设备订单率趋势
 */
import BaseLineChart from '../../userAnalysis/charts/baseLineChart';
import { usePercentTrendAnalysis } from '../../../services/analysis';

class UsePercentTrendLine extends BaseLineChart {
	constructor(props, context) {
		super(props, context);
		this.state.queryData.productId = props.productId;
		this.dataKey = '订单率';
		this.title = '设备订单率趋势';
	}

	componentWillReceiveProps(nextProps) {
		this.setState({
			queryData: { ...this.state.queryData, productId: nextProps.productId }
		});
	}

	queryData(queryData) {
		return usePercentTrendAnalysis(queryData);
	}
}

export default UsePercentTrendLine;
