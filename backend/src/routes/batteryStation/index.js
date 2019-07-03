/**
 * 设备
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';

@shouldComponentUpdate
class Device extends React.Component {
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
            type: 'batteryStation/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { batteryStation, loading, dispatch } = this.props;
        const { selectedRowKeys } = batteryStation;
        return (
            <div className="content-inner">
                <Filter
                    loading={loading}
                    agentFlag={this.props.agentFlag}
                    keys={selectedRowKeys}
                    batteryStation={batteryStation}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'batteryStationExport'}
                />
                <Table
                    select={this.select}
                    batteryStation={batteryStation}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'batteryStationExport'}
                />
            </div>
        );
    }
}

export default connect(
    ({ batteryStation, app, loading }) => ({ batteryStation, productId: app.productId, loading, agentFlag: app.agentFlag })
)(Device);
