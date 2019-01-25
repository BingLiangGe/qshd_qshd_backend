/**
 * Created by C:\Users\admin on 2019/01/25.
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
			type: 'abnormalBattery/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { abnormalBattery, loading, dispatch } = this.props;
		const { selectedRowKeys } = abnormalBattery;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					abnormalBattery={abnormalBattery}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'abnormalBatteryExport'}
				/>
				<Table
					select={this.select}
					abnormalBattery={abnormalBattery}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'abnormalBatteryExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ abnormalBattery, app, loading }) => ({ abnormalBattery, productId: app.productId, loading })
)(Index);
