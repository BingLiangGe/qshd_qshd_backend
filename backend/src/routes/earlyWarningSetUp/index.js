/**
 * Created by C:\Users\admin on 2019/05/31.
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
            type: 'earlyWarningSetUp/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    toggleModal = (arg) => {
        const { dispatch } = this.props;
        dispatch({
            type: "earlyWarningSetUp/edit",
            payload: arg
        })
    }

    handleOk = (msg) => {
        // 保存更改
        const { dispatch, earlyWarningSetUp: { currentItem } } = this.props;
        const messageText = currentItem.id ? "修改" : "创建"
        new Promise((resolve, reject) => {
            dispatch({
                type: `earlyWarningSetUp/${currentItem.id ? "modify" : "create"}`,
                payload: msg,
                resolve
            });
        }).then(res => {
            if (res === "添加成功" || res === "修改成功") {
                message.success(`${messageText}预警成功`)
                let { queryData } = this.state
                queryData = { ...queryData, random: Math.random() }
                this.queryChange(queryData)
                this.toggleModal(null)
            } else {
                message.error(`${messageText}预警失败`)
            }
        })
    }

    removeWarning = (id) => {
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: 'earlyWarningSetUp/remove',
                payload: {
                    id
                },
                resolve
            });
        }).then(res => {
            if (res === "删除成功") {
                message.success("删除预警成功")
                let { queryData } = this.state
                queryData = { ...queryData, random: Math.random() }
                this.queryChange(queryData)
            } else {
                message.error("删除预警失败")
            }
        })
    }

    render() {
        const { queryData } = this.state;
        const { earlyWarningSetUp, loading, dispatch } = this.props;
        const { selectedRowKeys, currentItem } = earlyWarningSetUp;

        return (
            <div className="content-inner">
                <Filter
                    toggleModal={this.toggleModal}
                    keys={selectedRowKeys}
                    earlyWarningSetUp={earlyWarningSetUp}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'earlyWarningSetUpExport'}
                />
                <Table
                    toggleModal={this.toggleModal}
                    removeWarning={this.removeWarning}
                    select={this.select}
                    earlyWarningSetUp={earlyWarningSetUp}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'earlyWarningSetUpExport'}
                />
                {
                    currentItem &&
                    <Modal
                        data={currentItem}
                        loading={loading}
                        earlyWarningSetUp={earlyWarningSetUp}
                        dispatch={dispatch}
                        onOk={this.handleOk}
                        handleCancel={() => this.toggleModal(null)}
                    />
                }
            </div>
        );
    }
}

export default connect(
    ({ earlyWarningSetUp, app, loading }) => ({ earlyWarningSetUp, productId: app.productId, loading })
)(Index);
