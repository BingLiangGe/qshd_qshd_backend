/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { defaultData } from '../../services/batteryStation';
import getPagination from '../../components/pagination';
import { tableDecorator } from '../../components/tableDecorator';

export const columns = [
	{
		title: '柜门编号',
		dataIndex: 'serial',
		key: 'serial',
	},
	{
		title: '柜门状态',
		dataIndex: 'status',
		render: v => !v ? '正常' : '故障',
		key: 'status'
	},
	{
		title: '是否有电池',
		dataIndex: 'isBatteryInside',
		render: v => v ? '是' : '否',
		key: 'isBatteryInside'
	},
	{
		title: '电池条码',
		dataIndex: 'barCode',
		key: 'barCode'
	},
	{
		title: '电池容量',
		dataIndex: 'power',
		key: 'power'
	},
  {
    title: '操作',
    dataIndex: 'ctrlType',
    key: 'ctrlType'
  },
];

@tableDecorator
class StationTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			defaultQuery: { ...defaultData.query },
		};
		this.queryApi = 'batteryStation/queryDoors';
	}

	columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

	render() {
		const { batteryStation: { doorList, doorListPagination }, loading, ...props } = this.props;
		const { current } = this.state;
		return (
			<div>
				<Table
					dataSource={doorList}
					columns={this.columns}
					pagination={getPagination({
						current,
						onChange: this.pageChange,
						total: doorListPagination.total,
						onShowSizeChange: this.pagesizgeChange
					})}
					loading={loading.effects[this.queryApi]}
					{...props}
					rowKey="sno"
				/>
			</div>
		);
	}
}

StationTable.propTypes = {

};

export default StationTable;

