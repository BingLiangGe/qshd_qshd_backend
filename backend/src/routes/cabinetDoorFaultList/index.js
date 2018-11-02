/**
 * Created by C:\Users\Micheal.chen on 2018/10/29.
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
	valueChange(key, value) {
		this.props.dispatch({
            type: 'cabinetDoorFaultList/setData',
            payload: {
                [key]: value
            }
        });
	}

	select = selectedRowKeys => {
		this.props.dispatch({
			type: 'cabinetDoorFaultList/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { cabinetDoorFaultList, loading, dispatch } = this.props;
		const { selectedRowKeys } = cabinetDoorFaultList;
		console.log(selectedRowKeys)

		return (
			<div className="content-inner">
				<Filter
					keys={selectedRowKeys}
					cabinetDoorFaultList={cabinetDoorFaultList}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'cabinetDoorFaultListExport'}
				/>
				<Table
					select={this.select}
					cabinetDoorFaultList={cabinetDoorFaultList}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'cabinetDoorFaultListExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ cabinetDoorFaultList, app, loading }) => ({ cabinetDoorFaultList, productId: app.productId, loading })
)(Index);
