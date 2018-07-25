/**
 * 投放点管理列表
 */
import React from 'react';
import { connect } from 'dva';
import Table from '../../../components/table';
import { subList } from '../../../services/operator';
import { columns } from '../../operator/table';

class SubOperator extends Table {
	componentWillReceiveProps(nextProps) {
		if (nextProps.operatorId !== this.props.operatorId) {
			this.setState(this.defaultState, this.query);
		}
	}

	columns = columns;

	queryData(data) {
		// 调用请求
		return subList(data);
	}

	merge() {
		const { current, size } = this.state;
		const { operatorId } = this.props;
		return { query: { creatorId: operatorId }, current, size };
	}
}

export default connect(() => ({}))(SubOperator);
