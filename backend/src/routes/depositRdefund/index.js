/**
 * Created by C:\Users\admin on 2019/01/30.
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
			type: 'depositRdefund/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { depositRdefund, loading, dispatch } = this.props;
		const { selectedRowKeys } = depositRdefund;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					depositRdefund={depositRdefund}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'depositRdefundExport'}
				/>
				<Table
					select={this.select}
					depositRdefund={depositRdefund}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'depositRdefundExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ depositRdefund, app, loading }) => ({ depositRdefund, productId: app.productId, loading })
)(Index);
