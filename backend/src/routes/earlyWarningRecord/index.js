/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Detail from './detail';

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
            type: 'earlyWarningRecord/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    toggleModal = (arg) => {
        const { dispatch } = this.props;
        dispatch({
            type: "earlyWarningRecord/set",
            payload: {
                detail: arg
            }
        })
    }

    render() {
        const { queryData } = this.state;
        const { earlyWarningRecord, loading, dispatch } = this.props;
        const { selectedRowKeys, detail } = earlyWarningRecord;
        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    earlyWarningRecord={earlyWarningRecord}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'earlyWarningRecordExport'}
                />
                <Table
                    toggleModal={this.toggleModal}
                    select={this.select}
                    earlyWarningRecord={earlyWarningRecord}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'earlyWarningRecordExport'}
                />
                {
                    JSON.stringify(detail) !== "{}" && <Detail detailMsg={detail} toggleModal={this.toggleModal}/>
                }
            </div>
        );
    }
}

export default connect(
    ({ earlyWarningRecord, app, loading }) => ({ earlyWarningRecord, productId: app.productId, loading })
)(Index);
