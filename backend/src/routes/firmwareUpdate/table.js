/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/firmwareUpdate';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment";

export const columns = [
	{
		title: '固件ID',
		key: 'id',
		dataIndex: 'id',
		render: t => t || "---"
	},
	{
		title: '版本名称',
		key: 'name',
		dataIndex: 'name',
		render: t => t || "---"
	},
	{
		title: '版本号',
		key: 'version',
		dataIndex: 'version',
		render: t => t || "---"
	},
	{
		title: '固件类型',
		key: 'type',
		dataIndex: 'type',
		render: t => t === 0 ? "柜子固件" : t === 1 ? "单元仓固件" : "---"
	},
	{
		title: '内容',
		key: 'content',
        dataIndex: 'content',
        width: "8%",
		render: t => t || "---"
	},
	{
		title: '路径',
		key: 'path',
        dataIndex: 'path',
        width: "13%",
		render: t => t || "---"
	},
	{
		title: '下载地址',
		key: 'downLoadUrl',
        dataIndex: 'downLoadUrl',
        width: "13%",
		render: t => t || "---"
	},
	// {
	// 	title: '是否删除',
	// 	key: 'isDeleted',
	// 	dataIndex: 'isDeleted',
	// 	render: t => t === 0 ? "否" : t === 1 ? "是" : "---"
	// },
	{
		title: '创建时间',
		key: 'ctime',
		dataIndex: 'ctime',
		render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
	},
	{
		title: '更新时间',
		key: 'utime',
		dataIndex: 'utime',
		render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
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
		this.queryApi = 'firmwareUpdate/query';
		this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	renderOpt = (text, record) => (
		<div>
			<Link to={`/firmwareUpdate/${record.id}`}>详情</Link>
		</div>
	)

	render() {
		const { select, selectedRowKeys, firmwareUpdate: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

