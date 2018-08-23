/**
 * 设备表格
 */
import React, { Component } from 'react';
import { Table, Popconfirm, message } from 'antd';
import { connect } from 'dva';
import Modal from './modal';
import { detail, defaultData, finish, api as apiPaths } from '../../services/order';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { isBoliweiVersion } from '../../components/permissionControl';
import { isSuccess } from '../../configs/error';

export const columns = [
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
		title: '租借地点',
		dataIndex: 'leaseLocation',
		key: 'leaseLocation'
	},
	{
		title: '电池条码',
		dataIndex: 'barCode',
		key: 'barCode'
	},
	// {
	// 	title: '投放点',
	// 	dataIndex: 'orderBaseListDto.deviceLaunchArea',
	// 	key: 'deviceLaunchArea'
	// },
	// {
	// 	title: '设备MAC',
	// 	dataIndex: 'orderBaseListDto.deviceMac',
	// 	key: 'deviceMac'
	// },
	{
		title: '支付费用',
		dataIndex: 'orderBaseListDto.pay',
		render: text => `￥${text}`,
		key: 'pay'
	},
	// {
	// 	title: '支付时间',
	// 	dataIndex: 'orderBaseListDto.payTime',
	// 	key: 'payTime'
	// },
	// {
	// 	title: '支付类型',
	// 	dataIndex: 'payTypeDesc',
	// 	key: 'payTypeDesc'
	// },
	// {
	// 	title: '收费名称',
	// 	dataIndex: 'orderBaseListDto.serviceMode',
	// 	key: 'serviceMode'
	// },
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

@connect(({ order }) => ({ order }))
@tableDecorator
@onSetItemDecorator
class OrderTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			defaultQuery: { ...defaultData.query },
			current: 1,
			size: 10
		};
		this.isBoliwei = isBoliweiVersion(props.permissions, apiPaths.finish);
		this.queryApi = 'order/query';
	}

	columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

	edit = async orderNo => {
		if (!orderNo) {
			this.setState({ isShowModal: false });
			return;
		}
		const res = await detail(orderNo);
		if (isSuccess(res)) {
			this.setState({ isShowModal: true, edit: res.data });
		}
	}

	finsh = async orderNo => {
		const res = await finish(orderNo);
		if (res.code === '200') {
			message.success('订单已结束');
			this.query();
		} else message.error(res.message);
	}

	query = () => {
		// 请求数据
		const { dispatch, queryData } = this.props;
		const { current, size, defaultQuery } = this.state;
		dispatch({
			type: this.queryApi,
			payload: { ...defaultQuery, ...queryData, currentPage: current, pagesize: size }
		});
	};

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	showColumns = columns.map(c => c.key === 'opt' ? { ...c, render: (text, record) => this.renderOpt(text, record) } : c);

	renderOpt = (text, record) => {
		const isBoliwei = isBoliweiVersion(this.props.permissions, apiPaths.finish);
		return (
			<div>
				{/* {(record.orderBaseListDto && record.orderBaseListDto.status === 4 && isBoliwei) && ( */}
				{(record.orderBaseListDto && record.orderBaseListDto.status === 4) && (
					<Popconfirm title="确定终止正在使用的订单吗？" onConfirm={() => this.finsh(record.orderBaseListDto.orderNo)} okText="确定" cancelText="取消">
						<a style={{ marginRight: '10px' }}>结束订单</a>
					</Popconfirm>
				)}
				<a onClick={() => this.edit(record.orderBaseListDto.orderNo)}>详情</a>
			</div>
		);
	}

	render() {
		const { select, selectedRowKeys, order: { list = [], pagination }, notShow = [], loading, permissions, ...props } = this.props;
		const { current, isShowModal, edit } = this.state;
		const rowSelection = select ? {
			onChange: this.onChange,
			selectedRowKeys
		} : null;
		return (
			<div>
				<Table
					dataSource={list}
					columns={this.getColumns(this.showColumns.filter(c => !notShow.includes(c.key)))}
					pagination={getPagination({
						current,
						onChange: this.pageChange,
						total: pagination.total,
						onShowSizeChange: this.pagesizgeChange
					})}
					rowSelection={rowSelection}
					// loading={loading.effects[this.queryApi]}
					{...props}
					rowKey="sno"
				/>
				<Modal
					isShowModal={isShowModal}
					data={edit}
					permissions={permissions}
					handleCancel={() => this.edit(null)}
				/>
			</div>
		);
	}
}

OrderTable.propTypes = {

};

export default OrderTable;

