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
		title: '告警名称',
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
		title: '报警状态',
		dataIndex: 'deviceAlarmStatus',
		key: 'deviceAlarmStatus'
	},
	// {
	// 	title: '已绑定用户',
	// 	dataIndex: 'nickname',
	// 	key: 'nickname'
	// },
	// {
	// 	title: '联系方式',
	// 	dataIndex: 'mobile',
	// 	key: 'mobile'
	// },
	// {
	// 	title: '操作',
	// 	render: (text, record) => <Link to={`/alarmList/${record.id}`}>详情</Link>
	// }
];

@onSetItemDecorator
class AlarmTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			showKeys: getItem(props.exportTitle)
    };
    const { user } = this.props;
    const isRelease = isReleaseVersion(user.permissions, api.query);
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
			type: 'alarm/detail',
			payload: {
				query: { deviceAlarmId: t }
			}
		});
	}

	render() {
		const { edit, selectKeys } = this.state;
    const { alarm, pagesizgeChange, pageChange, select } = this.props;

		const rowSelection = edit ? {
			onChange: select,
			selectedRowKeys: selectKeys
		} : null;
		return (
			<div>
				<Table
					dataSource={alarm.list}
					columns={this.getColumns(this.columns)}
					pagination={getPagination({
						current: alarm.pagination.current ? alarm.pagination.current : 1,
						onChange: pageChange,
						total: alarm.pagination.total ? alarm.pagination.total : 0,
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
	({ alarm, productList, app }) => ({ alarm, productList, user: app.user })
)(AlarmTable);

