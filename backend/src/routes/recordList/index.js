/**
 * Created by C:\Users\admin on 2018/12/25.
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
			type: 'recordList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { recordList, loading, dispatch } = this.props;
		const { selectedRowKeys } = recordList;

		return (
			<div className="content-inner">
				<Filter
					titleText="历史返惠"
					keys={selectedRowKeys}
					recordList={recordList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'recordListExport'}
				/>
				<Table
					select={this.select}
					recordList={recordList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'recordListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ recordList, app, loading }) => ({ recordList, productId: app.productId, loading })
)(Index);
