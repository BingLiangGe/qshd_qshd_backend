/**
 * 微信用户详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Tabs } from 'antd';
import OederTable from '../order/index';
import BaseForm from './baseForm';

const TabPane = Tabs.TabPane;

class Detail extends React.Component {

	componentDidMount() {
		const { dispatch } = this.props;
		const { id } = this.props.params;
		dispatch({
			type: 'wxList/detail',
			payload: id
		});
	}

	render() {
        const { detailData } = this.props.wxList;
		return (
			<div className="content-inner">
				<BaseForm detailData={detailData} />
				{
					detailData.id ? (
						<Tabs defaultActiveKey="order">
							<TabPane tab="订单管理" key="order">
								<OederTable importKeyWord={{ userId: detailData.id }} />
							</TabPane>
							{/* <TabPane tab="设备管理" key="device">
								<DeviceTable query={{ wxid: id }} notShow={['launchArea']} />
							</TabPane>*/}
						</Tabs>
					) : null
				}
			</div>
		);
	}
}

Detail.propTypes = {

};

export default connect(
	({ wxList, loading }) => ({ wxList, loading })
)(Detail);
