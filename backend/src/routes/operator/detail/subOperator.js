/**
 * 投放点管理列表
 */
import React from 'react';
import { connect } from 'dva';
import Table from '../../../components/table';
import { subList } from '../../../services/operator';
import { columns } from '../table';

class SubOperator extends Table {
	componentWillReceiveProps(nextProps) {
		if (nextProps.operatorId !== this.props.operatorId) {
			this.setState(this.defaultState, this.query);
		}
	}

	columns = columns;

	componentDidUpdate(prevProps, prevState) {
		const { current, size } = this.state;
		const { operatorAaccountId } = this.props;
		if ((operatorAaccountId && operatorAaccountId !== prevProps.operatorAaccountId) || current !== prevState.current || size !== prevState.size) {
			this.query();
		}
	}

	queryData(data) {
		// 调用请求
		return subList(data);
	}

	merge() {
		const { current, size } = this.state;
		const { operatorAaccountId } = this.props;
		return { query: { creatorId: operatorAaccountId }, current, size };
	}
}

export default connect(() => ({}))(SubOperator);
