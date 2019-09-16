/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/integralStrategy'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '策略名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t !== null ? t : '---'
    },
    {
        title: '周期',
        key: 'cycle',
        dataIndex: 'cycle',
        render: t => t === 1 ? '一次' : t === 2 ? '每天' : t === 3 ? '无限' : '---'
    },
    {
        title: '奖励次数',
        key: 'frequency',
        dataIndex: 'frequency',
        render: t => t !== null ? t : '---'
    },

    {
        title: '分值',
        key: 'score',
        dataIndex: 'score',
        render: t => t !== null ? t : '---'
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
        this.queryApi = 'integralStrategy/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <a onClick={ () => this.props.toggleModal(record) }>编辑</a>
        </div>
    )

    render() {
        const { select, selectedRowKeys, integralStrategy: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={ tableScrollWidth(newColumns.length) }
                    dataSource={ list }
                    columns={ newColumns }
                    pagination={ getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    }) }
                    // rowSelection={ rowSelection }
                    loading={ loading.effects[this.queryApi] }
                    { ...props }
                    rowKey="id"
                />
            </div>
        )
    }
}

export default IndexTable

