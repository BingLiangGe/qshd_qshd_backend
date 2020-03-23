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

    componentDidMount() {
        this.queryTreeData()
        this.queryTreeData(1)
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
            type: 'workOrderClassManage/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    toggleModal = data => {
        const { dispatch } = this.props
        dispatch({
            type: "workOrderClassManage/set",
            payload: {
                currentItem: data
            }
        })
    }

    deleteItem = data => {
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "workOrderClassManage/remove",
                payload: data,
                resolve
            })
        }).then(res => {
            message.success(`删除部门成功`)
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
            this.queryTreeData()
            this.queryTreeData(1)
        })
    }

    handleOk = (msg) => {
        // 保存更改
        const { dispatch, workOrderClassManage: { currentItem } } = this.props
        const flag = currentItem.id
        const path = flag ? "workOrderClassManage/update" : "workOrderClassManage/add"
        new Promise((resolve, reject) => {
            dispatch({
                type: path,
                payload: msg,
                resolve
            })
        }).then(res => {
            message.success(`${flag ? "编辑" : "添加"}部门成功`)
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
            this.queryTreeData()
            this.queryTreeData(1)
            this.toggleModal(null)
        })
    }

    render() {
        const { queryData } = this.state
        const { workOrderClassManage, loading, dispatch, sysUser: { userRelationData, treeData, treeDataPersonnel, departmentId, personnelId } } = this.props
        const { selectedRowKeys, currentItem } = workOrderClassManage
        const { typeList } = userRelationData

        return (
            <div className="content-inner">
                <Filter
                    toggleModal={this.toggleModal}
                    keys={selectedRowKeys}
                    workOrderClassManage={workOrderClassManage}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'workOrderClassManageExport'}
                />
                <Table
                    toggleModal={this.toggleModal}
                    deleteItem={this.deleteItem}
                    select={this.select}
                    workOrderClassManage={workOrderClassManage}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'workOrderClassManageExport'}
                />
                {
                    currentItem ?
                        <Modal
                            treeDataPersonnel={treeDataPersonnel}
                            personnelId={personnelId}
                            treeData={treeData}
                            departmentId={departmentId}
                            typeList={typeList}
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
    ({ workOrderClassManage, app, loading, sysUser }) => ({
        workOrderClassManage,
        productId: app.productId,
        loading,
        sysUser
    })
)(Index)
