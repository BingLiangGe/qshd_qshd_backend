/**
 * Created by C:\Users\admin on 2018/12/29.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Modal from './modal';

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
			type: 'monthlyFreezing/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	add = (type) => {
		const { dispatch } = this.props;
		dispatch({
			type: "monthlyFreezing/edit",
			payload: true
		})
	}

	handleOk = ({t, c}) => {
		// 保存更改
		const { dispatch } = this.props;
		const action = {
			type: 'monthlyFreezing/add',
			payload: {
				msg: t,
				callBack: c
			}
		};
		dispatch(action);
	}

	edit = t => {
		if (t && !t.id) return;
		const { dispatch, history } = this.props;
		dispatch({
			type: 'monthlyFreezing/edit',
			payload: t
		});
		if (t) history.push(`/monthlyFreezing/${t.id}`);
	}

	render() {
		const { queryData } = this.state;
		const { monthlyFreezing, loading, dispatch } = this.props;
		const {
			list, currentItem, selectedRowKeys, cityMsg, modalVisible
		} = monthlyFreezing;

		return (
			<div className="content-inner">
				<Filter
					add={this.add}
					keys={selectedRowKeys}
					monthlyFreezing={monthlyFreezing}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'monthlyFreezingExport'}
				/>
				<Table
					add={this.add}
					select={this.select}
					monthlyFreezing={monthlyFreezing}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'monthlyFreezingExport'}
				/>
				<Modal
					data={currentItem}
					list={list}
					loading={loading}
					modalVisible={modalVisible}
					monthlyFreezing={monthlyFreezing}
					cityMsg={cityMsg}
					dispatch={dispatch}
					onOk={this.handleOk}
					handleCancel={() => this.edit(null)}
				/>
			</div>
		);
	}
}

export default connect(
	({ monthlyFreezing, app, loading }) => ({ monthlyFreezing, productId: app.productId, loading })
)(Index);
