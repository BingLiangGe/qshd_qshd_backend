/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import DetailTable from './detailTable';
import DetailFilter from './detailFilter';

@shouldComponentUpdate
class Detail extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                str: this.props.params.id, // 活动ID
            },
        };
    }

    componentWillMount() {
        const { params: { id } } = this.props
        const { queryData } = this.state
        this.setState({
            queryData: { ...queryData, activityId: id }
        })
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    select = selectedRowKeysDetail => {
        this.props.dispatch({
            type: 'monthlyAccount/set',
            payload: {
                selectedRowKeysDetail
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { monthlyAccount, loading, dispatch } = this.props;
        const { selectedRowKeysDetail, detailMsg } = monthlyAccount;

        return (
            <div className="content-inner">
                <DetailFilter
                    keys={selectedRowKeysDetail}
                    monthlyAccount={monthlyAccount}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'stationMasterDetailExport'}
                />
                <DetailTable
                    select={this.select}
                    monthlyAccount={monthlyAccount}
                    selectedRowKeys={selectedRowKeysDetail}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'stationMasterDetailExport'}
                />
            </div >
        );
    }
}

export default connect(
    ({ monthlyAccount, app, loading }) => ({ monthlyAccount, productId: app.productId, loading })
)(Detail);
