import React, { Component } from 'react';
import { Link } from 'dva/router';
import { Tabs, Button } from 'antd';
import { detail, switchStatus } from '../../../services/operator';
import { isSuccess } from '../../../configs/error';
import { columns as deviceColomns } from '../../device/table';
import { columns as orderColumns } from '../../order/table';
import { dayToMoment } from '../../../components/dateRange';
import s from '../add.less';
import Detail from './detail';
import DeviceList from './deviceList';
import DeviceFilter from './deviceFilter';
import OrderFilter from './orderFilter';
import OrderList from './orderList';
import LaunchAreaList from './launchArea';
import SubOperator from './subOperator';

const TabPane = Tabs.TabPane;
const statusDesc = {
	1: '待分配',
	2: '运营中',
	3: '暂停运营'
};
const defaultDate = dayToMoment(1);
class DetailPage extends Component {
	state = {
		deviceQuery: {},
		orderQuery: {
			beginTime: defaultDate[0].format('YYYY-MM-DD HH:mm:ss'),
			endTime: defaultDate[1].format('YYYY-MM-DD HH:mm:ss')
		},
		data: {
			account: {}
		},
		activeKey: 'base'
	}

	async componentWillMount() {
		const { params: { id } } = this.props;
		const { deviceQuery, orderQuery } = this.state;
		const res = await detail(id);
		if (isSuccess(res)) {
			if (!res.data.account) res.data.account = {};
			const { province, city, area, account } = res.data;
			res.data.areaArr = [province, city, area];
			this.setState({
				data: res.data,
				deviceQuery: { ...deviceQuery, operatorAccountId: account.id },
				orderQuery: { ...orderQuery, operatorAccountId: account.id }
			});
		}
	}

	componentWillReceiveProps(nextProps) {
		const { params: { id } } = this.props;
		if (nextProps.params.id !== id) {
			this.setState({
				deviceQuery: {},
				orderQuery: {},
				data: {
					account: {}
				},
				activeKey: 'base'
			});
		}
	}

	componentDidUpdate(prevProps) {
		if (prevProps.params.id !== this.props.params.id) this.componentWillMount();
	}

	deviceQueryChange = d => {
		const { data } = this.state;
		const { id } = data.account;
		this.setState({ deviceQuery: { ...d, operatorAccountId: id } });
	}

	orderQueryChange = d => {
		const { data } = this.state;
		const { id } = data.account;
		this.setState({ orderQuery: { ...d, operatorAccountId: id } });
	}

	switch = async () => {
		const { data } = this.state;
		const res = await switchStatus(data.id);
		if (isSuccess(res)) {
			const status = data.status === 3 ? (data.deviceCount ? 2 : 1) : 3;
			this.setState({
				data: {
					...data,
					status,
					statusDesc: statusDesc[status]
				}
			});
		}
	}

	render() {
		const { history, params: { id: operatorID } } = this.props;
		const { deviceQuery, orderQuery, data, activeKey } = this.state;
		const { id } = data.account;
		return (
			<div className="content-inner">
				<div className={s.main}>
					<h2>
						运营商详情
						<Link to="/operatorList"><Button>返回列表</Button></Link>
					</h2>
					<Tabs activeKey={activeKey} onChange={key => this.setState({ activeKey: key })}>
						<TabPane tab="基本信息" key="base"><Detail operatorID={operatorID} data={data} history={history} switch={this.switch} /></TabPane>
						<TabPane tab="设备管理" key="device">
							<DeviceFilter onChange={this.deviceQueryChange} />
							<DeviceList notShow={['index']} columns={deviceColomns} queryData={deviceQuery} operatorId={operatorID} />
						</TabPane>
						<TabPane tab="订单管理" key="order">
							<OrderFilter onChange={this.orderQueryChange} defaultDate={defaultDate} />
							<OrderList columns={orderColumns} queryData={orderQuery} notShow={['index']} operatorId={operatorID} />
						</TabPane>
						<TabPane tab="投放点管理" key="area">
							<LaunchAreaList history={history} operatorAaccountId={operatorID} />
						</TabPane>
						<TabPane tab="下级运营商管理" key="sub">
							<SubOperator operatorAaccountId={id} notShow={['index']} />
						</TabPane>
					</Tabs>
				</div>
			</div>
		);
	}
}

export default DetailPage;
