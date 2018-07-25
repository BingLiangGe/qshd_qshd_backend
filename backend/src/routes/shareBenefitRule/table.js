import React from 'react';
import { Link } from 'dva/router';
import Table from '../../components/table';
import { query, defaultData } from '../../services/shareBenefitRule';
import { onSetItemDecorator } from '../../components/export';

export const columns = [
	{
		title: '分润规则名称',
		dataIndex: 'shareBenefitRuleName',
		key: 'shareBenefitRuleName'
	},
	{
		title: '分润对象',
		dataIndex: 'operatorName',
		key: 'operatorName'
	},
	{
		title: '对账单首次生成时间',
		dataIndex: 'startTime',
		key: 'startTime'
	},
	{
		title: '对账单生成频率',
		dataIndex: 'frequencyDesc',
		key: 'frequencyDesc'
	},
	{
		title: '修改时间',
		dataIndex: 'utime',
		key: 'utime'
	}
];

@onSetItemDecorator
class MyTable extends Table {

	columns = columns.concat({
		title: '操作',
		key: 'opt',
		render: (text, data) => <Link to={`/shareBenefitRule/${data.id}`}>详情</Link>
	})

	queryData(data) {
		// 调用请求
		return query(data);
	}

	merge() {
		const { current, size } = this.state;
		const { queryData } = this.props;
		const data = {};
		for (const k in queryData) {
			queryData[k] || queryData[k] === 0 ? data[k] = queryData[k] : null;
		}
		return { ...defaultData.query, query: { ...data }, current, size };
	}

	render() {
		const { notShow = [], ...props } = this.props;
		const { dataSource } = this.state;
		return (
			<Table
				dataSource={dataSource}
				columns={this.getColumns((this.columns).filter(c => !notShow.includes(c.key)))}
				pagination={this.pagination}
				{...props}
			/>
		);
	}
}

export default MyTable;
