/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { dayToMoment } from "../../components/dateRange";
import RestoreAccountModal from "./restoreAccountModal"

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {

            },
        };
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'batteryLose/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    modalToggle = ({ args = {}, pageType }) => {
        const { dispatch } = this.props
        dispatch({
            type: "batteryLose/edit",
            payload: { ...args, pageType }
        })
    }

    onOk = (val) => {
        const { dispatch, batteryLose: { currentItem } } = this.props
        new Promise((resolve) => {
            dispatch({
                type: `batteryLose/apply`,
                payload: { ...val, id: currentItem.id },
                resolve
            })
        }).then(res => {
            const { queryData } = this.state
            this.setState({ queryData: { ...queryData, random: Math.random() } });
            this.select([])
        })

    }

    hideModal = () => {
        const { dispatch, batteryLose: { currentItem }, loading } = this.props
        const loadingFlag = currentItem ? loading.effects[`batteryLose/${currentItem.id ? "update" : "create"}`] : false
        if (loadingFlag) return
        dispatch({
            type: "batteryLose/edit",
            payload: null
        })
    }

    render() {
        const { queryData } = this.state;
        const { batteryLose, loading, dispatch } = this.props;
        const { selectedRowKeys, currentItem } = batteryLose;
        return (
            <div className="content-inner">
                <Filter
                    modalToggle={this.modalToggle}
                    keys={selectedRowKeys}
                    batteryLose={batteryLose}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'batteryLoseExport'}
                />
                <Table
                    select={this.select}
                    batteryLose={batteryLose}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'batteryLoseExport'}
                />
                {
                    currentItem && (
                        <RestoreAccountModal
                            currentItem={currentItem}
                            hideModal={this.hideModal}
                            onOk={this.onOk}
                            loading={loading}
                            dispatch={dispatch}
                            dataObj={batteryLose}
                        />
                    )
                }
            </div>
        );
    }
}

export default connect(
    ({ batteryLose, app, loading }) => ({ batteryLose, productId: app.productId, loading })
)(Index);
