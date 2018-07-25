/**
 * 角色表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import moment from 'moment';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';

export const columns = [
	{
		title: '收费名称',
		dataIndex: 'serviceMode',
		key: 'serviceMode',
	},
	{
		title: '收费类型',
		dataIndex: 'serviceType',
		key: 'serviceType'
	},
	{
		title: '所属产品',
		dataIndex: 'product',
		key: 'product'
	},
	{
		title: '使用设备数',
		dataIndex: 'deviceCount',
		key: 'deviceCount'
	},
	{
		title: '修改时间',
		dataIndex: 'uTime',
		key: 'uTime',
		render: text => moment(text).format('YYYY-MM-DD HH:mm:ss')
	},
	{
		title: '操作',
		key: 'opt'
	}
];

@onSetItemDecorator
class MyTable extends Component {
	constructor(props, context) {
		super(props, context);

		this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	renderOpt = (text, record) => {
		return <a onClick={() => this.props.edit(record)}>详情</a>;
	}

	render() {
		const { list, edit, selectKeys, total, page, onPageChange, onShowSizeChange, ...props } = this.props;
		const rowSelection = edit ? {
			onChange: this.onChange,
			selectedRowKeys: selectKeys
		} : null;
		return (
			<Table
				dataSource={list}
				columns={this.getColumns(this.columns)}
				pagination={getPagination({
					current: page,
					onChange: onPageChange,
					onShowSizeChange,
					total
				})}
				rowSelection={rowSelection}
				{...props}
				rowKey="id"
			/>
		);
	}
}

MyTable.propTypes = {

};

export default MyTable;
