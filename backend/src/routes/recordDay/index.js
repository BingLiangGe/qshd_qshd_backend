/**
 * Created by C:\Users\CH_Wang on 2018/11/13.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import {Button} from "antd";
const styles = {
  back: {
    marginLeft: '1em'
  },
  bv: {
    textAlign: 'right',
    // float: 'right'
  },
  container: {
    width: '100%',
    minHeight: '380px',
    padding: '1px',
    overflow: 'hidden'
  },
  tabs: {
    padding: '0 17px',
    marginTop: '20px'
  },
  tabsPanel: {
    width: '100%',
    minHeight: '200px'
  },
};
@shouldComponentUpdate
class Index extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {id:props.params.id,sno:props.params.sno},
		};
	}

	queryChange = queryData => {
		this.setState({ queryData });
	}

	select = selectedRowKeys => {
		this.props.dispatch({
			type: 'recordDay/set',
			payload: {
				selectedRowKeys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { recordDay, loading, dispatch } = this.props;
		const { selectedRowKeys } = recordDay;

		return (
			<div className="content-inner">
        <div style={styles.bv}>
          <Button style={styles.back} onClick={() => window.history.back()}>返回列表</Button>
        </div>
				<Filter
					keys={selectedRowKeys}
					recordDay={recordDay}
					query={this.queryChange}
					dispatch={dispatch}
					exportTitle={'recordDayExport'}
				/>
				<Table
					select={this.select}
					recordDay={recordDay}
					selectedRowKeys={selectedRowKeys}
					queryData={queryData}
					loading={loading}
					dispatch={dispatch}
					exportTitle={'recordDayExport'}
				/>
			</div>
		);
	}
}

export default connect(
	({ recordDay, app, loading }) => ({ recordDay, productId: app.productId, loading })
)(Index);
