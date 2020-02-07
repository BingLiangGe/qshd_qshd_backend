/**
 * Created by C:\Users\admin on 2019/06/10.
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
            type: 'stationCashOut/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { stationCashOut, loading, dispatch, location } = this.props;
        const { selectedRowKeys } = stationCashOut;

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    stationCashOut={stationCashOut}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'stationCashOutExport'}
                />
                <Table
                    select={this.select}
                    stationCashOut={stationCashOut}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    queryChange={this.queryChange}
                    loading={loading}
                    dispatch={dispatch}
                    location={location}
                    exportTitle={'stationCashOutExport'}
                />
            </div>
        );
    }
}

export default connect(
    ({ stationCashOut, app, loading }) => ({ stationCashOut, productId: app.productId, loading })
)(Index);
