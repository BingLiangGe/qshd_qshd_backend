/**
 * Created by C:\Users\admin on 2018/12/26.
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
			type: 'recordMouth/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { recordMouth, loading, dispatch } = this.props;
		const { selectedRowKeys } = recordMouth;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					recordMouth={recordMouth}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'recordMouthExport'}
				/>
				<Table
					select={this.select}
					recordMouth={recordMouth}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'recordMouthExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ recordMouth, app, loading }) => ({ recordMouth, productId: app.productId, loading })
)(Index);
