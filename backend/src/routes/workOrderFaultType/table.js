/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/workOrderFaultType'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import { api } from "../../services/workOrderFaultType"
import Pc from "../../components/permissionControl"
import PopconfirmCustom from "@/components/PopconfirmCustom"

export const columns = [
    {
        title: '故障名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '所属工单类型',
        key: 'docTypeId',
        dataIndex: 'docTypeId',
        render: t => t !== null ? t : "---"
    },
    {
        title: '工单数',
        key: 'docNumber',
        dataIndex: 'docNumber',
        render: t => t || "0"
    },
    {
        title: '启用状态',
        key: 'status',
        dataIndex: 'status',
        render: t => t === 1 ? <span style={{ color: "green" }}>已启用</span> : <span style={{ color: "red" }}>未启用</span>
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
        this.queryApi = 'workOrderFaultType/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Pc url={api.update}>
                <a onClick={() => this.props.toggleModal({ id: record })}>编辑</a>
            </Pc>
            {
                record.deleted === 0 ?
                    <Pc url={api.remove}>
                        <PopconfirmCustom
                            title="你确定要删除该工单类型?"
                            onPopOk={() => this.props.deleteItem(record.id)}
                        >
                            <a style={{ marginLeft: "10px" }}>删除</a>
                        </PopconfirmCustom>
                    </Pc>
                    : null
            }
        </div>
    )

    render() {
        const { select, selectedRowKeys, workOrderFaultType: { list, pagination }, notShow = [], loading, ...props } = this.props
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

