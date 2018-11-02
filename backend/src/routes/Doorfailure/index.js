/**
 * Created by C:\Users\10676 on 2018/10/30.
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
			type: 'Doorfailure/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { Doorfailure, loading, dispatch } = this.props;
		const { selectedRowKeys } = Doorfailure;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					Doorfailure={Doorfailure}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'DoorfailureExport'}
				/>
				<Table
					select={this.select}
					Doorfailure={Doorfailure}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'DoorfailureExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ Doorfailure, app, loading }) => ({ Doorfailure, productId: app.productId, loading })
)(Index);
