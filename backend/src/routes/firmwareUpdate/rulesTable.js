/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react'
import { Table, Popconfirm } from 'antd'
import { Link } from 'dva/router'
import { api, defaultData } from '../../services/firmwareUpdate'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import moment from "moment"
import PermissionControl from '@/components/permissionControl'
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"

const renderArr = (t) => {
    if (t && t instanceof Array) {
        let itemDom = ""
        t.forEach((item, index) => {
            itemDom += `${item}${index !== (t.length - 1) ? ", " : ""}`
        })
        return itemDom
    } else {
        return "---"
    }
}

const columns = [
    {
        title: '固件ID',
        key: 'otaPackageId',
        dataIndex: 'otaPackageId',
        render: t => t || "---"
    },
    {
        title: '规则SNO',
        key: 'otaRuleSno',
        dataIndex: 'otaRuleSno',
        render: t => t || "---"
    },
    {
        title: 'MAC列表',
        key: 'cabinetMacList',
        dataIndex: 'cabinetMacList',
        width: "15%",
        render: renderArr
    },
    {
        title: '城市列表',
        key: 'cityList',
        width: "15%",
        dataIndex: 'cityList',
        render: renderArr
    },
    {
        title: '开始时间',
        key: 'beginTime',
        dataIndex: 'beginTime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '结束时间',
        key: 'endTime',
        dataIndex: 'endTime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '操作',
        key: 'opt'
    }
]

@tableDecorator
@onSetItemDecorator
class RulesTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20
        }
        this.queryApi = 'firmwareUpdate/ruleList'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    startRule = (otaRuleSno) => {
        const { dispatch } = this.props
        dispatch({
            type: "firmwareUpdate/startRule",
            payload: {
                otaRuleSno
            }
        })
    }

    renderOpt = (text, record) => (
        <div>
            <PermissionControl url="/device/cabinet/otarule/start">
                <PopconfirmCustom
                    title="确定要开始执行升级规则?"
                    onPopOk={() => this.startRule(record.otaRuleSno)}
                >
                    <a>执行</a>
                </PopconfirmCustom>
            </PermissionControl>
            <PermissionControl url={api.otaRuleUpgradeRecord}>
                <Link to={`/firmwareUpdate/ruleRecord/${record.otaRuleSno}`} style={{ marginLeft: "1em" }}>详情</Link>
            </PermissionControl>
        </div>
    )

    render() {
        const { select, selectedRowKeys, firmwareUpdate: { ruleList, rulePagination }, notShow = [], loading, ...props } = this.props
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
                    dataSource={ruleList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: rulePagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="otaRuleSno"
                />
            </div>
        )
    }
}

export default RulesTable

