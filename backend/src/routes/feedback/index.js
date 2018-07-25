/**
 * 消息列表
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/feedback';

@shouldComponentUpdate
class Feedback extends React.Component {
	constructor(props, context) {
		super(props, context);
		const o = window.location.hash[1];
		this.state = {
			queryData: {
				...defaultData.query,
				origin: o ? o * 1 : defaultData.query.origin
			}
		};
	}

	queryChange = (queryData) => {
		this.setState({
			queryData
		});
	}
	typeChange = (value) => {
		// 传值用于列表的不同显示
		this.props.dispatch({
			type: 'feedback/querySuccess',
			payload: {
				isMobile: value,
			}
		});
	}

	render() {
		const { queryData } = this.state;

		return (
			<div className="content-inner">
				<Filter
					query={this.queryChange}
					typeChange={this.typeChange}
					defaultOrigin={queryData.origin}
				/>
				<Table query={queryData} />
			</div>
		);
	}
}

export default connect(
	({ feedback }) => ({ feedback })
)(Feedback);
