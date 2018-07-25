/**
 * 设备
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
// import showInHeader from '../../components/decorator/showInHeader';

// @showInHeader(['productSelect'])
@shouldComponentUpdate
class Device extends React.Component {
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
			type: 'batteryList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { batteryList, loading, dispatch } = this.props;
		const { selectedRowKeys } = batteryList;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					batteryList={batteryList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'batteryListExport'}
				/>
				<Table
					select={this.select}
					batteryList={batteryList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'batteryListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ batteryList, app, loading }) => ({ batteryList, productId: app.productId, loading })
)(Device);
