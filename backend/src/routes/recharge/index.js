/**
 * 消息列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/recharge';

const defaultQuery = {
	begin: '',
	end: ''
};

@shouldComponentUpdate
class Recharge extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query, ...defaultQuery }
		};
	}

	queryChange = queryData => {
		this.setState({
			queryData
		});
	}

	render() {
		const { importKeyWord } = this.props;
		const { queryData } = this.state;
		return (
			<div className={importKeyWord ? '' : 'content-inner'}>
				<Filter query={this.queryChange} />
				<Table query={{ query: { ...queryData, ...importKeyWord } }} />
			</div>
		);
	}
}

export default connect(
	({ recharge, loading }) => ({ recharge, loading })
)(Recharge);
