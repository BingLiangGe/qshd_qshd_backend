/**
 * Created by C:\Users\admin on 2019/04/17.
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
            type: 'approvalList/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { approvalList, loading, dispatch, location } = this.props;
        const { selectedRowKeys } = approvalList;

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    approvalList={approvalList}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'approvalListExport'}
                />
                <Table
                    location={location}
                    select={this.select}
                    approvalList={approvalList}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'approvalListExport'}
                />
            </div>
        );
    }
}

export default connect(
    ({ approvalList, app, loading }) => ({ approvalList, productId: app.productId, loading })
)(Index);
