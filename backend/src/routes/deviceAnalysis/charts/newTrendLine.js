/**
 * 新增上线趋势图
 */
import BaseLineChart from '../../userAnalysis/charts/baseLineChart';
import { newActivatedTrendAnalysis } from '../../../services/analysis';

class NewTrendAnalysis extends BaseLineChart {
	constructor(props, context) {
		super(props, context);
		this.state.queryData.productId = props.productId;
		this.dataKey = '设备数';
		this.title = '新增设备上线趋势';
	}

	componentWillReceiveProps(nextProps) {
		this.setState({
			queryData: { ...this.state.queryData, productId: nextProps.productId }
		});
	}

	async queryData(queryData) {
		return newActivatedTrendAnalysis(queryData);
	}
}

export default NewTrendAnalysis;
