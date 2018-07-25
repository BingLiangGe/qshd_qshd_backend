/**
 * 警告表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import moment from 'moment';
import { Link } from 'dva/router';
import getPagination from '../../components/pagination';
import { getItem, onSetItemDecorator } from '../../components/export';
import { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/alarm';

export const columns = [
	{
		title: '设备MAC',
		dataIndex: 'deviceMac',
		key: 'deviceMac',
	},
	{
		title: '序列号',
		dataIndex: 'sno',
		key: 'sno'
	},
	// {
	// 	title: '设备名称',
	// 	dataIndex: 'deviceName',
	// 	key: 'deviceName'
	// },
	// {
	// 	title: '投放点名称',
	// 	dataIndex: 'deviceLaunchArea',
	// 	key: 'deviceLaunchArea'
	// },
	// {
	// 	title: '投放点负责人电话',
	// 	dataIndex: 'mobile',
	// 	key: 'mobile'
	// },
	{
		title: '故障名称',
		dataIndex: 'deviceAlarmName',
		key: 'deviceAlarmName'
	},
	{
		title: '发生时间',
		dataIndex: 'happenTime',
		render: text => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : '',
		key: 'happenTime'
	},
	// {
	// 	title: '告警时长',
	// 	dataIndex: 'alarmDuringTime',
	// 	key: 'alarmDuringTime'
	// },
	// {
	// 	title: '告警类型',
	// 	dataIndex: 'deviceAlarmType',
	// 	key: 'deviceAlarmType'
	// },
	{
		title: '故障状态',
		dataIndex: 'deviceAlarmStatus',
		key: 'deviceAlarmStatus'
	},
	// {
	// 	title: '操作',
	// 	key: '操作',
	// 	render: (text, record) => <Link to={`/faultList/${record.id}`}>详情</Link>
	// }
];

@onSetItemDecorator
class AlarmTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			showKeys: getItem(props.exportTitle)
		};
		const isRelease = isReleaseVersion(this.props.permissions, api.query);
    this.columns = isRelease ? columns : [...columns.slice(0, columns.length - 2), ...[{
        title: '已绑定用户',
        dataIndex: 'nickname',
        key: 'nickname'
      },
      {
        title: '联系方式',
        dataIndex: 'mobile',
        key: 'mobile'
      },
      columns[columns.length - 1],
    ]];
	}

	componentWillReceiveProps(nextProps) {
		if (nextProps.alarm) {
			this.setState({ alarm: nextProps.alarm });
		}
	}

	edit = t => {
		const { dispatch } = this.props;
		dispatch({
			type: 'fault/detail',
			payload: {
				query: { deviceAlarmId: t }
			}
		});
	}

	onChange = (key) => {
		this.props.dispatch({
			type: 'fault/updateState',
			payload: {
				selectedKeys: key,
			}
		});
	}

	render() {
		const { edit, selectKeys } = this.state;
		const { fault, pagesizgeChange, pageChange, select } = this.props;

		const rowSelection = {
			onChange: this.onChange,
			selectedRowKeys: fault.selectedKeys
		};
		return (
			<div>
				<Table
					dataSource={fault.list}
					columns={this.getColumns(this.columns)}
					pagination={getPagination({
						current: fault.pagination.current ? fault.pagination.current : 1,
						onChange: pageChange,
						total: fault.pagination.total ? fault.pagination.total : 0,
						onShowSizeChange: pagesizgeChange
					})}
					rowSelection={rowSelection}
					rowKey="id"
				/>
			</div>
		);
	}
}

AlarmTable.propTypes = {

};

export default connect(
	({ fault, productList, app }) => ({ fault, productList, permissions: app.user.permissions })
)(AlarmTable);

