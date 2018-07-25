/**
 * 消息列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/message';

const styles = {
	table: {
	}
};

@shouldComponentUpdate
class Message extends React.Component {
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

	query() {
		// 请求数据
		const { dispatch } = this.props;
		dispatch({
			type: 'message/query',
			payload: {
				query: this.state.queryData
			}
		});
	}
	queryChange = queryData => {
		this.setState({
			queryData
		});
	}

	render() {
		const { queryData } = this.state;

		return (
			<div className="content-inner">
				<Filter
					query={this.queryChange}
					exportTitle="messageExport"
				/>
				<Table query={queryData} exportTitle="messageExport" />
			</div>
		);
	}
}

export default connect(
	({ message, loading }) => ({ message, loading })
)(Message);
