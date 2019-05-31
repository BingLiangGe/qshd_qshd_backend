/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/earlyWarningRecord';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';

export const columns = [
	// {
	// 	title: 'name',
	// 	key: 'name',
	// 	dataIndex: 'name',
	// 	render: (text, record) => {}
	// },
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
		this.queryApi = 'earlyWarningRecord/query';
		this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	renderOpt = (text, record) => (
		<div>
			<Link to={`/earlyWarningRecord/${record.sno}`}>详情</Link>
		</div>
	)

	render() {
		const { select, selectedRowKeys, earlyWarningRecord: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

