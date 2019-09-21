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
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t !== null ? t : "---"
    },
    {
        title: '用户昵称',
        key: 'userName',
        dataIndex: 'userName',
        render: t => t !== null ? t : "---"
    },
    {
        title: '日期',
        key: 'utime',
        dataIndex: 'utime',
        render: t => t !== null ? t : "---"
    },
    {
        title: '净收入',
        key: 'netIncome',
        dataIndex: 'netIncome',
        render: (t, r) => t !== null ? (
            r.status === 7 ? "-" + t : t
        ) : "---"
    }
    // {
    //     title: '操作',
    //     key: 'opt'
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
        this.queryApi = 'agentBusinessIncome/detail'
        this.columns = columns
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    render() {
        const { select, selectedRowKeys, agentBusinessIncome: { dayList, dayPagination }, notShow = [], loading, ...props } = this.props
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
                    dataSource={dayList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: dayPagination.total,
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

