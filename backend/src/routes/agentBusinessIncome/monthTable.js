/**
 * Created by C:\Users\admin on 2019/09/21.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/agentBusinessIncome'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import moment from "moment"

export const columns = [
    {
        title: '日期',
        key: 'utime',
        dataIndex: 'utime',
        render: t => t !== null ? t : "---"
    },
    {
        title: '收入',
        key: 'income',
        dataIndex: 'income',
        render: t => t !== null ? t : "---"
    },
    {
        title: '退款',
        key: 'refund',
        dataIndex: 'refund',
        render: t => t !== null ? t : "---"
    },
    {
        title: '净收入',
        key: 'netIncome',
        dataIndex: 'netIncome',
        render: t => t !== null ? t : "---"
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
            current: 1, size: 20
        }
        this.queryApi = 'agentBusinessIncome/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={`/agentBusinessIncome/${moment(record.ctime, "YYYY年MM月").format("YYYY-MM-DD")}/${moment(record.utime, "YYYY年MM月DD日").format("YYYY-MM-DD")}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, agentBusinessIncome: { monthList, monthPagination }, notShow = [], loading, ...props } = this.props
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
                    dataSource={monthList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: monthPagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        )
    }
}

export default IndexTable

