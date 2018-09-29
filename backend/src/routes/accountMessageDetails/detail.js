/**
 * 微信用户详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Tabs } from 'antd';
import OederTable from '../order/index';
import RechargeTable from '../recharge/index';
import BaseForm from './baseForm';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import BindDeviceTable from './bindDeviceTable';
import { api as apiPaths } from '../../services/accountMessageDetails';
import { api } from '../../services/dashboard';

const TabPane = Tabs.TabPane;


@connect(({ app }) => ({ user: app.user }))
class Detail extends React.Component {

  constructor(){
    super()
    this.state = {
      detailData: JSON.parse(window.sessionStorage.getItem('accountMessageDetails'))
    }
  }

	componentDidMount() {
		const { dispatch } = this.props;
		const { id } = this.props.params;
		console.dir(this.props)
		// dispatch({
		// 	type: 'accountMessageDetails/detail',
		// 	payload: id
		// });
	}

	render() {
		let  detailData  = this.state.detailData;
		const { user: { permissions = [] }, params: { id } } = this.props;
		const isRelease = isReleaseVersion(permissions, api.getUserPanel);
		return (
			<div className="content-inner">
				<BaseForm detailData={detailData} />
				{/*{*/}
					{/*detailData.id ? (*/}
						{/*<Tabs defaultActiveKey={isRelease ? 'order' : 'order123'}>*/}
							{/*{!isRelease && <TabPane tab="已绑定设备列表" key="order123">*/}
								{/*<BindDeviceTable query={{ query: { userId: id } }} />*/}
							{/*</TabPane>}*/}
							{/*{isRelease && [*/}
								{/*<TabPane tab="订单管理" key="order">*/}
									{/*<OederTable importKeyWord={{ userId: detailData.id }} />*/}
								{/*</TabPane>,*/}
								{/*<TabPane tab="充值记录" key="recharge">*/}
									{/*<RechargeTable importKeyWord={{ userId: detailData.id }} />*/}
								{/*</TabPane>]}*/}
						{/*</Tabs>*/}
					{/*) : null*/}
				{/*}*/}
			</div>
		);
	}
}

Detail.propTypes = {

};

export default connect(
	({ accountMessageDetails, loading }) => ({ accountMessageDetails, loading })
)(Detail);
