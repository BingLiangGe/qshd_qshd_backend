/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import DateRange, { dayToMoment } from "../../components/dateRange";
import Table from './table';
import Filter from './filter';

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                startTime: dayToMoment(30)[0] ? dayToMoment(30)[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
                endTime: dayToMoment(30)[1] ? dayToMoment(30)[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
            },
        };
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'userIncomeDetail/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { userIncomeDetail, loading, dispatch } = this.props;
        const { selectedRowKeys } = userIncomeDetail;

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    userIncomeDetail={userIncomeDetail}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'userIncomeDetailExport'}
                />
                <Table
                    select={this.select}
                    userIncomeDetail={userIncomeDetail}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'userIncomeDetailExport'}
                />
            </div>
        );
    }
}

export default connect(
    ({ userIncomeDetail, app, loading }) => ({ userIncomeDetail, productId: app.productId, loading })
)(Index);
