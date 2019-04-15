/**
 * Created by C:\Users\admin on 2019/04/03.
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
			type: 'otaDeviceList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { otaDeviceList, loading, dispatch } = this.props;
		const { selectedRowKeys } = otaDeviceList;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					otaDeviceList={otaDeviceList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'otaDeviceListExport'}
				/>
				<Table
					select={this.select}
					otaDeviceList={otaDeviceList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'otaDeviceListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ otaDeviceList, app, loading }) => ({ otaDeviceList, productId: app.productId, loading })
)(Index);
