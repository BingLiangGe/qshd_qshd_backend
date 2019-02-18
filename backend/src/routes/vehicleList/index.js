/**
 * 车辆列表
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Modal from './modal';
import "./index.less";
// import showInHeader from '../../components/decorator/showInHeader';

// @showInHeader(['productSelect'])
@shouldComponentUpdate
class Device extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {},
			showMerchantModel: false
		};
	}
	
	componentDidMount() {
		this.props.dispatch({
			type: "vehicleList/queryMerchant",
			payload: {}
		})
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

	handleOk = t => {
		const _this = this
		// 保存更改
		const { dispatch } = this.props;
		const action = {
			type: 'vehicleList/create',
			payload: {
				name: t.name
			},
			callBack: this.changeMerchantModel
		};
		dispatch(action);
	}

	changeMerchantModel = (bool) => {
		this.setState({ showMerchantModel: bool })
	}

	render() {
		const { queryData, showMerchantModel } = this.state;
		const { vehicleList, loading, dispatch } = this.props;
		const {
			list
		} = vehicleList;
		const { selectedRowKeys } = vehicleList;
		return (
			<div className="content-inner">
				<Filter
					addMerchant={(idx) => this.changeMerchantModel(idx)}
					keys={selectedRowKeys}
					vehicleList={vehicleList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'vehicleListExport'}
				/>
				<Table
					select={this.select}
					vehicleList={vehicleList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'vehicleListExport'}
				/>
				<Modal
					data={showMerchantModel}
					list={list}
					onOk={this.handleOk}
					handleCancel={() => this.changeMerchantModel(false)}
				/>
			</div>
		);
	}
}

export default connect(
	({ vehicleList, app, loading }) => ({ vehicleList, productId: app.productId, loading })
)(Device);
