/**
 * 车辆详情列表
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
			type: 'vehicleList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	componentWillMount() {

	}

	render() {
		const { queryData } = this.state;
		const { vehicleList, loading, dispatch, params: { id } } = this.props;
		const { selectedRowKeys } = vehicleList;
		return (
			<div className="content-inner">
				<Filter
					status={id}//status=1代表是详情进入的
					keys={selectedRowKeys}
					vehicleList={vehicleList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'vehicleListExport'}
				/>
				<Table
					status={id}//status=1代表是详情进入的
					select={this.select}
					vehicleList={vehicleList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'vehicleListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ vehicleList, app, loading }) => ({ vehicleList, productId: app.productId, loading })
)(Device);
