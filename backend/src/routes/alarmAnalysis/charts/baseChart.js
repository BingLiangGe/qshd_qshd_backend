/**
 * 订单分析图表,自封装fliter和请求
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import { ComposedChart } from 'recharts';
import { message } from 'antd';
import { isSuccess } from '../../../configs/error';

// const colors = ['#90CAF9', '#80CBC4', '#BCAAA4', '#9FA8DA', '#A5D6A7', '#FFE082', '#607D8B', '#B0BEC5', '#C5E1A5', '#FFCC80'];


class BaseChart extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: props.queryData,
			width: 0,
			data: []
		};
	}

	componentWillMount() {
		this.query();
	}

	async query() {
		// 请求数据
		const { queryData } = this.state;
		const res = await this.queryData(queryData);
		if (isSuccess(res)) {
			const data = this.pretreatment ? this.pretreatment(res.data) : res.data;
			this.setState({ data });
		} else {
			message.error(res.message);
		}
	}

	queryData(queryData) {
		// 执行请求,子类需实现
		// return getOrderAnalysis(queryData);
		console.debug('请求接口未实现');
		return {
			code: 0,
			message: '请求接口未实现'
		};
	}

	refReady = d => {
		d ? this.setState({
			width: d.offsetWidth,
			height: d.offsetHeight
		}) : null;
	}

	render() {
		const { width, data } = this.state;
		return (
			<div ref={this.refReady}>
				<ComposedChart width={width} height={400} data={data} >
					示例，需要实现render方法
				</ComposedChart>
			</div>
		);
	}
}

BaseChart.propTypes = {

};

export default BaseChart;
