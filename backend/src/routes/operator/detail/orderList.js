/**
 * 订单管理列表
 */
import React from 'react';
import { connect } from 'dva';
import { listByOperator, defaultData, detail } from '../../../services/order';
import OrderTable from '../../order/table';

class OrderList extends OrderTable {

	// componentWillReceiveProps(nextProps) {
	// 	if (nextProps.operatorId !== this.props.operatorId) {
	// 		this.setState(this.defaultState);
	//   }
	// }

	queryData(data) {
		// 调用请求
		return listByOperator(data);
	}

	merge() {
		const { current, size } = this.state;
		const { queryData } = this.props;
		const data = {};
		for (const k in queryData) {
			queryData[k] || queryData[k] === 0 ? data[k] = queryData[k] : null;
		}
		return { ...defaultData.query, query: { ...data }, currentPage: current, current, pagesize: size, size };
	}
}

export default connect(
	({ order, loading, app }) => ({ order, loading, permissions: app.user.permissions })
)(OrderList);
