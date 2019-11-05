/**
 * Created by C:\Users\admin on 2019/11/04.
 */

import React, { Component } from 'react'
import { Table, Button, Form, Input, Modal, message } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/doubleElevenLuckDrawRecordList'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import _ from "lodash"
import { isSuccess } from "../../configs/error"


export const styles = {
    smallBtn: {
        height: "auto",
        lineHeight: "none",
        padding: "0 5px",
        fontSize: "12px",
        marginLeft: "1em"
    }
}

export const columns = [
    {
        title: '抽奖编号',
        key: 'id',
        dataIndex: 'id',
        render: t => t !== null ? t : "---"
    },
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t !== null ? t : "---"
    },
    {
        title: '用户名称',
        key: 'nickName',
        dataIndex: 'nickName',
        render: t => t !== null ? t : "---"
    },
    {
        title: '手机号',
        key: 'mobile',
        dataIndex: 'mobile',
        render: t => t !== null ? t : "---"
    },
    {
        title: '获得奖品',
        key: 'winPrizes',
        dataIndex: 'winPrizes',
        render: t => t !== null ? t : "---"
    },
    {
        title: '抽奖时间',
        key: 'lckyDrawTime',
        dataIndex: 'lckyDrawTime',
        render: t => t !== null ? t : "---"
    },
    {
        title: '物流信息',
        width: "20%",
        key: 'receiptDetails',
        dataIndex: 'receiptDetails',
        render: t => t !== null ? t : "---"
    },
    {
        title: '物流单号',
        key: 'logisticsNumber',
        dataIndex: 'logisticsNumber'
    },
    {
        title: '是否发货',
        key: 'grantStatus',
        dataIndex: 'grantStatus',
        render: t => t !== null ? t : "---"
    }
]

@Form.create()
@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
            editItem: null
        }
        this.queryApi = 'doubleElevenLuckDrawRecordList/query'
        this.editApi = "doubleElevenLuckDrawRecordList/updateNumber"
        this.columns = columns.map(c =>
            c.key === 'opt' ? { ...c, render: this.renderOpt }
                : c.key === "logisticsNumber" ? { ...c, render: this.renderLogisticsNumber }
                : c)
    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        const { editItem } = this.state
        if (!_.isEqual(prevState.editItem, editItem)) {
            if (editItem) {
                const { form: { setFieldsValue } } = this.props
                setFieldsValue({ logisticsNumber: editItem.content })
            }
        }
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={`/doubleElevenLuckDrawRecordList/${record.sno}`}>详情</Link>
        </div>
    )
    renderLogisticsNumber = (text, record) => (
        <div>
            <span>{text}</span>
            <Button style={styles.smallBtn} onClick={() => this.setState({
                editItem: {
                    userId: record.userId,
                    content: record.logisticsNumber
                }
            })}>编辑</Button>
        </div>
    )

    handleBorrowValue = (rule, value, callback) => {
        if (value) value = String(value).replace(/[^a-zA-Z0-9]/g, "")
        value = value.substr(0, 30)
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    cabinetBorrowValue = async () => {
        const { dispatch, form: { validateFieldsAndScroll }, queryData, queryChange } = this.props
        const { editItem } = this.state
        validateFieldsAndScroll((err, values) => {
            console.log(values)
            if (err) {
                return
            }
            values.userId = editItem.userId
            new Promise((resolve, reject) => {
                dispatch({
                    type: this.editApi,
                    payload: values,
                    resolve
                })
            })
            .then(res => {
                if (res) {
                    message.success("物流单号修改成功")
                    this.cancelEdit()
                    queryChange({ ...queryData, reload: Math.random() })
                } else {
                    message.error("物流单号修改失败")
                }

            })
        })
    }

    cancelEdit = () => {
        this.setState({ editItem: null })
    }

    render() {
        const { select, selectedRowKeys, doubleElevenLuckDrawRecordList: { list, pagination }, form: { getFieldDecorator }, notShow = [], loading, ...props } = this.props
        const { current, editItem } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={list}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
                {
                    editItem ?
                        <Modal
                            title="修改物流单号"
                            visible={editItem}
                            maskClosable={false}
                            onOk={this.cabinetBorrowValue}
                            confirmLoading={loading.effects[this.editApi]}
                            onCancel={this.cancelEdit}
                        >
                            <Form style={{ flex: '0 0 100%' }}>
                                <Form.Item label="物流单号">
                                    {getFieldDecorator('logisticsNumber', {
                                        rules: [
                                            {
                                                required: true,
                                                message: `请输入物流单号`,
                                                whitespace: true
                                            },
                                            { validator: this.handleBorrowValue }
                                        ]
                                    })(
                                        <Input placeholder="请输入物流单号" onPressEnter={this.cabinetBorrowValue}/>
                                    )}
                                </Form.Item>
                            </Form>
                        </Modal>
                        : null
                }
            </div>
        )
    }
}

export default IndexTable

