/**
 * Created by C:\Users\admin on 2019/05/25.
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
            queryData: { status: 1 },
        };
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'stationMasterList/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { stationMasterList, loading, dispatch, location } = this.props;
        const { selectedRowKeys } = stationMasterList;

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    stationMasterList={stationMasterList}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'stationMasterListExport'}
                />
                <Table
                    select={this.select}
                    stationMasterList={stationMasterList}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    location={location}
                    exportTitle={'stationMasterListExport'}
                />
            </div>
        );
    }
}

export default connect(
    ({ stationMasterList, app, loading }) => ({ stationMasterList, productId: app.productId, loading })
)(Index);
