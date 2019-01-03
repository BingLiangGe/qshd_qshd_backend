/**
 * Created by C:\Users\admin on 2018/12/29.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Modal from './modal';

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
			type: 'monthlyFreezing/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	add = () => {
		const { dispatch } = this.props;
		dispatch({
			type: 'monthlyFreezing/edit',
			payload: {
				id: null,
				name: ''
			}
		});
		dispatch({
			type: 'monthlyFreezing/set',
			payload: {
				modalVisible: undefined
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { monthlyFreezing, loading, dispatch } = this.props;
		const {
			list, selectedRowKeys, cityMsg, modalVisible
		} = monthlyFreezing;

		return (
			<div className="content-inner">
				<Filter
					add={this.add}
					status={1}
					keys={selectedRowKeys}
					monthlyFreezing={monthlyFreezing}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'monthlyFreezingExport'}
				/>
				<Table
					status={1}
					select={this.select}
					monthlyFreezing={monthlyFreezing}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'monthlyFreezingExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ monthlyFreezing, app, loading }) => ({ monthlyFreezing, productId: app.productId, loading })
)(Index);
