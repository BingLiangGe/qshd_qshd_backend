/**
 * 设备管理列表
 */
import React from 'react';
import Table from '../../../components/table';
import { query, defaultData } from '../../../services/device';

class DeviceList extends Table {
	// componentWillReceiveProps(nextProps) {
	// 	if (nextProps.creatorId !== this.props.creatorId) {
	// 		this.setState(this.defaultState);
	// 	}
	// }

	queryData(data) {
		// 调用请求
		return query(data);
	}

	merge() {
		const { current, size } = this.state;
		const { queryData } = this.props;
		const data = {};
		for (const k in queryData) {
			queryData[k] || queryData[k] === 0 ? data[k] = queryData[k] : null;
		}
		return { ...defaultData.query, query: { ...data }, current, size };
	}
}

export default DeviceList;
