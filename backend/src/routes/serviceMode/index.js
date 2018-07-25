/**
 * 收费模式
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import Modal from './modal';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/serviceMode';

const styles = {
	table: {
	}
};

@shouldComponentUpdate
class ServiceMode extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query }
		};
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}

	onSelect = keys => {
		this.props.dispatch({
			type: 'serviceMode/set',
			payload: {
				selectedRowKeys: keys
			}
		});
	}

	onShowSizeChange = (current, size) => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, size, current: 1 }
		});
	}

	edit = t => {
		if (t && !t.id) return;
		const { dispatch } = this.props;
		dispatch({
			type: 'serviceMode/edit',
			payload: t
		});
	}

	delete = keys => {
		// 删除
		const { dispatch } = this.props;
		dispatch({
			type: 'serviceMode/multiDelete',
			ids: keys,
			kind: 'serviceMode',
		});
	}

	add = () => {
		// 新增一个角色
		const { dispatch } = this.props;
		dispatch({
			type: 'serviceMode/edit',
			payload: {
				id: null,
				remark: '',
				roleName: '',
				productId: 0
			}
		});
	}

	handleOk = t => {
		// 保存更改
		const { dispatch } = this.props;
		const action = {
			type: 'serviceMode/create',
			payload: t
		};
		if (t.id) {
			action.type = 'serviceMode/update';
			action.queryData = this.state.queryData;
		}
		dispatch(action);
	}

	permissionSelect = ids => {
		this.props.dispatch({
			type: 'serviceMode/set',
			payload: {
				permissionIds: ids
			}
		});
	}

	query() {
		// 请求数据
		const { dispatch } = this.props;
		dispatch({
			type: 'serviceMode/query',
			payload: this.state.queryData
		});
	}

	pageChange = page => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, current: page }
		});
	}

	queryChange = data => {
		const { queryData } = this.state;
		this.setState({ queryData: { ...data, size: queryData.size } });
	}

	render() {
		const { serviceMode, loading } = this.props;
		const {
			list, currentItem, selectedRowKeys, total, page, size
		} = serviceMode;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					add={this.add}
					query={this.queryChange}
					delete={this.delete}
					exportTitle="productServiceModeExport"
				/>
				<Table
					list={list}
					total={total}
					page={page}
					onPageChange={this.pageChange}
					edit={this.edit}
					delete={this.delete}
					loading={loading.effects['serviceMode/query']}
					select={this.onSelect}
					selectKeys={selectedRowKeys}
					onShowSizeChange={this.onShowSizeChange}
					exportTitle="productServiceModeExport"
				/>
				<Modal
					data={currentItem}
					onOk={this.handleOk}
					handleCancel={() => this.edit(null)}
				/>
			</div>
		);
	}
}

export default connect(
	({ serviceMode, loading }) => ({ serviceMode, loading })
)(ServiceMode);
