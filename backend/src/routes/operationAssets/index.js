/**
 * Created by C:\Users\admin on 2019/11/20.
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
			type: 'operationAssets/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { operationAssets, loading, dispatch } = this.props;
		const { selectedRowKeys } = operationAssets;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					operationAssets={operationAssets}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'operationAssetsExport'}
				/>
				<Table
					select={this.select}
					operationAssets={operationAssets}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'operationAssetsExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ operationAssets, app, loading }) => ({ operationAssets, productId: app.productId, loading })
)(Index);
