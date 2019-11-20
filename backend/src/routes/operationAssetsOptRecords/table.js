/**
 * Created by C:\Users\CH_Wang on 2018/11/19.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { defaultData } from '../../services/faultRecord'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { getAlarmStatus, getfaultRecordType } from '../../utils/util'
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '站点名称',
        dataIndex: 'name',
        key: 'name',
        render: t => t || "---"
    },
    {
        title: '舱门号',
        dataIndex: 'serial',
        key: 'serial',
        render: t => t || "---"
    },
    {
        title: '设置类型',
        dataIndex: 'type',
        key: 'type',
        render: (text, record) => getfaultRecordType(record.type)
    },
    {
        title: '电池条码',
        dataIndex: 'barCode',
        key: 'barCode',
        render: t => t || "---"
    },
    {
        title: '设置时间',
        dataIndex: 'ctime',
        key: 'ctime',
        render: t => t || "---"
    },
    {
        title: '操作账号',
        dataIndex: 'userName',
        key: 'userName',
        render: t => t || "---"
    },
    {
        title: '设置原因',
        dataIndex: 'reason',
        key: 'reason',
        width: "20%",
        render: text => {
            return (
                <div>{text || "---"}</div>
            )
        }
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
        this.queryApi = 'faultRecord/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            {/*<Link to={`/faultRecord/${record.sno}`}>详情</Link>*/}
        </div>
    )

    render() {
        const { select, selectedRowKeys, faultRecord: { list, pagination }, notShow = [], loading, ...props } = this.props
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
                    rowKey="ctime"
                />
            </div>
        )
    }
}

export default IndexTable

