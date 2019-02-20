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
			type: 'recordMouth/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	componentWillMount() {

	}

	render() {
		const { queryData } = this.state;
		const { recordMouth, loading, dispatch, params: { id } } = this.props;
		const { selectedRowKeys } = recordMouth;
		return (
			<div className="content-inner">
				<Filter
					status={id}//status=1代表是详情进入的
					keys={selectedRowKeys}
					recordMouth={recordMouth}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'recordMouthExport'}
				/>
				<Table
					status={id}//status=1代表是详情进入的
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
)(Device);
