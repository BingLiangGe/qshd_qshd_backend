/**
 * 收费模式
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { message } from 'antd';
import Modal from './modal';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/deviceLaunchArea';

@shouldComponentUpdate
class DeviceLaunchArea extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: defaultData.query
		};
	}

	componentDidMount() {
		const { dispatch } = this.props;
		dispatch({
			type: 'deviceLaunchArea/query',
			payload: {
				query: { selfOperating: true },
				current: 1,
				size: 20,
			}
		});
	}

	async componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}

	onSelect = keys => {
		this.props.dispatch({
			type: 'deviceLaunchArea/set',
			payload: {
				selectedRowKeys: keys
			}
		});
	}

	edit = t => {
		if (t && !t.id) return;
		const { dispatch, history } = this.props;
		dispatch({
			type: 'deviceLaunchArea/edit',
			payload: t
		});
		t ? history.push(`/deviceLaunchArea/${t.id}/${this.filter.state.selfOperating}`) : null;
	}

	delete = (keys, queryData) => {
		// 删除
		const { dispatch } = this.props;
		dispatch({
			type: 'deviceLaunchArea/multiDelete',
			ids: keys,
			queryData: { ...queryData },
			kind: 'deviceLaunchArea',
		});
	}

	add = () => {
		// 新增一个角色
		const { dispatch } = this.props;
		dispatch({
			type: 'deviceLaunchArea/edit',
			payload: {
				id: null,
				remark: '',
				roleName: ''
			}
		});
	}

	handleOk = t => {
		// 保存更改
		const { dispatch } = this.props;
		const action = {
			type: 'deviceLaunchArea/create',
			payload: t
		};
		if (t.id) {
			action.type = 'deviceLaunchArea/update';
		}
		dispatch(action);
	}

	permissionSelect = ids => {
		this.props.dispatch({
			type: 'deviceLaunchArea/set',
			payload: {
				permissionIds: ids
			}
		});
	}

	query() {
		// 请求数据
		const { dispatch } = this.props;
		dispatch({
			type: 'deviceLaunchArea/query',
			payload: this.state.queryData
		});
	}

	pageChange = current => {
		const { queryData } = this.state;
		this.setState({ queryData: { ...queryData, current } });
	}

	showSizeChange = (current, size) => {
		const { queryData } = this.state;
		this.setState({ queryData: { ...queryData, size, current: 1 } });
	}

    queryChange = newQueryData => {
        const { queryData } = this.state
        if (newQueryData.random !== queryData.random) {
            this.setState({ queryData: { ...queryData, ...newQueryData } });
        } else {
            this.setState({ queryData: newQueryData });
        }
    }

	render() {
		const { deviceLaunchArea, loading, dispatch } = this.props;
		const { list, currentItem, selectedRowKeys, total, page } = deviceLaunchArea;
		
		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					add={this.add}
					query={this.queryChange}
					delete={this.delete}
					dispatch={dispatch}
					exportTitle="deviceLaunchAreaExport"
					ref={d => this.filter = d}
				/>
				<Table
					list={list}
					total={total}
					page={page}
					onPageChange={this.pageChange}
					onShowSizeChange={this.showSizeChange}
					edit={this.edit}
					delete={this.delete}
					loading={loading.effects['deviceLaunchArea/query']}
					select={this.onSelect}
					selectKeys={selectedRowKeys}
					exportTitle="deviceLaunchAreaExport"
				/>
				<Modal
					data={currentItem}
					userList={deviceLaunchArea.userList}
					onOk={this.handleOk}
					handleCancel={() => this.edit(null)}
					dispatch={dispatch}
				/>
			</div>
		);
	}
}

export default connect(
	({ deviceLaunchArea, loading }) => ({ deviceLaunchArea, loading })
)(DeviceLaunchArea);
