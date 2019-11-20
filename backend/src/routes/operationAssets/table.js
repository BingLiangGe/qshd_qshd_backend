/**
 * Created by C:\Users\admin on 2019/11/20.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/operationAssets'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: 'ID',
        key: 'id',
        dataIndex: 'id',
        render: t => t !== null ? t : "---"
    },
    {
        title: '姓名',
        key: 'userName',
        dataIndex: 'userName',
        render: t => t !== null ? t : "---"
    },
    {
        title: '手机号码',
        key: 'mobile',
        dataIndex: 'mobile',
        render: t => t !== null ? t : "---"
    },
    {
        title: '待补电池',
        key: 'repairBattery',
        dataIndex: 'repairBattery',
        render: t => t !== null ? t : "---"
    },
    {
        title: '待入库电池',
        key: 'enterBattery',
        dataIndex: 'enterBattery',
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
        this.queryApi = 'operationAssets/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={{
                pathname: "/operationAssetsOptRecords",
                query: { userName: encodeURIComponent(record.userName) }
            }}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, operationAssets: { list, pagination }, notShow = [], loading, ...props } = this.props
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

