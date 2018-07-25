/**
 * 消息列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/deviceGroup';

const styles = {
	table: {
	}
};

@shouldComponentUpdate
class DeviceGroup extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query },
			ids: []
		};
	}

	// componentDidUpdate(prevProps, prevState) {
	// 	if (prevState.queryData !== this.state.queryData) {
	// 		this.query();
	// 	}
	// }

	// query() {
	// 	// 请求数据
	// 	const { dispatch } = this.props;
	// 	dispatch({
	// 		type: 'deviceGroup/query',
	// 		payload: {
	// 			...defaultData.query,
	// 			query: this.state.queryData
	// 		}
	// 	});
	// }
	queryChange = queryData => {
		this.setState({
			queryData
		});
	}
	select = (ids) => {
		this.setState({ ids });
	}

	render() {
		const { ids, queryData } = this.state;
		return (
			<div className="content-inner">
				<Filter
					query={this.queryChange}
					ids={ids}
				/>
				<Table
					query={queryData}
					select={this.select}
				/>
			</div>
		);
	}
}

export default connect(
	({ deviceGroup, loading }) => ({ deviceGroup, loading })
)(DeviceGroup);
