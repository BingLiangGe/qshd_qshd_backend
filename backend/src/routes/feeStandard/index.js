/**
 * Created by Peng on 2020/03/11.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import Modal from './modal'
import { message, Spin } from "antd"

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
            type: 'feeStandard/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    handleOk = d => {
        const { dispatch, feeStandard: { currentItem } } = this.props
        const flag = currentItem.id
        const path = flag ? "feeStandard/editItem" : "feeStandard/add"
        new Promise((resolve, reject) => {
            dispatch({
                type: path,
                payload: d,
                resolve
            })
        }).then(res => {
            message.success(`${flag ? "编辑" : "添加"}收费模式成功`)
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
            this.toggleModal(null)
        })
    }

    toggleModal = data => {
        const { dispatch } = this.props
        dispatch({
            type: "feeStandard/set",
            payload: {
                currentItem: data
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { feeStandard, loading, dispatch } = this.props
        const { selectedRowKeys, currentItem } = feeStandard
        const detailFlag = loading.effects["feeStandard/detail"]

        return (
            <div className="content-inner">
                <Spin tip="获取数据中..." spinning={!!detailFlag}>
                    <Filter
                        toggleModal={this.toggleModal}
                        loading={loading}
                        keys={selectedRowKeys}
                        feeStandard={feeStandard}
                        query={this.queryChange}
                        dispatch={dispatch}
                        exportTitle={'feeStandardExport'}
                    />
                    <Table
                        toggleModal={this.toggleModal}
                        select={this.select}
                        feeStandard={feeStandard}
                        selectedRowKeys={selectedRowKeys}
                        queryData={queryData}
                        loading={loading}
                        dispatch={dispatch}
                        exportTitle={'feeStandardExport'}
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
                </Spin>
            </div>
        )
    }
}

export default connect(
    ({ feeStandard, app, loading }) => ({ feeStandard, productId: app.productId, loading })
)(Index)
