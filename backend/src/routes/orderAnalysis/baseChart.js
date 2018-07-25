/**
 * 订单分析图表,自封装fliter和请求
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import { ComposedChart, Line, CartesianGrid, XAxis, YAxis, Legend, Tooltip, BarChart, Bar } from 'recharts';
import { message } from 'antd';
import { getOrderAnalysis } from '../../services/analysis';
import { isSuccess } from '../../configs/error';
import NoData from '../../components/charts/noData';

const styles = {
	label: {
		marginBottom: '1em'
	},
	y: { top: 10 }
};

const colors = ['#90CAF9', '#80CBC4', '#BCAAA4', '#9FA8DA', '#A5D6A7', '#FFE082', '#607D8B', '#B0BEC5', '#C5E1A5', '#FFCC80'];

class BaseChart extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: props.queryData,
			width: 0,
			data: props.defaultData || []
		};
	}

	componentWillMount() {
		if (!this.state.data.length) this.query();
	}

	componentWillReceiveProps(nextProps) {
		this.setState({ queryData: nextProps.queryData });
	}

	componentDidUpdate(prevProps, prevState) {
		if (!_.isEqual(prevState.queryData, this.state.queryData)) {
			this.query();
		}
	}

	async query() {
		// 请求数据
		const { queryData } = this.state;
		const { dataChange } = this.props;
		const res = await getOrderAnalysis(this.filterData(queryData));
		if (isSuccess(res)) {
			this.setState({ data: res.data });
			if (dataChange) dataChange(res.data);
		} else {
			message.error(res.message);
		}
	}

	filterData(obj) {
		const data = {};
		for (const k in obj) {
			obj[k] ? data[k] = obj[k] : null;
		}
		if (data.productId === '0') delete data.productId;
		return data;
	}

	refReady = d => {
		d ? this.setState({ width: d.offsetWidth }) : null;
	}

	formatter = (value, name) => {
		const { unit } = this.props;
		return name.includes('增长率') ? `${value}%` : `${value}${unit}`;
	}

	render() {
		const { width, data } = this.state;
		const { title, percentKey } = this.props;
		return (
			<div className="chart">
				<div className="chartTitle">{title}</div>
				<div ref={this.refReady}>
					{
						data && data.length ? (
							<ComposedChart width={width} height={400} data={data} >
								<Legend verticalAlign="top" height={36} />
								<CartesianGrid stroke="#ccc" vertical={false} />
								<XAxis dataKey="name" />
								<Tooltip formatter={this.formatter} />
								<Bar dataKey={title} fill={colors[0]} yAxisId="bar" />
								<YAxis width={40} yAxisId="bar" padding={styles.y} label={title} />
								<Line type="monotone" dataKey={percentKey} stroke="#4CAF50" yAxisId="line" />
								<YAxis width={40} yAxisId="line" padding={styles.y} label="增长率" orientation="right" />
							</ComposedChart>
						) : <NoData />
					}
				</div>
			</div>
		);
	}
}

BaseChart.propTypes = {

};

export default BaseChart;
