/**
 * 订单表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link,routerRedux } from 'dva/router';
import { browserHistory } from 'react-router'
import { defaultData } from '../../services/enterpriseOperationRecord';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';

export const columns = [
	// {
	// 	title: '订单号',
	// 	dataIndex: 'chargeOrderNo',
	// 	key: 'chargeOrderNo'
	// },
	{
		title: '操作类型',
		dataIndex: 'operationTypeName',
		key: 'operationTypeName',
	},
    // {
		// title: '订单状态',
		// dataIndex: 'status',
		// key: 'status',
		// render:(text, record) => {
		//   switch (record.status) {
		// 	case '-1':
		// 	  return '过期'
		// 	case '0':
		// 	  return '创建'
		// 	case '1':
		// 	  return '支付中'
		// 	case '2':
		// 	  return '支付完成'
		// 	case '3':
		// 	  return '支付失败'
		// 	case '4':
		// 	  return '使用中'
		// 	case '5':
		// 	  return '订单完成'
		// 	case '6':
		// 	  return '退款中'
		// 	case '7':
		// 	  return '已退款'
		// 	case '8':
		// 	  return '退款失败'
    //   case'9':
    //     return '已丢失'
		// 	default:
		//   }
		// }
    // },
	{
		title: '操作人',
		dataIndex: 'nickName',
		key: 'nickName',
	},
	{
		title: '操作时间',
		dataIndex: 'ctime',
		key: 'ctime',
	},
	{
		title: '金额',
		dataIndex: 'money',
		key: 'money'
	},
	// {
	// 	title: '操作',
	// 	key: 'opt'
	// }
];

@onSetItemDecorator
class WxListTable extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query },
			selectedRowKeys: [],
      enterpriseOperationRecord: {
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
		if (nextProps.enterpriseOperationRecord) {
			this.setState({ enterpriseOperationRecord: nextProps.enterpriseOperationRecord });
		}
		if (nextProps.enterpriseOperationRecord.isMoveIn) {
			this.props.dispatch({ type: 'enterpriseOperationRecord/querySuccess', payload: { isMoveIn: false } });
			this.query();
		}
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}

	onChange = selectedRowKeys => {
		this.props.select(selectedRowKeys);
	};

	onShowSizeChange = (current, size) => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current: 1, size }
		});
	}

	query() {
		// 请求数据
		const { dispatch, query } = this.props;
		const { queryData } = this.state;
		const data = { ...queryData };
		data.query = query;
		dispatch({
			type: 'enterpriseOperationRecord/query',
			payload: data
		});
	}

	pageChange = current => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current }
		});
	}
  goDetails =(res)=> {
	  console.dir(routerRedux)
    console.dir(this.props)
    window.sessionStorage.setItem('enterpriseOperationRecord',JSON.stringify(res))
    browserHistory.push('/enterpriseOperationRecord/'+res.userID)
  }
	renderOpt = (text, record) => {
		return <a  onClick={ ()=>{ this.goDetails(record)}} >详情</a>;
	}

	render() {
		const { enterpriseOperationRecord, selectedRowKeys } = this.state;
		const { loading } = this.props;

		const rowSelection = {
			selectedRowKeys,
			onChange: (selectedRowKeys, selectedRows) => {
				this.setState({ selectedRowKeys });
				this.props.select(selectedRowKeys);
			},
		};

		return (
			<div>
				<Table
					rowSelection={rowSelection}
					dataSource={enterpriseOperationRecord.list}
					columns={this.getColumns(this.columns)}
					pagination={getPagination({
						current: enterpriseOperationRecord.pagination.current ? enterpriseOperationRecord.pagination.current : 1,
						onChange: this.pageChange,
						onShowSizeChange: this.onShowSizeChange,
						total: enterpriseOperationRecord.pagination.total ? enterpriseOperationRecord.pagination.total : 0
					})}
					loading={loading.effects['enterpriseOperationRecord/query']}
					rowKey="id"
				/>
			</div>
		);
	}
}

WxListTable.propTypes = {

};

export default connect(
	({ enterpriseOperationRecord, loading }) => ({ enterpriseOperationRecord, loading, tableDisplay: enterpriseOperationRecord.tableDisplay })
)(WxListTable);

