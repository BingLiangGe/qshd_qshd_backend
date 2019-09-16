/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import React from 'react'
import { connect } from 'dva'
import { message } from "antd"
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import Modal from "./modal"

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
            type: 'integralLevel/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    toggleModal = data => {
        const { dispatch } = this.props
        dispatch({
            type: "integralLevel/set",
            payload: {
                currentItem: data
            }
        })
    }

    handleOk = (msg) => {
        // 保存更改
        const { dispatch, integralLevel: { currentItem } } = this.props
        const flag = currentItem.id
        const path = flag ? "integralLevel/editItem" : "integralLevel/add"
        new Promise((resolve, reject) => {
            dispatch({
                type: path,
                payload: msg,
                resolve
            })
        }).then(res => {
            if (res) {
                message.success(`${flag ? "编辑" : "添加"}组头衔成功`)
                let { queryData } = this.state
                queryData = { ...queryData, random: Math.random() }
                this.queryChange(queryData)
                this.toggleModal(null)
            } else {
                message.error(`${flag ? "编辑" : "添加"}组头衔失败`)
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { integralLevel, loading, dispatch } = this.props
        const { selectedRowKeys, currentItem } = integralLevel

        return (
            <div className="content-inner">
                <Filter
                    toggleModal={this.toggleModal}
                    keys={selectedRowKeys}
                    integralLevel={integralLevel}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'integralLevelExport'}
                />
                <Table
                    toggleModal={this.toggleModal}
                    select={this.select}
                    integralLevel={integralLevel}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'integralLevelExport'}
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
    ({ integralLevel, app, loading }) => ({ integralLevel, productId: app.productId, loading })
)(Index)
