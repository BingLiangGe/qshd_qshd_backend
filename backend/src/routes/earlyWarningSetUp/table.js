/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React, { Component } from 'react'
import { Table, Popconfirm } from 'antd'
import { Link } from 'dva/router'
import { defaultData, api } from '../../services/earlyWarningSetUp'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import Pc from "../../components/permissionControl"
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"


export const getParameter = (t, arr) => {
    const item = arr.filter(i => i.value === t || i.name === t)[0].name
    return item
}

export const columns = [
    {
        title: '预警标题',
        width: '20%',
        key: 'warningName',
        dataIndex: 'warningName',
        render: t => t || "---"
    },
    {
        title: '类型',
        key: 'type',
        dataIndex: 'type',
        render: t => t === 1 ? "硬件故障" : t === 2 ? "软件故障" : "---"
    },
    {
        title: '级别',
        key: 'level',
        dataIndex: 'level',
        render: t => t === 1 ? "常规" : t === 2 ? "低风险" : t === 3 ? "高风险" : t === 4 ? "事故" : "---"
    },
    {
        title: '参数',
        key: 'parameter',
        dataIndex: 'parameter'
    },
    // {
    //     title: '参数条件',
    //     key: 'number',
    //     dataIndex: 'number',
    //     render: (t, r) => t !== null ? <div>{
    //         r.parameter === "check_error_CELL_TEMP" ? "电池温度" :
    //             r.parameter === "check_error_CELL_VOLTAGE_DIFF" ? "压差" :
    //                 r.parameter === "check_error_BATTERY_DISCHARGE_ABNORMAL" ? "放电过度" :
    //                     r.parameter === "backup_bat_voltage_fire_pump" ? "消防泵备用电池电压" :
    //                         r.parameter === "backup_bat_voltage_industrial_control_panel" ? "工控板备用电池电压" :
    //                             r.parameter === "water_tanks" ? "消防水箱" :
    //                                 r.parameter === "smoke_enable" ? "烟感触发" :
    //                                     r.parameter === "check_error_BMS_Fang" ? "放电MOS错误" :
    //                                         r.parameter === "check_error_BMS_Chong" ? "充电MOS错误" :
    //                                             "---"
    //     }{r.req ? "大于" : "小于"}<b>{t}</b></div> : "---",
    // },
    {
        title: '阈值',
        width: "20%",
        key: 'value',
        dataIndex: 'value',
        render: t => t !== null ? t : "---"
    },
    {
        title: '提醒方式',
        key: 'msgForm',
        dataIndex: 'msgForm',
        render: t => {
            let str = ""
            if (typeof t === "string" && t) {
                const arr = t.split(",")
                arr.forEach(i => {
                    if (str) {
                        str += "，"
                    }
                    if (+i === 1) {
                        str += "短信"
                    } else if (+i === 2) {
                        str += "钉钉群"
                    } else if (+i === 3) {
                        str += "电话"
                    }
                })
            } else {
                str = "---"
            }
            return str
        }
    },
    // {
    //     title: '频次',
    //     key: 'warningName',
    //     dataIndex: 'warningName',
    //     render: t => t || "---",
    // },
    {
        title: '处理人',
        key: 'informUser',
        dataIndex: 'informUser',
        render: t => t ? "设备负责人, " + t : "设备负责人"
    },
    {
        title: '电话',
        key: 'informUserMobile',
        dataIndex: 'informUserMobile',
        render: t => t || "---"
    },
    // {
    //     title: '预警次数',
    //     key: 'msgCount',
    //     dataIndex: 'msgCount',
    //     render: t => t !== null ? <div style={{ color: "#0033FF" }}>{t}</div> : "---",
    // },
    // {
    //     title: '已处理',
    //     key: 'msgIsComplet',
    //     dataIndex: 'msgIsComplet',
    //     render: t => t !== null ? <div style={{ color: "#08AF08" }}>{t}</div> : "---",
    // },
    // {
    //     title: '未处理',
    //     key: 'msgUntreated',
    //     dataIndex: 'msgUntreated',
    //     render: t => t !== null ? <div style={{ color: "#E81239" }}>{t}</div> : "---",
    // },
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
        this.queryApi = 'earlyWarningSetUp/query'
        this.columns = columns.map(c =>
            c.key === 'opt' ? { ...c, render: this.renderOpt }
                : c.key === 'parameter' ? { ...c, render: this.renderParameter }
                : c
        )
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderParameter = (t, r) => {
        const { earlyWarningSetUp: { parameterList = [] } } = this.props
        return getParameter(t, parameterList)
    }

    renderOpt = (text, record) => (
        <div>
            <span style={{ marginRight: "10px" }}>
                <Pc url={api.modify}>
                    <a onClick={() => this.props.toggleModal({ id: record })}>编辑</a>
                </Pc>
            </span>
            <Pc url={api.remove}>
                <PopconfirmCustom
                    title="你确定要删除该预警?"
                    onPopOk={() => this.props.removeWarning(record.id)}
                >
                    <a>删除</a>
                </PopconfirmCustom>
            </Pc>
        </div>
    )

    render() {
        const { select, selectedRowKeys, earlyWarningSetUp: { list, pagination }, notShow = [], loading, ...props } = this.props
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

