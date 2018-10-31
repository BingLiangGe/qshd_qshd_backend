/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import {dayToMoment} from "../../components/dateRange";

@shouldComponentUpdate
class Index extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {

      },
		};
	}

	queryChange = queryData => {
		this.setState({ queryData });
	}

	select = selectedRowKeys => {
		this.props.dispatch({
			type: 'batteryLose/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { batteryLose, loading, dispatch } = this.props;
		const { selectedRowKeys } = batteryLose;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					batteryLose={batteryLose}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'batteryLoseExport'}
				/>
				<Table
					select={this.select}
					batteryLose={batteryLose}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'batteryLoseExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ batteryLose, app, loading }) => ({ batteryLose, productId: app.productId, loading })
)(Index);
