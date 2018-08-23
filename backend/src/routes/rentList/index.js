/**
 * Created by lcchen on 2018/08/20.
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
			type: 'rentList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { rentList, loading, dispatch } = this.props;
		const { selectedRowKeys } = rentList;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					rentList={rentList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'rentListExport'}
				/>
				<Table
					select={this.select}
					rentList={rentList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'rentListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ rentList, app, loading }) => ({ rentList, productId: app.productId, loading })
)(Index);
