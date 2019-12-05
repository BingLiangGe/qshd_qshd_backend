/**
 * Created by lcchen on 2018/07/10.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { defaultData } from '../../services/feeStandard'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '收费名称',
        key: 'name',
        dataIndex: 'name',
        render: t => {
            const subIndex = 30
            if (t.length > subIndex) {
                let item = []
                for (let i = 0; i < t.length; i += subIndex) {
                    item.push(<span>{t.substr(i, subIndex)}</span>)
                    if (t.length - i >= 30) {
                        item.push(<br/>)
                    }
                }
                return item
            } else {
                return t || "---"
            }
        }
    },
    {
        title: '省会',
        key: 'province',
        dataIndex: 'province',
        render: t => t || "---"
    },
    {
        title: '城市',
        key: 'city',
        dataIndex: 'city',
        render: t => t || "---"
    },
    {
        title: '类型',
        key: 'serviceType',
        dataIndex: 'serviceType',
        render: t => t === 0 ? "单电" : t === 1 ? "双电" : "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '修改时间',
        key: 'utime',
        dataIndex: 'utime',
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
            current: 1, size: 20
        }
        this.queryApi = 'feeStandard/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    toDetail = (text) => {
        const { dispatch } = this.props
        dispatch({ type: 'feeStandard/detail', id: text.id })
    }

    renderOpt = (text) => (
        <a onClick={() => this.toDetail(text)}>详情</a>
    )

    render() {
        const { select, selectedRowKeys, feeStandard: { list, pagination }, notShow = [], loading, ...props } = this.props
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

