/**
 * Created by C:\Users\admin on 2019/04/03.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './detailTable';
import Filter from './detailFilter';
import DateRange, { dayToMoment } from '../../components/dateRange';

@shouldComponentUpdate
class Detail extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                beginTime: dayToMoment(1)[0] ? dayToMoment(1)[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
                endTime: dayToMoment(1)[1] ? dayToMoment(1)[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
            },
        };
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'otaDeviceList/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { otaDeviceList, loading, dispatch } = this.props;
        const { selectedRowKeys } = otaDeviceList;

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    otaDeviceList={otaDeviceList}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'otaDeviceListDetailExport'}
                />
                <Table
                    select={this.select}
                    otaDeviceList={otaDeviceList}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'otaDeviceListDetailExport'}
                />
            </div>
        );
    }
}

export default connect(
    ({ otaDeviceList, app, loading }) => ({ otaDeviceList, productId: app.productId, loading })
)(Detail);
