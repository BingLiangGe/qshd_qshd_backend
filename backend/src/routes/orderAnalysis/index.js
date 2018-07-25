/**
 * 订单分析模块，因为首页要自定义看板，基本所有模块各自解耦
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Select, Tabs, Row, Col } from 'antd';
import DigitalBoard from '../../components/digitalBoard';
import boardTypes from '../../components/digitalBoard/types';
import BaseChart from './baseChart';
import Filter from './filter';
import { dayToMoment } from '../../components/dateRange';
import showInHeader from '../../components/decorator/showInHeader';

const Option = Select.Option;
const TabPane = Tabs.TabPane;

const styles = {
	selectView: {
		marginBottom: '20px'
	},
	view: {
		marginTop: '20px'
	},
	select: {
		width: '200px'
	}
};

const defaultDate = dayToMoment(7);
const types = boardTypes.filter(d => d.type === 'order');

@showInHeader(['productSelect'])
class OrderAnalysis extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {
				sno: '',
				productId: props.productId,
				fromDate: defaultDate[0].format('YYYY-MM-DD HH:mm:ss'),
				toDate: defaultDate[1].format('YYYY-MM-DD HH:mm:ss'),
			},
			orderData: []
		};
	}

	componentWillReceiveProps(nextProps) {
		this.setState({
			queryData: { ...this.state.queryData, productId: nextProps.productId }
		});
	}

	filterChange = queryData => {
		const { productId } = this.props;
		this.setState({
			queryData: { productId, ...queryData }
		});
	}

	render() {
		const { queryData, orderData } = this.state;
		const { productId } = this.props;
		return (
			<div className="content-inner">
				<Row gutter={16} >
					{
						types.map(t => (
							<Col className="gutter-row" xs={24} sm={12} md={12} lg={6}>
								<DigitalBoard {...t} queryData={{ productId }} />
							</Col>
						))
					}
				</Row>
				<div style={styles.view}>
					<Filter onChange={this.filterChange} defaultData={queryData} />
					<Tabs>
						<TabPane tab="订单金额" key="1">
							<BaseChart
								queryData={queryData}
								title="订单金额"
								dataKey="orderAmount"
								percentKey="金额增长率"
								unit="元"
								dataChange={data => this.setState({ orderData: data })}
								defaultData={orderData}
							/>
						</TabPane>
						<TabPane tab="订单数量" key="2">
							<BaseChart
								queryData={queryData}
								title="订单数量"
								dataKey="orderCount"
								percentKey="数量增长率"
								unit="单"
								dataChange={data => this.setState({ orderData: data })}
								defaultData={orderData}
							/>
						</TabPane>
					</Tabs>
				</div>
			</div>
		);
	}
}

OrderAnalysis.propTypes = {

};

export default connect(({ app }) => ({ productId: app.productId }))(OrderAnalysis);
