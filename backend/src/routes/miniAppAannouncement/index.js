/**
 * 消息列表
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/miniAppAannouncement';
import { config } from '../../configs';
let APIV1 = '';
if (process.env.NODE_ENV !== 'production') {
	APIV1 = '/api/v1';
}

@shouldComponentUpdate
class MiniAppAannouncement extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {
				currentPage: 1,
				pagesize: 20,
			},
			agentFlag: false
		};
	}

	componentDidMount() {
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
			type: 'miniAppAannouncement/query',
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
			type: 'miniAppAannouncement/moveIn',
			payload: {
				userIds: keys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { miniAppAannouncement: { tableDisplay }, loading, dispatch } = this.props;
		return (
			<div className="content-inner">
				<Filter
					agentFlag={this.props.app.agentFlag}
					menu={this.props.app.menu}
					query={this.queryChange}
					keys={this.state.keys}
					delete={this.delete}
					dispatch={dispatch}
					exportTitle="userExport"
					tableDisplay={tableDisplay}
					loading={loading}
				/>
				<Table
					agentFlag={this.props.app.agentFlag}
					select={this.select}
					query={queryData}
					dispatch={dispatch}
					loading={loading}
					exportTitle="userExport"
				/>
			</div>
		);
	}
}

export default connect(
	({ miniAppAannouncement, loading, app }) => ({ miniAppAannouncement, loading, app })
)(MiniAppAannouncement);
