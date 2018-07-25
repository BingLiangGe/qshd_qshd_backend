/**
 * 设备详情Tabs
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Card, Tabs } from 'antd';
import OrderTable from '../order/table';

const TabPane = Tabs.TabPane;

const styles = {
	tabs: {
		padding: '0 17px'
	},
	tabsPanel: {
		width: '100%',
		minHeight: '200px'
	},
};

class DetailTabs extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {};
	}

	render() {
		const { batteryList: { detailData }, dispatch, loading, order } = this.props;
		return (
			<Tabs defaultActiveKey="1" type="line" style={styles.tabs}>
				<TabPane tab="订单管理" key="1" style={styles.tabsPanel}>
					<Card style={{ ...styles.tabs, marginTop: '-17px', paddingTop: '10px', minHeight: '200px' }}>
						<OrderTable queryData={{ deviceMac: detailData ? detailData.mac : '' }} dispatch={dispatch} loading={loading} order={order} />
					</Card>
				</TabPane>
			</Tabs >
		);
	}
}


DetailTabs.propTypes = {
};

export default connect(({ batteryList, loading, order }) => ({ batteryList, loading, order }))(DetailTabs);
