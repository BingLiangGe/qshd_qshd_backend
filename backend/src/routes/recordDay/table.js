/**
 * Created by C:\Users\CH_Wang on 2018/11/13.
 */

import React, { Component } from 'react';
import {Button, Table} from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/recordDay';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';


export const columns = [
  {
    title: '创建时间',
    dataIndex: 'ctime',
    key: 'ctime',
    render: text => text ? moment(text).format('YYYY-MM-DD') : '',
  },
  {
    title: '电柜电量',
    dataIndex: 'electricity',
    key: 'electricity',
  },
  {
    title: '使用电量',
    dataIndex: 'dayuse',
    key: 'dayuse',
  },
	{
		title: '操作',
		key: 'opt',
	}
];


@tableDecorator
@onSetItemDecorator
class Detail extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			defaultQuery: { ...defaultData.query },
			current: 1, size: 20,
		};
		this.queryApi = 'recordDay/query';
		this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	renderOpt = (text, record) => (
		<div>
			{/*<Link to={`/recordDay/${record.sno}`}>详情</Link>*/}
		</div>
	)

	render() {
		const { select, selectedRowKeys, recordDay: { list, pagination }, notShow = [], loading, ...props } = this.props;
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
          // columns = {this.columns}
					pagination={getPagination({
						current,
						onChange: this.pageChange,
						total: pagination.total,
						onShowSizeChange: this.pagesizgeChange
					})}
					rowSelection={rowSelection}
					loading={loading.effects[this.queryApi]}
					{...props}
					rowKey="ctime"
				/>
			</div>
		);
	}
}

export default Detail;

