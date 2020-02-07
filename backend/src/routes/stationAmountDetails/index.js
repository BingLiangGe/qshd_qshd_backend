/**
 * Created by C:\Users\Peng on 2020/02/07.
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
			type: 'stationAmountDetails/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { stationAmountDetails, loading, dispatch } = this.props;
		const { selectedRowKeys } = stationAmountDetails;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					stationAmountDetails={stationAmountDetails}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'stationAmountDetailsExport'}
				/>
				<Table
					select={this.select}
					stationAmountDetails={stationAmountDetails}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'stationAmountDetailsExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ stationAmountDetails, app, loading }) => ({ stationAmountDetails, productId: app.productId, loading })
)(Index);
