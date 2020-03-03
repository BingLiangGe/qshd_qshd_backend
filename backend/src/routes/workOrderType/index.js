/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import Modal from "./modal"
import { message } from "antd"

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {}
        }
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'workOrderType/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    toggleModal = data => {
        const { dispatch } = this.props
        dispatch({
            type: "workOrderType/set",
            payload: {
                currentItem: data
            }
        })
    }

    deleteItem = data => {
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "workOrderType/remove",
                payload: data,
                resolve
            })
        }).then(res => {
            message.success(`删除工单类型成功`)
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
        })
    }

    handleOk = (msg) => {
        // 保存更改
        const { dispatch, workOrderType: { currentItem } } = this.props
        const flag = currentItem.id
        const path = flag ? "workOrderType/update" : "workOrderType/add"
        new Promise((resolve, reject) => {
            dispatch({
                type: path,
                payload: msg,
                resolve
            })
        }).then(res => {
            message.success(`${flag ? "编辑" : "添加"}类型成功`)
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
            this.toggleModal(null)
        })
    }

    render() {
        const { queryData } = this.state
        const { workOrderType, loading, dispatch } = this.props
        const { selectedRowKeys, currentItem } = workOrderType

        return (
            <div className="content-inner">
                <Filter
                    toggleModal={this.toggleModal}
                    keys={selectedRowKeys}
                    workOrderType={workOrderType}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'workOrderTypeExport'}
                />
                <Table
                    toggleModal={this.toggleModal}
                    deleteItem={this.deleteItem}
                    select={this.select}
                    workOrderType={workOrderType}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'workOrderTypeExport'}
                />
                {
                    currentItem ?
                        <Modal
                            data={currentItem}
                            loading={loading}
                            dispatch={dispatch}
                            onOk={this.handleOk}
                            handleCancel={() => this.toggleModal(null)}
                        />
                        : null
                }
            </div>
        )
    }
}

export default connect(
    ({ workOrderType, app, loading }) => ({ workOrderType, productId: app.productId, loading })
)(Index)
