/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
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
            type: 'integralStrategy/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    toggleModal = data => {
        const { dispatch } = this.props
        dispatch({
            type: "integralStrategy/set",
            payload: {
                currentItem: data
            }
        })
    }

    handleOk = (msg) => {
        // 保存更改
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: 'integralStrategy/editItem',
                payload: msg,
                resolve
            })
        }).then(res => {
            if (res) {
                message.success("编辑策略成功")
                let { queryData } = this.state
                queryData = { ...queryData, random: Math.random() }
                this.queryChange(queryData)
                this.toggleModal(null)
            } else {
                message.error("编辑策略失败")
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { integralStrategy, loading, dispatch } = this.props
        const { selectedRowKeys, currentItem } = integralStrategy

        return (
            <div className="content-inner">
                <Table
                    toggleModal={ this.toggleModal }
                    select={ this.select }
                    integralStrategy={ integralStrategy }
                    selectedRowKeys={ selectedRowKeys }
                    queryData={ queryData }
                    loading={ loading }
                    dispatch={ dispatch }
                    exportTitle={ 'integralStrategyExport' }
                />
                {
                    currentItem ?
                        <Modal
                            data={ currentItem }
                            loading={ loading }
                            dispatch={ dispatch }
                            onOk={ this.handleOk }
                            handleCancel={ () => this.toggleModal(null) }
                        />
                        : null
                }
            </div>
        )
    }
}

export default connect(
    ({ integralStrategy, app, loading }) => ({ integralStrategy, productId: app.productId, loading })
)(Index)
