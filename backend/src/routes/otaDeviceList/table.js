/**
 * Created by C:\Users\admin on 2019/04/03.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/otaDeviceList'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import moment from "moment"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '站点名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '设备MAC',
        key: 'mac',
        dataIndex: 'mac',
        render: t => t || "---"
    },
    {
        title: '版本号',
        width: '20%',
        key: 'version',
        dataIndex: 'version',
        render: t => t || "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '城市',
        key: 'city',
        dataIndex: 'city',
        render: t => t || "---"
    },
    {
        title: '在线情况',
        key: 'onlineStatus',
        dataIndex: 'onlineStatus',
        render: t => t === 1 ? "在线" : t === 2 ? "离线" : "---"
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
        this.queryApi = 'otaDeviceList/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={`/otaDeviceList/${record.mac}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, otaDeviceList: { list, pagination }, notShow = [], loading, ...props } = this.props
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
                    rowKey="mac"
                />
            </div>
        )
    }
}

export default IndexTable

