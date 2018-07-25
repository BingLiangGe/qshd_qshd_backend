/**
 * 反馈表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import { defaultData } from '../../services/billList';
import getPagination from '../../components/pagination';


const columns = [
	{
		title: '序号',
		dataIndex: 'index',
		width: 70,
	},
	{
		title: '账单号',
		dataIndex: 'sheetNo',
		key: 'sheetNo',
	},
	{
		title: '分润对象',
		dataIndex: 'operatorName',
		key: 'operatorName',
		width: 120
	},
	{
		title: '账单金额',
		dataIndex: 'totalMoney',
		key: 'totalMoney'
	},
	{
		title: '分润金额',
		dataIndex: 'shareMoney',
		key: 'shareMoney'
	},
	{
		title: '生成时间',
		dataIndex: 'ctime',
		key: 'ctime',
	},
	{
		title: '账单状态',
		dataIndex: 'statusDesc',
		key: 'statusDesc'
	},
	{
		title: '操作',
		key: 'opt'
	}
];

class BillListTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query },
			billList: {
				pagination: {
					current: 1,
					total: 0
				}
			}
		};
		this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
	}

	componentDidMount() {
		this.query();
	}

	componentWillReceiveProps(nextProps) {
		if (nextProps.billList) {
			this.setState({ billList: nextProps.billList });
		}
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}

	onShowSizeChange=(current, size) => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current, size }
		});
	}

	pageChange = current => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current }
		});
	}

	query() {
		// 请求数据
		const { dispatch, query } = this.props;
		const { queryData } = this.state;
		const data = { ...queryData };
		data.query = query;
		dispatch({
			type: 'billList/query',
			payload: data
		});
	}

	renderOpt = (text, record) => {
		return <Link to={`billList/${record.id}`}>详情</Link>;
	}

	render() {
		const { billList } = this.state;
		return (
			<div>
				<Table
					dataSource={billList.list}
					columns={this.columns}
					pagination={getPagination({
						current: billList.pagination.current ? billList.pagination.current : 1,
						onChange: this.pageChange,
						onShowSizeChange: this.onShowSizeChange,
						total: billList.pagination.total ? billList.pagination.total : 0
					})}
					rowKey="id"
				/>
			</div>
		);
	}
}

BillListTable.propTypes = {

};

export default connect(
	({ billList, loading }) => ({ billList, loading })
)(BillListTable);

