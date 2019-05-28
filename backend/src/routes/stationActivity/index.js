/**
 * Created by C:\Users\admin on 2019/05/27.
 */

import React from 'react';
import { connect } from 'dva';
import { message } from 'antd';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Modal from './modal';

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
            type: 'stationActivity/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    add = (type) => {
        const { dispatch } = this.props;
        dispatch({
            type: "stationActivity/edit",
            payload: true
        })
    }

    handleOk = (msg) => {
        // 保存更改
        const { dispatch } = this.props;
        new Promise((resolve, reject) => {
            dispatch({
                type: 'stationActivity/create',
                payload: msg,
                resolve
            });
        }).then(res => {
            if (res) {
                message.success("创建活动成功")
                let { queryData } = this.state
                queryData = { ...queryData, random: Math.random() }
                this.queryChange(queryData)
                this.edit(null)
            } else {
                message.error("创建活动失败")
            }
        })
    }

    edit = t => {
        if (t && !t.id) return;
        const { dispatch, history } = this.props;
        dispatch({
            type: 'stationActivity/edit',
            payload: t
        });
        if (t) history.push(`/stationActivity/${t.id}`);
    }

    render() {
        const { queryData } = this.state;
        const { stationActivity, loading, dispatch } = this.props;
        const { selectedRowKeys, currentItem } = stationActivity;

        return (
            <div className="content-inner">
                <Filter
                    add={this.add}
                    keys={selectedRowKeys}
                    stationActivity={stationActivity}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'stationActivityExport'}
                />
                <Table
                    select={this.select}
                    stationActivity={stationActivity}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    query={this.queryChange}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'stationActivityExport'}
                />
                {
                    currentItem &&
                    <Modal
                        data={currentItem}
                        loading={loading}
                        stationActivity={stationActivity}
                        dispatch={dispatch}
                        onOk={this.handleOk}
                        handleCancel={() => this.edit(null)}
                    />
                }
            </div>
        );
    }
}

export default connect(
    ({ stationActivity, app, loading }) => ({ stationActivity, productId: app.productId, loading })
)(Index);
