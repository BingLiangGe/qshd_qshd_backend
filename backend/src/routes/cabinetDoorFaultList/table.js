/**
 * Created by C:\Users\Micheal.chen on 2018/10/29.
 */

import React, { Component } from 'react';
import { Table, Button, message } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/cabinetDoorFaultList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';
export const columns = [
	{
		title: '站点名称',
		key: 'name',
		dataIndex: 'name',
		// render: (text, record) => {}
	},
	{
		title: '仓门编号',
		key: 'serial',
		dataIndex: 'serial',
		// render: (text, record) => {}
	},
	{
		title: '故障时间',
		key: 'utime',
		dataIndex: 'utime',
		render: text => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : '',
	},
	{
		title: '操作',
		key: 'doorEnable',
		dataIndex: 'doorEnable',
	}
];

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			defaultQuery: { ...defaultData.query },
			dateText: '处理故障',
			current: 1, size: 10,

		};
		this.queryApi = 'cabinetDoorFaultList/query';
		this.columns = columns.map(c => c.key === 'doorEnable' ? { ...c, render: this.renderOpt } : c);
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};
	onChanges = (mac, serial) => {
		const { dispatch } = this.props;
		dispatch({
			type: 'cabinetDoorFaultList/setCabinet',
			payload: {
				mac: mac,
				ctrlType: 0,
				doors: [
					{
						idx: serial
					}
				]
			}
		});

	};

	renderOpt = (text, record) => (
		console.log(record, text),
		<Button type="primary" onClick={val => this.onChanges(record.mac, record.serial)}>
			{text == 1 ? '设为正常' : ''}
		</Button>

	)

	render() {
		const { select, selectedRowKeys, cabinetDoorFaultList: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

