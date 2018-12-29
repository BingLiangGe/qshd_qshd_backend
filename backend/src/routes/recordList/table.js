/**
 * Created by C:\Users\admin on 2018/12/25.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/recordList';
import getPagination from '../../components/pagination';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';

export const columns = [
	{
		title: '结算月份',
		dataIndex: 'month',
		key: 'month',
		render: t => {
			let date = new Date(parseInt(t))
			const Y = date.getFullYear() + '-';
			const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1);
			return Y + M
		}
	},
	{
		title: '车辆总数',
		dataIndex: 'totalVehicle',
		key: 'totalVehicle',
		render: t => t || '---',
	},
	{
		title: '使用车辆数',
		dataIndex: 'totalUsage',
		key: 'totalUsage',
		render: t => t || '---',
	},
	{
		title: '返点车辆数',
		dataIndex: 'returnTotalVehicle',
		key: 'returnTotalVehicle',
	},
	{
		title: '确认状态',
		dataIndex: 'status',
		render: v => v === 0 ? '未缴费' : v === 1 ? '已缴费未确定' : v === 2 ? '已缴费已确定' : v === 3 ? '已返点' : '---',
		key: 'status',
	},
	{
		title: '操作',
		key: 'opt',
	}
];

@tableDecorator
class IndexTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			defaultQuery: { ...defaultData.query },
			current: 1, size: 10,
		};
		this.queryApi = 'recordList/query';
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	renderOpt = (text, record) => (
		<div>
			<Link to={{ pathname: `/recordList/${record.month}`, query: { carMsgList: JSON.stringify({
				nowCount: record.totalVehicle,
				countVehicle: record.totalUsage,
				nowReturnPoint: record.returnTotalVehicle,
			}) } }}>详情</Link>
		</div>
	)

	render() {
		const { select, selectedRowKeys, recordList: { list, pagination }, notShow = [], loading, ...props } = this.props;
		const { current } = this.state;
		const rowSelection = select ? {
			onChange: this.onChange,
			selectedRowKeys
		} : null;
		const showColumns = (columns).map(c => c.key === 'opt' ? { ...c, render: (text, record) => this.renderOpt(text, record) } : c);
		return (
			<div>
				<Table
					dataSource={list}
					columns={showColumns.filter(c => !notShow.includes(c.key))}
					pagination={getPagination({
						current,
						onChange: this.pageChange,
						total: pagination.total,
						onShowSizeChange: this.pagesizgeChange
					})}
					rowSelection={rowSelection}
					loading={loading.effects[this.queryApi]}
					{...props}
					rowKey="[electricVehicle].licensePlateNumber"
				/>
			</div>
		);
	}
}

export default IndexTable;

