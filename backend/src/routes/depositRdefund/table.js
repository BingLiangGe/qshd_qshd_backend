/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/depositRdefund';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment";

export const columns = [
	{
		title: '押金单号',
		key: 'tradeNo',
		dataIndex: 'tradeNo',
		render: (text, record) => text || "---",
	},
	{
		title: '申请时间',
		key: 'ctime',
		dataIndex: 'ctime',
		render: (text, record) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---",
	},
	{
		title: '用户ID',
		key: 'userId',
		dataIndex: 'userId',
		render: (text, record) => text || "---",
	},
	{
		title: '所属城市',
		key: 'city',
		dataIndex: 'city',
		render: (text, record) => text || "---",
	},
	{
		title: '状态',
		key: 'code',
		dataIndex: 'code',
		render: (text, record) => text === "SUCCESS" ? "成功" : text === "FAIL" ? "失败" : "---",
	},
	{
		title: '失败原因',
		key: 'remake',
		dataIndex: 'remake',
		render: (text, record) => text || "---",
	},
	{
		title: '操作',
		key: 'opt',
	}
];

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			defaultQuery: { ...defaultData.query },
			current: 1, size: 20,
		};
		this.queryApi = 'depositRdefund/query';
		this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	renderOpt = (text, record) => (
		<div>
			<Link to={`/depositRdefund/${record.id}`}>详情</Link>
		</div>
	)

	render() {
		const { select, selectedRowKeys, depositRdefund: { list, pagination }, notShow = [], loading, ...props } = this.props;
		const { current } = this.state;
		const rowSelection = select ? {
			onChange: this.onChange,
			selectedRowKeys
		} : null;
		return (
			<div>
				<Table
					dataSource={list}
					columns={this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))}
					pagination={getPagination({
						current,
						onChange: this.pageChange,
						total: pagination.total,
						onShowSizeChange: this.pagesizgeChange
					})}
					rowSelection={rowSelection}
					loading={loading.effects[this.queryApi]}
					{...props}
					rowKey="id"
				/>
			</div>
		);
	}
}

export default IndexTable;

