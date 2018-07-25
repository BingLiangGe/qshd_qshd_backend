/**
 * 订单表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { connect } from 'dva';
import Modal from './modal';
import moment from 'moment';
import { defaultData } from '../../services/message';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';

export const columns = [
	{
		title: '标题',
		dataIndex: 'title',
		key: 'title',
	},
	{
		title: '内容',
		dataIndex: 'content',
		key: 'content'
	},
	{
		title: '',
		dataIndex: 'sentPerson',
		key: 'peo'
	},
	{
		dataIndex: 'time',
		render: text => {
			return moment(text).format('YYYY-MM-DD HH:mm:ss');
		},
		key: 'ctime'
	},
	{
		title: '操作',
		key: 'opt'
	}
];

@onSetItemDecorator
class MessageTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query },
			edit: {},
			detailData: null,
			message: {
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
		if (nextProps.message) {
			this.setState({ message: nextProps.message });
		}
	}
	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}


	edit = t => {
		if (t == null) {
			this.setState({ detailData: null });
		} else {
			this.setState({ detailData: t.record });
		}
	}

	query() {
		// 请求数据
		const { dispatch, query } = this.props;
		delete this.state.queryData.type; // 避免这个state的type属性把index的覆盖掉
		const queryData = { ...query, ...this.state.queryData, };
		// 编辑请求数据的结构
		const data = {};
		data.current = queryData.current;
		data.size = queryData.size;
		delete queryData.current;
		delete queryData.size;
		data.query = queryData;
		dispatch({
			type: 'message/query',
			payload: data
		});
	}


	pageChange = current => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current }
		});
	}
	pageSizeChange = (current, size) => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current, size }
		});
	}
	changeTitle = () => {
		const { query: { type } } = this.props;
		const idxp = this.columns.findIndex((v) => { return v.key === 'peo'; });
		const idxt = this.columns.findIndex((v) => { return v.key === 'ctime'; });
		if (type === 1) {
			this.columns[idxp].title = '发件人';
			this.columns[idxt].title = '接收时间';
		} else {
			this.columns[idxp].title = '收件人';
			this.columns[idxp].dataIndex = 'recepit';
			this.columns[idxt].title = '推送时间';
		}
	}
	renderOpt = (text, record) => {
		return <a onClick={() => this.edit({ record })}>详情</a>;
	}

	render() {
		const { edit, message, detailData } = this.state;
		this.changeTitle();
		return (
			<div>
				<Table
					dataSource={message.list}
					columns={this.getColumns(this.columns)}
					pagination={getPagination({
						current: message.pagination.current ? message.pagination.current : 1,
						onChange: this.pageChange,
						onShowSizeChange: this.pageSizeChange,
						total: message.pagination.total ? message.pagination.total : 0
					})}
					rowKey="id"
				/>
				<Modal
					data={detailData}
					handleCancel={() => this.edit(null)}
				/>
			</div>
		);
	}
}

MessageTable.propTypes = {

};

export default connect(
	({ message, loading }) => ({ message, loading })
)(MessageTable);

