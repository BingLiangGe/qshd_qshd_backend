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
			type: 'workOrderClassManage/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { workOrderClassManage, loading, dispatch } = this.props;
		const { selectedRowKeys } = workOrderClassManage;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					workOrderClassManage={workOrderClassManage}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'workOrderClassManageExport'}
				/>
				<Table
					select={this.select}
					workOrderClassManage={workOrderClassManage}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'workOrderClassManageExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ workOrderClassManage, app, loading }) => ({ workOrderClassManage, productId: app.productId, loading })
)(Index);
