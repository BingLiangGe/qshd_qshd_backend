/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import Modal from "./modal"
import DetailModal from "./detailModal.js"
import { message, Spin } from "antd"

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {}
        }
    }

    componentDidMount() {
        this.queryTreeData(2)
        // this.queryTreeData(1)
    }

    queryTreeData = (type = 0) => {
        const { dispatch } = this.props
        dispatch({
            type: "sysUser/getTreeData",
            payload: {
                departmentId: 0,
                type
            }
        })
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'workOrderList/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    toggleModal = data => {
        const { dispatch } = this.props
        let obj = {}
        if (data && data.id) {
            this.getDetail(data.id.id, "currentItem")
            obj = { pageCopy: data.pageCopy }
        } else {
            obj = { currentItem: data }
        }
        dispatch({
            type: "workOrderList/set",
            payload: obj
        })
    }

    toggleDetailModal = data => {
        const { dispatch } = this.props
        if (data) {
            this.getDetail(data.id.id, "detailItem")
        } else {
            dispatch({
                type: "workOrderList/set",
                payload: {
                    detailItem: data
                }
            })
        }
    }

    deleteItem = data => {
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "workOrderList/remove",
                payload: data,
                resolve
            })
        }).then(res => {
            message.success(`删除部门成功`)
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
            this.queryTreeData(2)
            // this.queryTreeData(1)
        })
    }

    handleOk = (msg) => {
        // 保存更改
        const { dispatch, workOrderList: { currentItem, pageCopy } } = this.props
        const flag = currentItem.id && !pageCopy
        const path = flag ? "workOrderList/update" : "workOrderList/add"
        new Promise((resolve, reject) => {
            dispatch({
                type: path,
                payload: msg,
                resolve
            })
        }).then(res => {
            message.success(`${flag ? "编辑" : "添加"}工单成功`)
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
            this.queryTreeData(2)
            // this.queryTreeData(1)
            this.toggleModal(null)
        })
    }

    handleDetailOk = (msg) => {
        const { dispatch, workOrderList: { detailItem } } = this.props
        const path = "workOrderList/docremarkscore"
        new Promise((resolve, reject) => {
            dispatch({
                type: path,
                payload: msg,
                resolve
            })
        }).then(res => {
            message.success(`编辑工单成功`)
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
            this.toggleDetailModal(null)
        })
    }

    getDetail = (id, key) => {
        const { dispatch } = this.props
        dispatch({
            type: "workOrderList/getDetail",
            payload: id,
            key
        })
    }

    render() {
        const { queryData } = this.state
        const {
            workOrderList, loading, dispatch,
            sysUser: { userRelationData, treeDataClassDisabled, treeDataPersonnel, departmentId, personnelId },
            user
        } = this.props
        const { selectedRowKeys, currentItem, detailItem } = workOrderList
        const detailFlag = loading.effects["workOrderList/getDetail"]

        return (
            <div className="content-inner">
                <Spin tip="获取数据中..." spinning={!!detailFlag}>
                    <Filter
                        userRelationData={userRelationData}
                        toggleModal={this.toggleModal}
                        keys={selectedRowKeys}
                        workOrderList={workOrderList}
                        query={this.queryChange}
                        dispatch={dispatch}
                        exportTitle={'workOrderListExport'}
                    />
                    <Table
                        userRelationData={userRelationData}
                        toggleModal={this.toggleModal}
                        toggleDetailModal={this.toggleDetailModal}
                        deleteItem={this.deleteItem}
                        select={this.select}
                        workOrderList={workOrderList}
                        selectedRowKeys={selectedRowKeys}
                        queryData={queryData}
                        loading={loading}
                        dispatch={dispatch}
                        exportTitle={'workOrderListExport'}
                    />
                    {
                        currentItem ?
                            <Modal
                                user={user}
                                workOrderList={workOrderList}
                                treeDataPersonnel={treeDataPersonnel}
                                personnelId={personnelId}
                                treeDataClassDisabled={treeDataClassDisabled}
                                departmentId={departmentId}
                                userRelationData={userRelationData}
                                data={currentItem}
                                loading={loading}
                                dispatch={dispatch}
                                onOk={this.handleOk}
                                handleCancel={() => this.toggleModal(null)}
                            />
                            : null
                    }
                    {
                        detailItem ?
                            <DetailModal
                                user={user}
                                workOrderList={workOrderList}
                                data={detailItem.id}
                                loading={loading}
                                dispatch={dispatch}
                                onOk={this.handleDetailOk}
                                handleCancel={() => this.toggleDetailModal(null)}
                            />
                            : null
                    }
                </Spin>
            </div>
        )
    }
}

export default connect(
    ({ workOrderList, app, loading, sysUser }) => ({
        workOrderList,
        productId: app.productId,
        user: app.user,
        loading,
        sysUser
    })
)(Index)
