/**
 * Created by lcchen on 2018/08/20.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/rentList'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '订单号',
        key: 'orderNo',
        dataIndex: 'orderNo'
    },
    {
        title: '订单状态',
        key: 'statusDesc',
        dataIndex: 'statusDesc'
    },
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId'
    },
    {
        title: '租金金额',
        dataIndex: 'fee',
        key: 'fee',
        render: t => t || "---"
    },
    {
        title: '退款金额',
        dataIndex: 'refundFee',
        key: 'refundFee',
        render: t => t || "---"
    },
    {
        title: '支付类型',
        dataIndex: 'payTypeDesc',
        key: 'payTypeDesc',
        render: t => t || "---"
    },
    {
        title: '服务类型',
        dataIndex: 'serviceType',
        key: 'serviceType',
        render: t => t || "---"
    },
    {
        title: '用户名称',
        key: 'userName',
        dataIndex: 'userName'
    },
    {
        title: '到期时间',
        key: 'validTime',
        dataIndex: 'validTime'
    },
    {
        title: '支付时间',
        key: 'payTime',
        dataIndex: 'payTime'
    },
    {
        title: '前一张订单号',
        key: 'preOrderNo',
        dataIndex: 'preOrderNo'
    },
    {
        title: '缴费城市',
        key: 'city',
        dataIndex: 'city',
        render: t => t || "---"
    },
    {
        title: '时长',
        key: 'num',
        dataIndex: 'num',
        render: t => t || "---"
    }
    // {
    // 	title: '操作',
    // 	key: 'opt',
    // }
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
        this.queryApi = 'rentList/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={`/rentList/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, rentList: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current } = this.state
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
                    // rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        )
    }
}

export default IndexTable

