/**
 * 消息列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/wxList';

const styles = {
	table: {

	}
};

@shouldComponentUpdate
class WxList extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { status: 2 },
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
		let data = {};
		data = { ...defaultData.query };
		data.query = queryData;
		dispatch({
			type: 'wxList/query',
			payload: data
		});
	}

	queryChange = queryData => {
		this.setState({
			queryData
		});
	}
	select = keys => {
		this.setState({
			keys
		});
	}
	delete = keys => {
		const { dispatch } = this.props;
		dispatch({
			type: 'wxList/moveOut',
			payload: {
				userIds: keys
			}
		});
	}

	render() {
		const { wxList, loading } = this.props;
		const { queryData } = this.state;
		return (
			<div className="content-inner">
				<Filter
					query={this.queryChange}
					keys={this.state.keys}
					delete={this.delete}
					exportTitle="blackExport"
				/>
				<Table
					select={this.select}
					query={queryData}
					exportTitle="blackExport"
				/>
			</div>
		);
	}
}

export default connect(
	({ wxList, loading }) => ({ wxList, loading })
)(WxList);
