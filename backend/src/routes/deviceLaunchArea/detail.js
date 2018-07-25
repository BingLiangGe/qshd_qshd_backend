/**
 * 投放点详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Tabs } from 'antd';
import { isSuccess } from '../../configs/error';
import DeviceTable from '../device/table';
import OederTable from '../order/table';
import BaseForm from './baseForm';

const TabPane = Tabs.TabPane;

class Detail extends React.Component {

	async componentWillMount() {
		const { deviceLaunchArea, dispatch, params: { id, self } } = this.props;
		const { currentItem } = deviceLaunchArea;
		dispatch({ type: 'deviceLaunchArea/maintainerList' });
		if (!currentItem) {
			dispatch({ type: 'deviceLaunchArea/detail', id: parseInt(id), self });
		}
	}

	componentWillUnmount() {
		const { dispatch } = this.props;
		dispatch({
			type: 'deviceLaunchArea/edit',
			payload: null
		});
	}

	handleOk = data => {
		const { dispatch, deviceLaunchArea: { currentItem } } = this.props;
		const action = {
			type: 'deviceLaunchArea/update',
			payload: { ...data, id: currentItem.id }
		};
		dispatch(action);
	}

	render() {
		const { deviceLaunchArea, userList, params } = this.props;
		const { currentItem } = deviceLaunchArea;
		return (
			<div className="content-inner">
				<Tabs defaultActiveKey="base">
					<TabPane tab="基本信息" key="base">
						{currentItem ? <BaseForm
							data={currentItem}
							userList={userList}
							onOk={this.handleOk}
						/> : null}
					</TabPane>
					<TabPane tab="设备管理" key="device">
						<DeviceTable query={{ deviceLaunchAreaId: params.id || currentItem.id || 0 }} notShow={['launchArea']} />
					</TabPane>
					<TabPane tab="订单管理" key="order">
						<OederTable queryData={{ deviceLaunchAreaId: params.id || currentItem.id || 0 }} />
					</TabPane>
				</Tabs>
			</div>
		);
	}
}

Detail.propTypes = {

};

export default connect(
	({ deviceLaunchArea, loading }) => ({ deviceLaunchArea, userList: deviceLaunchArea.userList, loading })
)(Detail);
