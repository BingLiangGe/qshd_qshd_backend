/**
 * Created by appAuthor on appTime.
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
			type: 'appNamEapp/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { appNamEapp, loading, dispatch } = this.props;
		const { selectedRowKeys } = appNamEapp;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					appNamEapp={appNamEapp}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'appNamEappExport'}
				/>
				<Table
					select={this.select}
					appNamEapp={appNamEapp}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'appNamEappExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ appNamEapp, app, loading }) => ({ appNamEapp, productId: app.productId, loading })
)(Index);
