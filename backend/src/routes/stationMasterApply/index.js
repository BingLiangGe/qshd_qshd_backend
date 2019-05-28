/**
 * Created by C:\Users\admin on 2019/05/25.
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
			type: 'stationMasterApply/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { stationMasterApply, loading, dispatch } = this.props;
		const { selectedRowKeys } = stationMasterApply;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					stationMasterApply={stationMasterApply}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'stationMasterApplyExport'}
				/>
				<Table
					select={this.select}
					stationMasterApply={stationMasterApply}
					selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    query={this.queryChange}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'stationMasterApplyExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ stationMasterApply, app, loading }) => ({ stationMasterApply, productId: app.productId, loading })
)(Index);
