/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';

@shouldComponentUpdate
class Index extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {},
		};
	}

	queryChange = queryData => {
		this.setState({ queryData });
	}

	select = selectedRowKeys => {
		this.props.dispatch({
			type: 'workOrderList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { workOrderList, loading, dispatch } = this.props;
		const { selectedRowKeys } = workOrderList;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					workOrderList={workOrderList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'workOrderListExport'}
				/>
				<Table
					select={this.select}
					workOrderList={workOrderList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'workOrderListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ workOrderList, app, loading }) => ({ workOrderList, productId: app.productId, loading })
)(Index);
