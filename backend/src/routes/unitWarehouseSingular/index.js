/**
 * Created by C:\Users\admin on 2019/07/24.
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
			type: 'unitWarehouseSingular/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { unitWarehouseSingular, loading, dispatch } = this.props;
		const { selectedRowKeys } = unitWarehouseSingular;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					unitWarehouseSingular={unitWarehouseSingular}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'unitWarehouseSingularExport'}
				/>
				<Table
					select={this.select}
					unitWarehouseSingular={unitWarehouseSingular}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'unitWarehouseSingularExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ unitWarehouseSingular, app, loading }) => ({ unitWarehouseSingular, productId: app.productId, loading })
)(Index);
