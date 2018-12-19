/**
 * PIN列表
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/pinList';

@shouldComponentUpdate
class PinList extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {
				
			}
		};
	}

	queryChange = (queryData) => {
		this.setState({ queryData: { ...queryData } });
	}

	render() {
		const { queryData } = this.state;

		return (
			<div className="content-inner">
				<Filter
					query={this.queryChange}
				/>
				<Table queryData={queryData} />
			</div>
		);
	}
}

export default connect(
	({ pinList }) => ({ pinList })
)(PinList);
