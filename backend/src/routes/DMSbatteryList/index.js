/**
 * Created by C:\Users\admin on 2019/03/08.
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
			type: 'DMSbatteryList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { DMSbatteryList, loading, dispatch } = this.props;
		const { selectedRowKeys } = DMSbatteryList;

		return (
			<div className="content-inner">
				<Filter
					refund={() => {
						dispatch({
							type: 'DMSbatteryList/refund'
						});
					}}
					loading={loading}
					keys={selectedRowKeys}
					DMSbatteryList={DMSbatteryList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'DMSbatteryListExport'}
				/>
				<Table
					select={this.select}
					DMSbatteryList={DMSbatteryList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'DMSbatteryListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ DMSbatteryList, app, loading }) => ({ DMSbatteryList, productId: app.productId, loading })
)(Index);
