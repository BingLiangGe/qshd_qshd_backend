/**
 * 代理商列表
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { Link } from 'dva/router';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';


@shouldComponentUpdate
@onSetItemDecorator
class Agent extends React.Component {

	constructor(props, context) {
		super(props, context);
		this.state = {
			columns: [
				{
					title: '序号',
					dataIndex: 'index',
					key: 'index',
					width: 70,
				},
				{
					title: '代理商名称',
					dataIndex: 'name',
					key: 'name'
				},
				{
					title: '所属行政区',
					key: 'area',
					dataIndex: 'area',
					render: (text, record) => {
						return (<font>{record.province}/{record.city ? record.city : ''}{record.area ? `/${record.area}` : ''}</font>);
					}
				},
				{
					title: '代理商等级',
					dataIndex: 'agentLevel',
					key: 'agentLevel',
				},
				{
					title: '上级代理商',
					dataIndex: 'parentAgent',
					key: 'parentAgent',
				},
				{
					title: '代理商状态',
					key: 'statusDesc',
					render: (text, record) => {
						if (text.status === 1) {
							return <font>待分配</font>;
						} else if (text.status === 2) {
							return <font>正常</font>;
						} else if (text.status === 3) {
							return <font>暂停运营</font>;
						}
					}
				},
				{
					title: '运营商数量',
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
					render: (text, record) => <Link to={`/agentList/${record.id}`}>详情</Link>
				}
			],
			selectedRowKeys: []
		};
	}

	componentDidMount() {
		this.query();
	}

	onShowSizeChange = (current, size) => {
		const { dispatch } = this.props;
		dispatch({
			type: 'agent/querybase',
			payload: { current, size }
		});
	}

	// 请求数据
	query() {
		const { dispatch } = this.props;
		dispatch({
			type: 'agent/querybase'
		});
	}

	queryChange = queryData => {
		const { dispatch } = this.props;
		dispatch({
			type: 'agent/querybase',
			payload: {
				query: queryData,
				current: 1
			}
		});
	}

	pageChange = page => {
		const { dispatch } = this.props;
		dispatch({
			type: 'agent/querybase',
			payload: { current: page }
		});
	}

	sureDelete = () => {
		const { dispatch } = this.props;
		dispatch({
			type: 'agent/delete',
			payload: this.state.selectedRowKeys
		});
		this.setState(
			{
				...this.state,
				selectedRowKeys: []
			});
	}

	render() {
		const { selectedRowKeys } = this.state;
		const { agent, tableDisplay } = this.props;
		const { list } = agent;
		const rowSelection = {
			selectedRowKeys,
			onChange: (selectedRowKeys, selectedRows) => {
				this.setState({ ...this.state, selectedRowKeys });
			}
		};
		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					query={this.queryChange}
					exportTitle="agentExport"
					tableDisplay={tableDisplay}
					sureDelete={this.sureDelete.bind(this)}
				/>
				<div>
					<Table
						rowSelection={rowSelection}
						exportTitle="agentExport"
						columns={this.state.columns}
						dataSource={agent.list}
						pagination={getPagination({
							current: agent.data.current,
							onChange: this.pageChange,
							onShowSizeChange: this.onShowSizeChange,
							total: agent.data.total,
							pageSize: agent.data.size
						})}
						rowKey="id"
					/>
				</div>
			</div>
		);
	}
}

export default connect(
	({ agent }) => ({ agent, tableDisplay: agent.tableDisplay })
)(Agent);
