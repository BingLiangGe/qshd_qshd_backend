/**
 * Created by C:\Users\admin on 2019/09/09.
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
			type: 'integralRecords/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { integralRecords, loading, dispatch } = this.props;
		const { selectedRowKeys } = integralRecords;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					integralRecords={integralRecords}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'integralRecordsExport'}
				/>
				<Table
					select={this.select}
					integralRecords={integralRecords}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'integralRecordsExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ integralRecords, app, loading }) => ({ integralRecords, productId: app.productId, loading })
)(Index);
