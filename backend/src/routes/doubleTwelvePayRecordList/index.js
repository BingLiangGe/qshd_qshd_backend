/**
 * Created by C:\Users\admin on 2019/11/04.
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
			type: 'doubleTwelvePayRecordList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { doubleTwelvePayRecordList, loading, dispatch } = this.props;
		const { selectedRowKeys } = doubleTwelvePayRecordList;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					doubleTwelvePayRecordList={doubleTwelvePayRecordList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'doubleElevenPayRecordListExport'}
				/>
				<Table
					select={this.select}
					doubleTwelvePayRecordList={doubleTwelvePayRecordList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'doubleElevenPayRecordListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ doubleTwelvePayRecordList, app, loading }) => ({ doubleTwelvePayRecordList, productId: app.productId, loading })
)(Index);
