/**
 * Created by C:\Users\admin on 2019/06/25.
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
			type: 'monthlyAccount/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { monthlyAccount, loading, dispatch } = this.props;
		const { selectedRowKeys } = monthlyAccount;

		return (
			<div className="content-inner">
				{/* <Filter
					keys={selectedRowKeys}
					monthlyAccount={monthlyAccount}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'monthlyAccountExport'}
				/> */}
				<Table
					select={this.select}
					monthlyAccount={monthlyAccount}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'monthlyAccountExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ monthlyAccount, app, loading }) => ({ monthlyAccount, productId: app.productId, loading })
)(Index);
