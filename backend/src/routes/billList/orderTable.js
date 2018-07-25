/**
 * 订单表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { connect } from 'dva';
import Modal from './modal';
import moment from 'moment';
import { getPayType } from '../../utils/util';
import { defaultData } from '../../services/order';
import getPagination from '../../components/pagination';

const styles = {
	icon: {
		fontSize: '16px',
		marginRight: '1em'
	}
};

export const columns = [
	{
		title: '序号',
		dataIndex: 'index',
		fixed: 'left',
		width: 70,
	},
	{
		title: '订单号',
		dataIndex: 'orderBaseListDto.orderNo',
		key: 'orderNo',
	},
	{
		title: '用户昵称',
		dataIndex: 'orderBaseListDto.userName',
		key: 'userName'
	},
	{
		title: '投放点',
		dataIndex: 'orderBaseListDto.deviceLaunchArea',
		key: 'deviceLaunchArea'
	},
	{
		title: '设备MAC',
		dataIndex: 'orderBaseListDto.deviceMac',
		key: 'deviceMac'
	},
	{
		title: '支付费用',
		render: (text, record) => {
			return `￥${record.orderBaseListDto.pay}`;
		},
		key: 'pay'
	},
	{
		title: '支付时间',
		dataIndex: 'orderBaseListDto.payTime',
		key: 'payTime'
	},
	{
		title: '支付类型',
		render: (text, record) => getPayType(record.orderBaseListDto.payType),
		key: 'payType'
	},
	{
		title: '收费名称',
		dataIndex: 'orderBaseListDto.serviceMode',
		key: 'serviceMode'
	},
	{
		title: '订单状态',
		dataIndex: 'orderStatus',
		key: 'orderStatus'
	},
	{
		title: '操作',
		key: 'opt'
	}
];

class OrderTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query },
			edit: {},
			total: 0,
			page: 0,
			loading: {},
			selectKeys: [],
			isShowModal: false,
			order: {
				pagination: {
					current: 1,
					total: 0
				}
			}
		};
		this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });
	}

	componentWillReceiveProps(nextProps) {
		if (nextProps.order) {
			this.setState({ order: nextProps.order });
		}
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}

	edit = t => {
		if (t == null) {
			this.setState({ isShowModal: false });
			return;
		}
		const { dispatch, history } = this.props;
		dispatch({
			type: 'order/detail',
			payload: t
		});
		this.setState({ isShowModal: true });
	}

	query() {
		// 请求数据
		const { dispatch, query } = this.props;
		const queryData = { ...this.state.queryData };
		dispatch({
			type: 'billList/billOrderList',
			payload: { ...queryData, ...query }
		});
	}

	pageChange = page => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, currentPage: page }
		});
	}

	pagesizgeChange = (current, size) => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, currentPage: current, pagesize: size }
		});
	}

	renderOpt = (text, record) => {
		return <a onClick={() => this.edit(record.orderBaseListDto.orderNo)}>详情</a>;
	}

	render() {
		const { order, isShowModal } = this.state;

		return (
			<div>
				<Table
					dataSource={order.list}
					columns={this.columns}
					pagination={getPagination({
						current: order.pagination.current ? order.pagination.current : 1,
						onChange: this.pageChange,
						total: order.pagination.total ? order.pagination.total : 0,
						onShowSizeChange: this.pagesizgeChange
					})}
					rowKey="id"
				/>
				<Modal
					isShowModal={isShowModal}
					data={order.data}
					handleCancel={() => this.edit(null)}
				/>
			</div>
		);
	}
}

OrderTable.propTypes = {

};

export default connect(
	({ billList, order, loading }) => ({ billList, order, loading })
)(OrderTable);

