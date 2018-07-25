/**
 * 订单分析图表,自封装fliter和请求
 */
import React from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Legend, Tooltip, Bar } from 'recharts';
import { Select } from 'antd';
import moment from 'moment';
import { dayToDateString } from '../../../components/dateRange';
import NoData from '../../../components/charts/noData';
import BaseChart from './baseChart';

const Option = Select.Option;

const days = [7, 30];

class BaseLineChart extends BaseChart {
	constructor(props, context) {
		super(props, context);
		const [fromDate, toDate] = dayToDateString(7);
		this.state = {
			queryData: { fromDate, toDate },
			width: 0,
			day: 7,
			data: []
		};
		this.dataKey = props.dataKey || '用户数';
	}

	componentWillReceiveProps(nextProps) {
		if (nextProps.queryData) this.setState({ queryData: nextProps.queryData });
	}

	componentDidUpdate(prevProps, prevState) {
		if (!_.isEqual(prevState.queryData, this.state.queryData)) {
			this.query();
		}
	}

	dateChange = v => {
		const [fromDate, toDate] = dayToDateString(parseInt(v));
		this.setState({
			queryData: { fromDate, toDate },
			day: v
		});
	}

	pretreatment(data) {
		data.forEach(d => {
			d.name = moment(d.time).format('YYYY/MM/DD');
			d[this.dataKey] = d.count;
		});
		return data;
	}

	render() {
		const { width, data, day } = this.state;
		const { title } = this;
		return (
			<div className="chart">
				<div className="chartTitle">
					{this.title}
					<div>
						<Select onChange={this.dateChange} value={day}>
							{days.map(d => <Option value={d} key={d}>最近{d}天</Option>)}
						</Select>
					</div>
				</div>
				<div ref={this.refReady}>
					{
						data && data.length ? (
							<LineChart width={width - 12} height={400} data={data} >
								<CartesianGrid stroke="#ccc" vertical={false} />
								<XAxis dataKey="name" />
								<Tooltip />
								<YAxis width={40} label={title} />
								<Line type="monotone" dataKey={this.dataKey} stroke="#4CAF50" />
							</LineChart>
						) : <NoData />
					}
				</div>
			</div>
		);
	}
}

BaseLineChart.propTypes = {

};

export default BaseLineChart;
