/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react'
import { Table, Modal, Form } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../../services/firmwareUpdate'
import getPagination from '../../../components/pagination'
import { onSetItemDecorator } from '../../../components/export'
import { tableDecorator } from '../../../components/tableDecorator'
import moment from "moment"
import PermissionControl from '../../../components/permissionControl'
import { tableScrollWidth } from "@/configs/config"


export const columns = [
    {
        title: '升级规则编号',
        key: 'ruleSno',
        dataIndex: 'ruleSno',
        render: t => t || "---"
    },
    {
        title: 'ota升级包id',
        key: 'otaPackageId',
        dataIndex: 'otaPackageId',
        render: t => t || "---"
    },
    {
        title: '柜子mac',
        key: 'cabinetMac',
        dataIndex: 'cabinetMac',
        render: t => t || "---"
    },
    {
        title: '站点名',
        key: 'cabinetName',
        dataIndex: 'cabinetName',
        width: "8%",
        render: t => t || "---"
    },
    {
        title: '升级状态',
        key: 'upgradeStatus',
        dataIndex: 'upgradeStatus',
        render: t => t === 0 ? "未升级" : t === 1 ? "升级失败" : t === 2 ? "升级成功" : "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '更新时间',
        key: 'utime',
        dataIndex: 'utime',
        render: t => t || "---"
    },
    {
        title: '升级包版本号',
        key: 'version',
        dataIndex: 'version',
        render: t => t || "---"
    },
    {
        title: '成功仓门数',
        key: 'successDoor',
        dataIndex: 'successDoor',
        render: t => t !== null ? t : "---"
    },
    {
        title: '失败仓门数',
        key: 'failDoor',
        dataIndex: 'failDoor',
        render: t => t !== null ? t : "---"
    },
    {
        title: '地区',
        key: 'city',
        dataIndex: 'city',
        render: (t, r) => t !== null ? t : "---"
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
        this.queryApi = 'firmwareUpdate/otaRuleUpgradeRecord'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    render() {
        const { select, selectedRowKeys, firmwareUpdate: { ruleRecordList, ruleRecordPagination }, notShow = [], loading, dispatch, ...props } = this.props
        const { current } = this.state
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={ruleRecordList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: ruleRecordPagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        )
    }
}

export default IndexTable

