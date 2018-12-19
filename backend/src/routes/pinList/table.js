/**
 * 反馈表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import moment from 'moment';
import _ from 'lodash';
import getPagination from '../../components/pagination';

const columns = [
	{
		title: '订单编号',
		dataIndex: 'orderNo',
		key: 'orderNo',
	},
	{
		title: '创建时间',
		dataIndex: 'ctime',
		render: (text) => {
			return moment(text.ctime).format('YYYY-MM-DD HH:mm:ss');
		},
		key: 'ctime',
	},
	{
		title: '用户id',
		dataIndex: 'userId',
		key: 'userId'
	},
	{
		title: '用户昵称',
		dataIndex: 'userNickName',
		key: 'userNickName'
	},
	{
		title: '站点',
		dataIndex: 'cabinetName',
		key: 'cabinetName',
	},
	{
		title: '归还电池',
		dataIndex: 'inBarSn',
		key: 'inBarSn'
	},
	{
		title: '借出电池',
		dataIndex: 'outBarSn',
		key: 'outBarSn'
	},
	{
		title: '归还状态',
		dataIndex: 'inOrderStatusStr',
		key: 'inOrderStatusStr'
	},
	{
		title: '借出状态',
		dataIndex: 'outOrderStatusStr',
		key: 'outOrderStatusStr'
	},
	{
		title: '更新时间',
		dataIndex: 'utime',
		render: (text) => {
			return moment(text.utime).format('YYYY-MM-DD HH:mm:ss');
		},
		key: 'utime'
	},
	// {
	// 	title: '操作',
	// 	key: 'opt'
	// }
];

class pinListTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			currentPage: 1,
			pagesize: 10,
		};
		this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
	}

	componentWillMount() {
		this.query();
	}

	componentWillReceiveProps(nextProps) {
		if (!_.isEqual(nextProps.queryData, this.props.queryData)) {
			this.setState({ currentPage: 1 });
		}
	}
	componentDidUpdate(prevProps, prevState) {
		const { currentPage, pagesize } = this.state;
		const { queryData } = this.props;
		if (!_.isEqual(prevProps.queryData, queryData) || currentPage !== prevState.currentPage || pagesize !== prevState.pagesize) {
			this.query();
		}
	}

	query() {
		const { dispatch, queryData } = this.props;
		const { currentPage, pagesize } = this.state;
		dispatch({
			type: 'pinList/query',
			payload: { currentPage, pagesize, query: queryData }
		});
	}

	pageChange = currentPage => {
		this.setState({ currentPage });
	}
	pageSizeChange = (currentPage, pagesize) => {
		this.setState({ currentPage: 1, pagesize });
	}
	renderOpt = (text, record) => {
		return <Link to={`pinList/${record.id}/${record.isMobile}`}>详情</Link>;
	}

	render() {
		const { pinList, loading } = this.props;
		const { list, pagination: { currentPage, total } } = pinList;
		return (
			<div>
				<Table
					dataSource={list}
					columns={this.columns}
					pagination={getPagination({
						total,
						currentPage,
						onChange: this.pageChange,
						onShowSizeChange: this.pageSizeChange,
					})}
					loading={loading.effects['pinList/query']}
					rowKey="id"
				/>
			</div>
		);
	}
}

pinListTable.propTypes = {

};

export default connect(
	({ pinList, loading }) => ({ pinList, loading })
)(pinListTable);

