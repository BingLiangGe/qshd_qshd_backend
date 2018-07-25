/**
 * 警告表格
 */
import React from 'react';
import { Table, Tabs } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import moment from 'moment';
import _ from 'lodash';
import { formatSeconds, getAlarmStatus } from '../../utils/util';
import Pc from '../../components/permissionControl';
import { queryAlarmDetailList } from '../../services/alarm';
import MyTable from '../../components/table';

const TabPane = Tabs.TabPane;

const columns = [
	{
		title: '故障名称',
		dataIndex: 'deviceAlarmName',
		key: 'deviceAlarmName'
	},
	{
		title: '故障发生时间',
		render: (text, record) => record.happenTime ? moment(record.happenTime).format('YYYY-MM-DD HH:mm:ss') : '',
		key: 'happenTime'
	},
	{
		title: '故障状态',
		render: (text, record) => getAlarmStatus(record.status),
		key: 'alarmType'
	},
	{
		title: '修复时间',
		render: (text, record) => record.happenTime ? moment(record.happenTime).format('YYYY-MM-DD HH:mm:ss') : '',
		key: 'time'
	}
];

const workOrderColumns = [
	{
		title: '工单号',
		dataIndex: 'id',
	},
	{
		title: '工单类型',
		dataIndex: 'typeStr',
	},
	{
		title: '创建时间',
		dataIndex: 'sourceStr',
	},
	{
		title: '工单状态',
		dataIndex: 'ctime',
	},
	{
		title: '操作',
		key: 'opt',
		render: (text, record) => (<Link to={`workOrder/${record.id}`}>详情</Link>)
	}
];

class DetailGrid extends MyTable {

	queryData(data) {
		return queryAlarmDetailList(data);
	}

	render() {
		const { dataSource } = this.state;
		return (
			<Pc mode="permissionUrl">
				<Tabs onChange={tab => this.setState({ tab })}>
					<TabPane tab="故障记录" key="故障记录" permissionUrl="/sys/sysUser/userDetailInfo">
						<Table
							dataSource={dataSource}
							columns={columns}
							pagination={this.pagination}
						/>
					</TabPane>
					<TabPane tab="历史工单" key="历史工单" permissionUrl="/sys/sysUser/userDetailInfo">
						<Table
							dataSource={dataSource}
							columns={workOrderColumns}
							pagination={this.pagination}
						/>
					</TabPane>
				</Tabs>
			</Pc>
		);
	}
}

export default DetailGrid;

