/**
 * Created by C:\Users\admin on 2019/01/14.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { dayToMoment } from '../../components/dateRange';

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                beginTime: dayToMoment(1)[0] ? dayToMoment(1)[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
                endTime: dayToMoment(1)[1] ? dayToMoment(1)[1].format('YYYY-MM-DD HH:mm:ss') : undefined
            },
        };
    }

    queryChange = newQueryData => {
        const { queryData } = this.state
        if (newQueryData.random !== queryData.random) {
            this.setState({ queryData: { ...queryData, ...newQueryData } });
        } else {
            this.setState({ queryData: newQueryData });
        }
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'financialRecords/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { financialRecords, loading, dispatch } = this.props;
        const { selectedRowKeys } = financialRecords;

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    financialRecords={financialRecords}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'financialRecordsExport'}
                />
                <Table
                    select={this.select}
                    financialRecords={financialRecords}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    query={this.queryChange}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'financialRecordsExport'}
                />
            </div>
        );
    }
}

export default connect(
    ({ financialRecords, app, loading }) => ({ financialRecords, productId: app.productId, loading })
)(Index);
