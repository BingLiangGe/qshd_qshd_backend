/**
 * Created by C:\Users\admin on 2020/04/29.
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
			type: 'distributionRecord/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { distributionRecord, loading, dispatch } = this.props;
		const { selectedRowKeys } = distributionRecord;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					distributionRecord={distributionRecord}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'distributionRecordExport'}
				/>
				<Table
					select={this.select}
					distributionRecord={distributionRecord}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'distributionRecordExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ distributionRecord, app, loading }) => ({ distributionRecord, productId: app.productId, loading })
)(Index);
