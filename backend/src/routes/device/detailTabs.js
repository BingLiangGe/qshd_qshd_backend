/**
 * 设备详情Tabs
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Card, Tabs } from 'antd';
import OperationHistory from '../../components/operationHistory';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api as deviceApi } from '../../services/device';
import { api as orderApi } from '../../services/order';
import { api as serviceApi } from '../../services/serviceMode';
import DetailControl from './detailControl';
import DetailOperationInfo from './detailOperationInfo';
import OrderTable from '../order/table';
import RunningRecordTable from './deviceRunningTable';
import RealTimeStatus from './realTimeStatus';
import DetailChargeInfo from './detailChargeInfo';
// import DetailReportData from './detailReportData';
import BindUserList from './bindUserList';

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
		this.state = {
			detailData: {},
		};
	}

	componentWillReceiveProps(nextProps) {
		let { detailData } = nextProps.device;
		if (detailData !== this.props.device.detailData) {
			detailData = detailData || {};
			this.setState({
				detailData
			});
		}
	}

	render() {
		const { device: { detailData }, permissions = [], dispatch, loading, order } = this.props;
		const is = isReleaseVersion(permissions, '123');
		// const is = false;
		return (
			<Pc mode="permissionUrl" level={2}>
				<Tabs defaultActiveKey="1" type="line" style={styles.tabs}>
					<TabPane tab="收费模式" key="1" style={styles.tabsPanel} permissionUrl={serviceApi.query}>
						<Card style={{ ...styles.tabs, marginTop: '-17px', minHeight: '200px' }}>
							<DetailChargeInfo />
						</Card>
					</TabPane>
					{!is &&
						<TabPane tab="投放信息" key="2" style={styles.tabsPanel} permissionUrl={serviceApi.query}>
							<Card style={{ ...styles.tabs, marginTop: '-17px', minHeight: '200px' }}>
								<DetailOperationInfo />
							</Card>
						</TabPane>}
					<TabPane tab="已绑定用户" key="3" style={styles.tabsPanel} permissionUrl={deviceApi.getDeviceBindUserList}>
						<Card style={{ ...styles.tabs, marginTop: '-17px', minHeight: '200px' }}>
							<BindUserList sno={detailData.sno} />
						</Card>
					</TabPane>
					<TabPane tab="设备控制" key="4" style={styles.tabsPanel} permissionUrl={deviceApi.control}>
						<Card style={{ ...styles.tabs, marginTop: '-17px', minHeight: '200px' }}>
							<DetailControl />
						</Card>
					</TabPane>
					<TabPane tab="订单列表" key="5" style={styles.tabsPanel} permissionUrl={orderApi.query}>
						<Card style={{ ...styles.tabs, marginTop: '-17px', paddingTop: '10px', minHeight: '200px' }}>
							<OrderTable queryData={{ deviceMac: detailData ? detailData.mac : '' }} dispatch={dispatch} loading={loading} order={order} />
						</Card>
					</TabPane>
					<TabPane tab="运行日志" key="6" style={styles.tabsPanel} permissionUrl={deviceApi.runningRecordList}>
						<Card style={{ ...styles.tabs, marginTop: '-17px', paddingTop: '10px', minHeight: '200px' }}>
							<RunningRecordTable />
						</Card>
					</TabPane>
					<TabPane tab="操作记录" key="7" style={styles.tabsPanel} permissionUrl={deviceApi.operatorList}>
						<Card style={{ ...styles.tabs, marginTop: '-17px', paddingTop: '10px', minHeight: '200px' }}>
							<OperationHistory deviceSno={detailData ? detailData.sno : ''} />
						</Card>
					</TabPane>
					<TabPane tab="设备上报" key="8" style={styles.tabsPanel} permissionUrl={deviceApi.realStatus}>
						<Card style={{ ...styles.tabs, marginTop: '-17px', paddingTop: '10px', minHeight: '200px' }}>
							<RealTimeStatus deviceSno={detailData ? detailData.sno : ''} />
						</Card>
					</TabPane>
				</Tabs >
			</Pc>
		);
	}
}


DetailTabs.propTypes = {
};

export default connect(({ device, app, loading, order }) => ({ device, permissionList: app.user.permissions, loading, order }))(DetailTabs);
