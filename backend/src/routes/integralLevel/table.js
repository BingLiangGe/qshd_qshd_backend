/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/integralLevel'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '组头衔',
        key: 'title',
        dataIndex: 'title',
        render: t => t !== null ? t : "---"
    },
    {
        title: '组级别',
        key: 'level',
        dataIndex: 'level',
        render: t => t !== null ? t : "---"
    },
    {
        title: '积分介于',
        key: 'maximum',
        dataIndex: 'maximum',
        render: (t, r) => {
            return <div>
                <span>{r.minimum || 0}</span>
                <span> ~ </span>
                <span>{t || 0}</span>
            </div>
        }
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
        this.queryApi = 'integralLevel/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <a onClick={() => this.props.toggleModal({ id: record })}>编辑</a>
        </div>
    )

    render() {
        const { select, selectedRowKeys, integralLevel: { list, pagination }, notShow = [], loading, ...props } = this.props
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

