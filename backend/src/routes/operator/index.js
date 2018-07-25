/**
 * 消息列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/operator';

const styles = {
	table: {
	}
};

@shouldComponentUpdate
class Operator extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {},
			keys: []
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
		let data = {};
		data = { ...defaultData.query.page };
		data.query = this.state.queryData;
		dispatch({
			type: 'operator/querybase',
			payload: data
		});
	}

	queryChange = queryData => {
		this.setState({
			queryData
		});
	}
	delete = (keys) => {
		this.setState({ keys });
	}
	sureDelete = (keys) => {
		const { dispatch } = this.props;
		dispatch({
			type: 'operator/delete',
			payload: keys,
			kind: 'operator',
		});
	}

	render() {
		const { loading } = this.props;
		const { keys, queryData } = this.state;
		return (
			<div className="content-inner">
				<Filter
					query={this.queryChange}
					keys={keys}
					sureDelete={this.sureDelete}
					exportTitle={'operatorExport'}
				/>
				<Table
					delete={this.delete}
					query={queryData}
					exportTitle={'operatorExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ operator, loading }) => ({ operator, loading })
)(Operator);
