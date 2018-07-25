/**
 * 故障级别表格
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table, Select, Icon } from 'antd';
import { connect } from 'dva';
import Modal from './modal';
import { defaultData } from '../../services/datapoint';
import getPagination from '../../components/pagination';
import showInHeader from '../../components/decorator/showInHeader';

const Option = Select.Option;

@showInHeader(['productSelect'])
class DatapointTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query },
			showModal: false,
			datapoint: {
				pagination: {
					current: 1,
					total: 0
				}
			}
		};
	}

	componentDidMount() {
		this.productChange(this.props.productId);
	}

	componentWillReceiveProps(nextProps) {
		if (nextProps.datapoint) {
			this.setState({ datapoint: nextProps.datapoint });
		}
		if (nextProps.productId !== this.props.productId) {
			this.productChange(nextProps.productId);
		}
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}

	changeSelect = (value, id) => {
		this.props.dispatch({
			type: 'datapoint/update',
			payload: {
				id,
				rank: value,

			}
		});
	}

	query(value) {
		// 请求数据
		const { dispatch } = this.props;
		const queryData = { ...this.state.queryData, ...value };
		dispatch({
			type: 'datapoint/query',
			payload: queryData
		});
	}

	pageChange = page => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current: page }
		});
	}

	pagesizgeChange = (current, size) => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current, size }
		});
	}

	productChange = c => {
		const { queryData } = this.state;
		this.setState({ queryData: {
			...queryData,
			query: { productId: c }
		} });
	}

	renderOpt = (text, record) => {
		return (
			<Select style={{ width: '10em' }} value={record.rank} onChange={val => this.changeSelect(val, record.id)} >
				<Option value={1}>级别1</Option>
				<Option value={2}>级别2</Option>
				<Option value={3}>级别3</Option>
			</Select>
		);
	}

	render() {
		const { datapoint, showModal } = this.state;
		const columns = [
			{
				title: '序号',
				dataIndex: 'index',
				fixed: 'left',
				width: 70,
			},
			{
				title: '标示名',
				dataIndex: 'idetitfyName',
				key: 'idetitfyName',
			},
			{
				title: '显示名称',
				dataIndex: 'showName',
				key: 'showName'
			},
			{
				title: '读写类型',
				dataIndex: 'readWriteType',
				key: 'readWriteType'
			},
			{
				title: '数据类型',
				dataIndex: 'dataType',
				key: 'dataType'
			},
			{
				title: '备注',
				dataIndex: 'remark',
				key: 'remark'
			},
			{
				title: <span onClick={() => { this.setState({ showModal: true }); }} style={{ cursor: 'pointer' }}>告警级别<Icon type="question" style={{ color: 'red' }} /></span>,
				key: 'opt'
			}
		].map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt });

		return (
			<div>
				<Table
					dataSource={datapoint.list}
					columns={columns}
					pagination={getPagination({
						current: datapoint.pagination.current ? datapoint.pagination.current : 1,
						onChange: this.pageChange,
						total: datapoint.pagination.total ? datapoint.pagination.total : 0,
						onShowSizeChange: this.pagesizgeChange
					})}
					rowKey="id"
				/>
				<Modal showModal={showModal} handleCancel={() => { this.setState({ showModal: false }); }} />
			</div>
		);
	}
}

DatapointTable.propTypes = {

};

export default connect(
	({ datapoint, app }) => ({ datapoint, productId: app.productId })
)(DatapointTable);

