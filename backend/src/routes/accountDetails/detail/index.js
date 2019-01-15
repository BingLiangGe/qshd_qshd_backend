import React, { Component } from 'react';
import { Tabs, Table } from 'antd';
import { detail, switchStatus } from '../../../services/accountDetails';
import { isSuccess } from '../../../configs/error';
import { columns as deviceColomns } from '../../device/table';
import s from '../add.less';
import Detail from './detail';
import DeviceList from './deviceList';
import DeviceFilter from './deviceFilter';
import LaunchAreaList from './launchArea';
import SubOperator from './subOperator';
import { Link } from 'dva/router';
import getPagination from '../../../components/pagination';
import { api } from '../../../services/operator';
import Pc, { isReleaseVersion } from '../../../components/permissionControl';
import { connect } from 'dva';
import config from '../../../configs/config';

const TabPane = Tabs.TabPane;
const statusDesc = {
	1: '待分配',
	2: '运营中',
	3: '暂停运营'
};

// @connect(({ app, accountDetails }) => ({ user: app.user, permissionList: app.user.permissions, accountDetails }))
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

	componentWillMount() {
		this.getMsg()
	}

	async getMsg() {
		const _this = this
		const { params: { id }, dispatch } = _this.props;

		const { deviceQuery, orderQuery } = _this.state;
		let paramsid = {
			companyId: id
		}
		dispatch({
			type: 'accountDetails/querySuccess',
			payload: {
				changeIndexGetMsg: false
			},
		})
		const res = await detail(paramsid);
		if (isSuccess(res)) {
			const { province, city, area } = res.data;
			res.data.areaArr = [province, city, area];
			const creatorId = res.data.account ? res.data.account.id : '';
			_this.setState({
				data: res.data,
				agentList: res.data.records,
				deviceQuery: { ...deviceQuery, creatorId },
				creatorId,
			});
			creatorId && _this.getChild(creatorId);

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
		if (prevProps.params.id !== this.props.params.id || this.props.accountDetails.changeIndexGetMsg) this.componentWillMount();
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

	render() {
		const { history, user: { permissions = [] }, params: { id: agentId }, permissionList } = this.props;
		const { deviceQuery, activeKey, data, subAgentList, creatorId: id } = this.state;
		// const { id } = data.account;

		const isRelease = isReleaseVersion(permissions, api.subList);
		return (
			<div className="content-inner">
				<div className={s.main}>
					<h2>企业详情</h2>
					<Tabs activeKey={activeKey} onChange={key => this.setState({ activeKey: key })}>
						<TabPane tab="" key="base">
							<Detail data={data} history={history} id={id} agentId={agentId} switch={this.switch} />
						</TabPane>
						{id && <TabPane tab="设备管理" key="device">
							<DeviceFilter onChange={this.deviceQueryChange} />
							<DeviceList notShow={['index']} columns={deviceColomns} queryData={deviceQuery} creatorId={id} />
						</TabPane>}
						{/* <TabPane tab="投放点管理" key="area">
							<LaunchAreaList history={history} operatorId={id} />
						</TabPane> */}
						{id && this.hasPermission(agentApi.agentChild) &&
							// <Pc url={agentApi.agentChild}>
							<TabPane tab="下级代理商管理" key="subAgent">
								<Table
									columns={this.state.columns}
									dataSource={subAgentList}
									rowKey="id"
									pagination={getPagination({
										current: this.data.subAgentPagination.current,
										onChange: this.pageChange,
										onShowSizeChange: this.showSizeChange,
										total: this.data.subAgentPagination.total,
										pageSize: this.data.subAgentPagination.size
									})}
								/>
							</TabPane>
							// </Pc>
						}
						{isRelease && id &&
							< TabPane tab="下级运营商管理" key="subOper">
								<SubOperator operatorId={id} notShow={['index']} />
							</TabPane>}
					</Tabs>
				</div>
			</div >
		);
	}
}

// export default DetailPage;
export default connect(
	({ accountDetails, app }) => ({ user: app.user, permissionList: app.user.permissions, accountDetails })
  )(DetailPage);
