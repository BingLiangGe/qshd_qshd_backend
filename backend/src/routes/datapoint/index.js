/**
 * 故障级别列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import { defaultData } from '../../services/datapoint';

const styles = {
	table: {
	}
};

@shouldComponentUpdate
class Datapoint extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { ...defaultData.query }
		};
	}

	pageChange = page => {
		const { queryData } = this.state;
		this.setState({
			queryData: { ...queryData, page }
		});
	}

	queryChange = queryData => {
		this.setState({
			queryData
		});
	}

	render() {
		const { order, loading } = this.props;

		return (
			<div className="content-inner">
				<Table />
			</div>
		);
	}
}

export default connect(
	({ datapoint, loading }) => ({ datapoint, loading })
)(Datapoint);
