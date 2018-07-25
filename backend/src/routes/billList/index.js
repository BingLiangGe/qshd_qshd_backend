/**
 * 分润列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/billList';

const styles = {
	table: {
	}
};

@shouldComponentUpdate
class BillList extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { status: 1 },
		};
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}

	query() {
		// 请求数据
		const { dispatch } = this.props;
		const { queryData } = this.state;
		const data = { ...defaultData.query };
		data.query = queryData;
		dispatch({
			type: 'billList/query',
			payload: data
		});
	}
	queryChange = (queryData) => {
		this.setState({
			queryData
		});
	}

	render() {
		const { order, loading } = this.props;
		const { queryData } = this.state;
		return (
			<div className="content-inner">
				<Filter
					query={this.queryChange}
				/>
				<Table query={queryData} />
			</div>
		);
	}
}

export default connect(
	({ billList, loading }) => ({ billList, loading })
)(BillList);
