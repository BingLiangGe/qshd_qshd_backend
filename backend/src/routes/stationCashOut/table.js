/**
 * Created by C:\Users\admin on 2019/06/10.
 */

import React, { Component } from 'react'
import { Table, Modal, message, Input } from 'antd'
import { Link } from 'dva/router'
import { defaultData, api } from '../../services/stationCashOut'
import Pc from "../../components/permissionControl"
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '提现ID',
        key: 'id',
        dataIndex: 'id',
        render: t => t || "---"
    },
    {
        title: '站长ID',
        key: 'stationId',
        dataIndex: 'stationId',
        render: t => t || "---"
    },
    {
        title: '姓名',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '开户省份',
        key: 'province',
        dataIndex: 'province',
        render: t => t || "---"
    },
    {
        title: '开户城市',
        key: 'city',
        dataIndex: 'city',
        render: t => t || "---"
    },
    {
        title: '开户行',
        key: 'openingBank',
        dataIndex: 'openingBank',
        render: t => t || "---"
    },
    {
        title: '银行卡号',
        key: 'bankCardNumber',
        dataIndex: 'bankCardNumber',
        render: t => t || "---"
    },
    {
        title: '身份证号码',
        key: 'cardNo',
        dataIndex: 'cardNo',
        render: t => t || "---"
    },
    {
        title: '提现金额',
        key: 'preTaxMoney',
        dataIndex: 'preTaxMoney'
    },
    {
        title: '税后金额',
        key: 'afterTaxMoney',
        dataIndex: 'afterTaxMoney',
        render: t => t !== null ? t + "元" : "---"
    },
    {
        title: '申请时间',
        key: 'applyTime',
        dataIndex: 'applyTime',
        render: t => t || "---"
    },
    {
        title: '处理时间',
        key: 'operationTime',
        dataIndex: 'operationTime',
        render: t => t || "---"
    },
    {
        title: '状态',
        key: 'status',
        dataIndex: 'status',
        render: t => t || "---"
    },
    {
        title: '开户省份',
        key: 'province',
        dataIndex: 'province',
        render: t => t || "---"
    },
    {
        title: '开户城市',
        key: 'city',
        dataIndex: 'city',
        render: t => t || "---"
    },
    {
        title: '支行名称',
        key: 'subBranch',
        dataIndex: 'subBranch',
        render: t => t || "---"
    },
    {
        title: '操作',
        key: 'opt'
    }
]

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
            rejectVisible: false,
            rejectValue: ""
        }
        this.queryApi = 'stationCashOut/query'
        this.columns = columns.map(c =>
            c.key === 'opt' ? { ...c, render: this.renderOpt } :
                c.key === 'preTaxMoney' ? { ...c, render: this.renderRebate } :
                    c
        )
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    showConfirm = (id) => {
        const { loading } = this.props
        const apiName = "stationCashOut/operate"
        const loadingFlag = loading.effects[apiName]
        Modal.confirm({
            title: '你确定要该站长提现处理完成了吗?',
            confirmLoading: loadingFlag,
            // content: 'When clicked the OK button, this dialog will be closed after 1 second',
            onOk: () => {
                this.submitReject({ id, status: 1 })
            },
            onCancel() {
            }
        })
    }

    submitReject = (arg) => {
        const { dispatch, queryChange } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "stationCashOut/operate",
                payload: arg,
                resolve
            })
        }).then(res => {
            if (res) {
                message.success("操作成功")
                queryChange({ random: Math.random() })
                if (arg.refuseReason) this.setState({ rejectVisible: false })
            } else {
                message.error("操作失败")
            }

        })
    }

    renderRebate = (text, record) => (
        <div>
            {
                text !== null ?
                    <Link
                        to={{
                            pathname: `/stationAmountDetails`, query: {
                                id: record.id,
                                pathname: this.props.location.pathname,
                                title: "提现列表"
                            }
                        }}
                        title="查看明细"
                    >
                        {text}元
                    </Link>
                    : "---"
            }
        </div>
    )

    renderOpt = (text, record) => (
        <div>
            {
                record.status === "未处理" ?
                    <div>
                        <Pc url={api.operate}>
                            <a onClick={() => this.showConfirm(record.id)} style={{ marginRight: "10px" }}>同意</a>
                        </Pc>
                        <Pc url={api.operate}>
                            <a onClick={() => this.setState({ rejectVisible: record.id })}>拒绝</a>
                        </Pc>
                    </div>
                    : "---"
            }
        </div>
    )

    textAreaChange = e => {
        let tar = e.target.value.replace(/(^\s*)|(\s*$)/g, "")
        if (tar.length > 200) {
            tar = tar.substr(0, 200)
        }
        this.setState({ rejectValue: tar })
    }

    render() {
        const { select, selectedRowKeys, stationCashOut: { list, pagination }, notShow = ["province", "city", "subBranch"], loading, ...props } = this.props
        const { current, rejectVisible, rejectValue } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
        const loadingFlag = loading.effects["stationCashOut/operate"]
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
                    // rowSelection={ rowSelection }
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
                {
                    rejectVisible &&
                    <Modal
                        title="拒绝提现"
                        visible={rejectVisible}
                        maskClosable={false}
                        confirmLoading={loadingFlag}
                        centered={true}
                        onOk={() => this.submitReject({ id: rejectVisible, refuseReason: rejectValue, status: 2 })}
                        onCancel={() => this.setState({ rejectVisible: false })}
                        okText="确认"
                        cancelText="取消"
                    >
                        <Input.TextArea
                            placeholder="请输入拒绝提现原因"
                            value={rejectValue}
                            disabled={loadingFlag}
                            autosize={{ minRows: 4, maxRows: 6 }}
                            onChange={this.textAreaChange}
                        />
                    </Modal>
                }

            </div>
        )
    }
}

export default IndexTable

