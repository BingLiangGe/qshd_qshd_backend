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

const columns = [
    {
        title: '固件ID',
        key: 'otaPackageId',
        dataIndex: 'otaPackageId',
        render: t => t || "---"
    },
    {
        title: '规则SNO',
        key: 'otaRuleSno',
        dataIndex: 'otaRuleSno',
        render: t => t || "---"
    },
    {
        title: 'MAC列表',
        key: 'cabinetMacList',
        dataIndex: 'cabinetMacList',
        render: t => t || "---"
    },
    {
        title: '城市列表',
        key: 'cityList',
        dataIndex: 'cityList',
        render: t => t || "---"
    },
    {
        title: '开始时间',
        key: 'beginTime',
        dataIndex: 'beginTime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '结束时间',
        key: 'endTime',
        dataIndex: 'endTime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
];

@tableDecorator
@onSetItemDecorator
class RulesTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			defaultQuery: { ...defaultData.query },
			current: 1, size: 20,
		};
		this.queryApi = 'firmwareUpdate/ruleList';
		this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	// renderOpt = (text, record) => (
	// 	<div>
	// 		<Link to={`/firmwareUpdate/${record.id}`}>详情</Link>
	// 	</div>
	// )

	render() {
		const { select, selectedRowKeys, firmwareUpdate: { ruleList, rulePagination }, notShow = [], loading, ...props } = this.props;
		const { current } = this.state;
		const rowSelection = select ? {
			onChange: this.onChange,
			selectedRowKeys
		} : null;
		return (
			<div>
				<Table
					dataSource={ruleList}
					columns={this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))}
					pagination={getPagination({
						current,
						onChange: this.pageChange,
						total: rulePagination.total,
						onShowSizeChange: this.pagesizgeChange
					})}
					rowSelection={rowSelection}
					loading={loading.effects[this.queryApi]}
					{...props}
					rowKey="otaPackageId"
				/>
			</div>
		);
	}
}

export default RulesTable;

