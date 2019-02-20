import React, { Component } from 'react';
import { Tabs, Table } from 'antd';
import { detail, switchStatus, agentChild, api as agentApi } from '../../../services/agent';
import { isSuccess } from '../../../configs/error';
import { columns as deviceColomns } from '../../device/table';
import s from '../add.less';
import Detail from './detail';
import DeviceList from './deviceList';
import DeviceFilter from './deviceFilter';
import OrderList from './orderList';
import OrderFilter from './orderFliter';
import UserList from './userList';
import UserFilter from './userFilter';

import LaunchAreaList from './launchArea';
import SubOperator from './subOperator';
import { Link } from 'dva/router';
import getPagination from '../../../components/pagination';
import { api } from '../../../services/operator';
import Pc, { isReleaseVersion } from '../../../components/permissionControl';
import { connect } from 'dva';
import config from '../../../configs/config';

const columns2 = [
	{
		title: 'MAC',
		dataIndex: 'mac',
		key: 'mac',
	},
	{
		title: '序列号',
		dataIndex: 'sno',
		key: 'sno'
	},
	{
		title: '设备名称',
		dataIndex: 'name',
		key: 'name'
	},
	// {
	//   title: '所属产品',
	//   dataIndex: 'product',
	//   key: 'product'
	// },
	{
		title: '投放点',
		dataIndex: 'address',
		key: 'address'
	},
	// {
	//   title: '当前归属',
	//   dataIndex: 'belongOperatorName',
	//   key: 'belongOperatorName'
	// },
	// {
	//   title: '收费名称',
	//   dataIndex: 'serviceMode',
	//   key: 'serviceMode'
	// },
	// {
	//   title: '最后上线时间',
	//   dataIndex: 'lastOnLineTime',
	//   render: (text, record) => record.lastOnLineTime ? moment(record.lastOnLineTime).format('YYYY-MM-DD HH:mm:ss') : '',
	//   key: 'lastOnLineTime'
	// },
	{
		title: '设备状态',
		dataIndex: 'workStatus',
		key: 'workStatus',
		render: text => {
			return text === 1 ? "在线" :
				text === 2 ? "离线" :
					text === 3 ? "使用中" :
						text === 4 ? "空闲" :
							text === 5 ? "禁用" :
								text === 6 ? "故障" :
									text === 7 ? "待机" :
										text === 8 ? "正常" :
											"---"
		}
	},
	{
		title: '在线状态',
		dataIndex: 'onlineStatus',
		key: 'onlineStatus',
		render: text => {
			return text === -1 ? "锁定" :
				text === 1 ? "在线" :
					text === 2 ? "离线" :
						text === 3 ? "使用中" :
							text === 4 ? "空闲" :
								text === 5 ? "禁用" :
									text === 6 ? "故障" :
										text === 7 ? "待机" :
											text === 8 ? "正常" :
												text === 9 ? "丢失" :
													"---"
		}
	},
	// {
	//   title: '激活状态',
	//   dataIndex: 'activateStatusDesc',
	//   key: 'activateStatusDesc'
	// },
	{
		title: '操作',
		key: 'opt',
		// 运营商和代理设备列表操作详情
		render: (text, record) => <Link to={`/deviceList/${record.sno}`}>详情</Link>
	}
];

const TabPane = Tabs.TabPane;
const statusDesc = {
	1: '待分配',
	2: '运营中',
	3: '暂停运营'
};

@connect(({ app }) => ({ user: app.user, permissionList: app.user.permissions }))
class DetailPage extends Component {
	state = {
		deviceQuery: {},
		orderQuery: {},
		data: {
			account: {}
		},
		creatorId: '',
		activeKey: 'base',
		agentList: [],
		columns: [
			{
				title: '代理商名称',
				dataIndex: 'name',
				key: 'name'
			},
			{
				title: '所属行政区',
				key: 'area',
				render: (text, record) => {
					return (<font>{text.province}/{text.city ? text.city : ''}{text.area ? `/${text.area}` : ''}</font>);
				}
			},
			{
				title: '代理商状态',
				key: 'status',
				render: (text, record) => {
					if (text.status === 1) {
						return <font>待分配</font>;
					} else if (text.status === 2) {
						return <font>运营中</font>;
					} else if (text.status === 3) {
						return <font>暂停运营</font>;
					}
				}
			},
			{
				title: '投放点数',
				dataIndex: 'launchAreaCount',
				key: 'launchAreaCount',
			},
			{
				title: '投放设备数',
				dataIndex: 'deviceCount',
				key: 'deviceCount',
			},
			{
				title: '操作',
				key: 'opt',
				// render: (text, record) => <Link to={`/agentList/${record.id}`}>详情</Link>
			}
		],
		subAgent: {
			current: 1,
			size: 20
		}
	}

	async componentWillMount() {
		const { params: { id } } = this.props;
		const { deviceQuery, orderQuery } = this.state;
		const res = await detail(id);
		if (isSuccess(res)) {
			const { province, city, area } = res.data;
			res.data.areaArr = [province, city, area];
			const creatorId = res.data.account ? res.data.account.id : '';
			this.setState({
				data: res.data,
				agentList: res.data.records,
				deviceQuery: { ...deviceQuery, creatorId },
				creatorId,
			});
			creatorId && this.getChild(creatorId);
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

	async getChild(creatorId = this.state.data.account.id) {
		const res2 = await agentChild(
			{
				...this.subAgent,
				query: {
					creatorId
				}
			}
		);
		if (isSuccess(res2)) {
			this.data.subAgentPagination = {
				size: res2.data.size,
				current: res2.data.current,
				total: res2.data.total
			};
			this.setState({
				subAgentList: res2.data.records
			});
		}
	}

	data = {
		subAgentPagination: {
			current: 1,
			size: 20

		}
	}

	subAgent = {}

	deviceQueryChange = d => {
		const { data } = this.state;
		const { id } = data.account;
		this.setState({ deviceQuery: { ...d, creatorId: id } });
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

	pageChange = current => {
		this.subAgent.current = current;
		this.getChild();
	}

	showSizeChange = (current, size) => {
		this.subAgent = {
			current: 1,
			size
		};
		this.getChild();
	}

	hasPermission = (url) => {
		const { permissionList } = this.props;
		if (config.apiPrefix) {
			url = url.replace(config.apiPrefix, '');
		}
		return !!permissionList.find(p => p.uri === url);
	}

	onchanges = (ref) => {
		this.refs.searchOrderMsg.query(ref)
	}

	render() {
		const { history, user: { permissions = [] }, params: { id: agentId }, permissionList } = this.props;
		const { deviceQuery, activeKey, data, subAgentList, creatorId: id } = this.state;

		// const { id } = data.account;
		let orderColomns = [
			{ title: '订单号', key: 'orderNo', dataIndex: 'orderNo' },
			{ title: '订单状态', key: 'statusDesc', dataIndex: 'statusDesc' },
			{ title: '用户ID', key: 'userId', dataIndex: 'userId' },
			{ title: '用户名称', key: 'userName', dataIndex: 'userName' },
			{ title: '到期时间', key: 'validTime', dataIndex: 'validTime' },
			{ title: '支付时间', key: 'payTime', dataIndex: 'payTime' },
			{ title: '前一张订单号', key: 'preOrderNo', dataIndex: 'preOrderNo' },
			{ title: '缴费城市', key: 'payCity', render: v => `${v.province}/${v.city}` },
			{ title: '时长', key: 'useTime', render: v => `${v.num}${v.unit}` }
		]
		let userColomns = [{
			title: '头像',
			dataIndex: 'avatar',
			key: 'x',
			render: (text) => {
				return (
					<span>
						<img style={{ width: '30px', verticalAlign: 'bottom' }} src={text} />
					</span>
				);
			},
			width: 120
		}, {
			title: '呢称',
			dataIndex: 'nickname',
			key: 'nickname'
		}, {
			title: 'openID',
			dataIndex: 'openid',
			key: 'openid'
		}, {
			title: '所在地',
			dataIndex: 'region',
			key: 'region'
		},
		{
			title: '性别',
			dataIndex: 'genderDesc',
			key: 'genderDesc'
		}, {
			title: '是否绑定手机',
			dataIndex: 'bindMobile',
			key: 'bindMobile'
		},
		{
			title: '授权时间',
			dataIndex: 'authorizationTime',
			key: 'authorizationTime'
		}]
		const isRelease = isReleaseVersion(permissions, api.subList);
		return (
			<div className="content-inner">
				<div className={s.main}>
					<h2>代理商详情</h2>
					<Tabs activeKey={activeKey} onChange={key => this.setState({ activeKey: key })}>
						<TabPane tab="基本信息" key="base">
							<Detail data={data} history={history} id={id} agentId={agentId} switch={this.switch} />
						</TabPane>
						{id && <TabPane tab="设备管理" key="device">
							<DeviceFilter onChange={this.deviceQueryChange} />
							<DeviceList notShow={['index']} columns={columns2} queryData={deviceQuery} creatorId={id} />
						</TabPane>}
						<TabPane tab="订单列表" key="device2">
							<OrderFilter queryData={deviceQuery} onChange={this.deviceQueryChange} onchanges={this.onchanges} />
							<OrderList notShow={['index']} columns={orderColomns} queryData={deviceQuery} creatorId={id} ref="searchOrderMsg" />
						</TabPane>
						<TabPane tab="用户列表" key="device3">
							<UserFilter onChange={this.deviceQueryChange} />
							<UserList notShow={['index']} columns={userColomns} queryData={deviceQuery} creatorId={id} />
						</TabPane>
						{/*{id && <TabPane tab="分润账单" key="device">*/}
						{/*<DeviceFilter onChange={this.deviceQueryChange} />*/}
						{/*<DeviceList notShow={['index']} columns={deviceColomns} queryData={deviceQuery} creatorId={id} />*/}
						{/*</TabPane>}*/}


						{/*{id && this.hasPermission(agentApi.agentChild) &&*/}
						{/*<TabPane tab="下级代理商管理" key="subAgent">*/}
						{/*<Table*/}
						{/*columns={this.state.columns}*/}
						{/*dataSource={subAgentList}*/}
						{/*rowKey="id"*/}
						{/*pagination={getPagination({*/}
						{/*current: this.data.subAgentPagination.current,*/}
						{/*onChange: this.pageChange,*/}
						{/*onShowSizeChange: this.showSizeChange,*/}
						{/*total: this.data.subAgentPagination.total,*/}
						{/*pageSize: this.data.subAgentPagination.size*/}
						{/*})}*/}
						{/*/>*/}
						{/*</TabPane>*/}
						{/*}*/}
						{/*{isRelease && id &&*/}
						{/*< TabPane tab="下级运营商管理" key="subOper">*/}
						{/*<SubOperator operatorId={id} notShow={['index']} />*/}
						{/*</TabPane>}*/}
					</Tabs>
				</div>
			</div >
		);
	}
}

export default DetailPage;
