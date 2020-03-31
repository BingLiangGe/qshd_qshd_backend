/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import React, { Component } from 'react'
import { Form, Row, Col, Table, Modal } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/deposit'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"

export let columns = [
    {
        title: '押金单号',
        dataIndex: 'chargeOrderNo',
        key: 'chargeOrderNo',
        render: t => t || "---"
    },
    {
        title: '用户ID',
        dataIndex: 'userId',
        key: 'userId',
        width: 80,
        render: t => t || "---"
    },
    {
        title: '用户昵称',
        dataIndex: 'nickName',
        key: 'nickName',
        render: t => t || "---"
    },
    {
        title: '押金金额',
        dataIndex: 'money',
        key: 'money',
        render: t => t || "---"
    },
    {
        title: '服务类型',
        dataIndex: 'serviceType',
        key: 'serviceType',
        render: t => t || "---"
    },
    {
        title: '手机号码',
        dataIndex: 'mobile',
        key: 'mobile'
    },
    {
        title: '支付时间',
        dataIndex: 'payTime',
        key: 'payTime',
        render: t => t || "---"
    },
    {
        title: '逾期天数',
        dataIndex: 'overdueDay',
        key: 'overdueDay',
        render: t => t !== null ? t : "---"
    },
    {
        title: '退款金额',
        dataIndex: 'refundFee',
        key: 'refundFee',
        render: t => t !== null ? t : "---"
    },
    {
        title: '退款时间',
        dataIndex: 'refundTime',
        key: 'refundTime',
        render: t => t || "---"
    },
    {
        title: '支付方式',
        dataIndex: 'payType',
        key: 'payType',
        render: t => t || "---"
    },
    {
        title: '押金状态',
        dataIndex: 'statusDesc',
        key: 'statusDesc',
        render: t => t || "---"
    },
    {
        title: '退款详情',
        dataIndex: 'remake',
        key: 'remake',
        render: t => t || "---"
    },
    {
        title: '退款状态',
        dataIndex: 'resultCode',
        key: 'resultCode',
        render: t => t ? (t.toLocaleUpperCase() === "SUCCESS" ? "成功" : t.toLocaleUpperCase() === "FAIL" ? "失败" : "---") : "---"
    },
    {
        title: '退款原因',
        width: '15%',
        dataIndex: 'reason',
        key: 'reason',
        render: t => t || "---"
    }
]


@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20
        }
        this.queryApi = 'deposit/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <Link to={`/depositList/${record.chargeOrderNo}`}>详情</Link>
    )

    render() {
        const { select, selectedRowKeys, deposit, notShow = [], loading, queryData, ...props } = this.props
        const { list, pagination } = deposit
        const { current } = this.state
        const { status } = queryData
        if (status == 1) {
            let arr = []
            columns.forEach(c => {
                if (!(c.key === 'remake' || c.key === 'refundTime' || c.key === 'resultCode' || c.key === 'reason')) {
                    arr.push(c)
                }
            })
            this.columns = arr
        } else {
            this.columns = columns
        }
        const rowSelection = select ? {
            type: "radio",
            onChange: this.onChange,
            selectedRowKeys,
            getCheckboxProps: record => ({
                disabled: !record.isrefund
            })
        } : null
        return (
            <div>
                <Table
                    dataSource={list}
                    scroll={tableScrollWidth(this.columns.length)}
                    columns={this.columns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="chargeOrderNo"
                />
            </div>
        )
    }
}

export default IndexTable

