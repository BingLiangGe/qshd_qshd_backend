/**
 * Created by C:\Users\admin on 2019/11/04.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';

@shouldComponentUpdate
class Index extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {},
		};
	}

	queryChange = queryData => {
		this.setState({ queryData });
	}

	select = selectedRowKeys => {
		this.props.dispatch({
			type: 'doubleElevenLuckDrawRecordList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { doubleElevenLuckDrawRecordList, loading, dispatch } = this.props;
		const { selectedRowKeys } = doubleElevenLuckDrawRecordList;

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					doubleElevenLuckDrawRecordList={doubleElevenLuckDrawRecordList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'doubleElevenLuckDrawRecordListExport'}
				/>
				<Table
					select={this.select}
					doubleElevenLuckDrawRecordList={doubleElevenLuckDrawRecordList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
                    queryChange={this.queryChange}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'doubleElevenLuckDrawRecordListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ doubleElevenLuckDrawRecordList, app, loading }) => ({ doubleElevenLuckDrawRecordList, productId: app.productId, loading })
)(Index);
