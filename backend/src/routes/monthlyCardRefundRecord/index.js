/**
 * Created by C:\Users\admin on 2019/02/13.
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
	//test
	
	componentDidMount() {
		this.props.dispatch({
			type: "monthlyFreezing/getCity",
			payload: {}
		})
	}

	queryChange = queryData => {
		this.setState({ queryData });
	}

	select = selectedRowKeys => {
		this.props.dispatch({
			type: 'monthlyCardRefundRecord/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { monthlyCardRefundRecord, monthlyFreezing, loading, dispatch } = this.props;
		const { selectedRowKeys } = monthlyCardRefundRecord;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					monthlyCardRefundRecord={monthlyCardRefundRecord}
					monthlyFreezing={monthlyFreezing}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'monthlyCardRefundRecordExport'}
				/>
				<Table
					select={this.select}
					monthlyCardRefundRecord={monthlyCardRefundRecord}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'monthlyCardRefundRecordExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ monthlyCardRefundRecord, monthlyFreezing, app, loading }) => ({ monthlyCardRefundRecord, monthlyFreezing, productId: app.productId, loading })
)(Index);
