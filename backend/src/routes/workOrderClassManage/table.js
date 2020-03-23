/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/workOrderClassManage'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import { api } from "../../services/workOrderClassManage"
import Pc from "../../components/permissionControl"
import PopconfirmCustom from "@/components/PopconfirmCustom"

export const columns = [
    {
        title: '部门名称',
        key: 'dName',
        dataIndex: 'dName',
        render: t => t || "---"
    },
    {
        title: '成员人数',
        key: 'dNumber',
        dataIndex: 'dNumber',
        render: t => t || 0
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
        this.queryApi = 'workOrderClassManage/query'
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
                record.deleted === 0 && !record.dNumber ?
                    <Pc url={api.remove}>
                        <PopconfirmCustom
                            title="你确定要删除该部门?"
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
        const { select, selectedRowKeys, workOrderClassManage: { list, pagination }, notShow = [], loading, ...props } = this.props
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

