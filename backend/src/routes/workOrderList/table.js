/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React, { Component } from 'react'
import { Table, Tooltip } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/workOrderList'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import { api } from "../../services/workOrderList"
import Pc from "../../components/permissionControl"


export const columns = [
    {
        title: '工单标题',
        key: 'title',
        dataIndex: 'title',
        width: "10%",
        render: t => {
            const omitStr = t.substr(0, 10)
            return t !== null ?
                <Tooltip title={t.length > 10 ? t : null}>
                    <span>{omitStr}{t.length > 10 ? "..." : ""}</span>
                </Tooltip>
                : null
        }
    },
    {
        title: '地域',
        key: 'province',
        dataIndex: 'province',
        render: (t, r) => t ? t + (r.city ? "-" + r.city : "") + (r.area ? "-" + r.area : "") : "---"
    },
    {
        title: '关联设备sno',
        key: 'sno',
        dataIndex: 'sno',
        render: t => t || "---"
    },
    {
        title: '类型',
        key: 'docType',
        dataIndex: 'docType'
    },
    {
        title: '状态',
        key: 'status',
        dataIndex: 'status',
        // render: t => t === 0 ? "处理中" : t === 1 ? "已解决" : t === 2 ? "已关闭" : "---"
        render: t => t || "---"
    },
    {
        title: '优先级',
        key: 'priority',
        dataIndex: 'priority',
        // render: t => t === 0 ? "低" : t === 1 ? "中" : t === 2 ? "高" : t === 3 ? "紧急" : "---"
        render: t => t || "---"
    },
    {
        title: '发布人',
        key: 'createPeopleName',
        dataIndex: 'createPeopleName',
        render: t => t || "---"
    },
    {
        title: '受理人',
        key: 'receiverName',
        dataIndex: 'receiverName',
        render: t => t || "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '已耗时',
        key: 'timeConsum',
        dataIndex: 'timeConsum',
        render: t => t !== null && t !== 0 ? (t || 0) + "小时" : "---"
    },
    {
        title: '评分',
        key: 'evaluate',
        dataIndex: 'evaluate',
        render: t => t ? <div>
            <span style={{ color: "red" }}>{"★".repeat(t)}</span>
            <span style={{ color: "#DEDFDA" }}>{"☆".repeat(5 - t)}</span>
        </div> : "---"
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
        this.queryApi = 'workOrderList/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Pc url={api.docremarkscore}>
                <a onClick={() => this.props.toggleDetailModal({ id: record })}>详情</a>
            </Pc>
            <Pc url={api.update}>
                <a onClick={() => this.props.toggleModal({ id: record })} style={{ marginLeft: "10px" }}>编辑</a>
            </Pc>
            <Pc url={api.add}>
                <a onClick={() => this.props.toggleModal({ id: record, pageCopy: true })}
                   style={{ marginLeft: "10px" }}>复制</a>
            </Pc>
        </div>
    )

    render() {
        const { select, selectedRowKeys, workOrderList: { list, pagination }, notShow = [], loading, ...props } = this.props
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