/**
 * 投放点管理列表
 */
import React from 'react';
import { connect } from 'dva';
import Table from '../../../components/table';
import { listByOperator, defaultData } from '../../../services/deviceLaunchArea';

class LaunchAreaList extends Table {
	componentWillReceiveProps(nextProps) {
		if (nextProps.operatorId !== this.props.operatorId) {
			this.setState(this.defaultState);
		}
	}

	renderOpt = (text, record) => {
		return <a onClick={() => this.edit(record)}>详情</a>;
	}

	columns = [
		{
			title: '投放点名称',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: '地址',
			dataIndex: 'address',
			key: 'address',
			render: (text, d) => `${d.province || ''}${d.city || ''}${d.area || ''}${text}`
		},
		{
			title: '设备数',
			dataIndex: 'deviceCount',
			key: 'deviceCount'
		},
		{
			title: '操作',
			key: 'opt',
			render: this.renderOpt
		}
	];

	async queryData(data) {
		// 调用请求
		const res = await listByOperator(data);
		if (res.data && res.data.records) {
			res.data.records = res.data.records.map(d => {
				d.deviceLaunchArea.deviceCount = d.deviceCount;
				return d.deviceLaunchArea;
			});
		}
		return res;
	}

	merge() {
		const { current, size } = this.state;
		const { queryData, operatorId } = this.props;
		const data = {
			creatorId: operatorId
		};

		for (const k in queryData) {
			queryData[k] || queryData[k] === 0 ? data[k] = queryData[k] : null;
		}
		return { ...defaultData.query, query: { ...data }, current, size };
	}

	edit(t) {
		if (t && !t.id) return;
		const { dispatch, history } = this.props;
		dispatch({
			type: 'deviceLaunchArea/edit',
			payload: t
		});
		t ? history.push(`/deviceLaunchArea/${t.id}`) : null;
	}
}

export default connect(() => ({}))(LaunchAreaList);
