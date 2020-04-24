/**
 * Created by C:\Users\admin on 2020/01/13.
 */

import React, { Component } from 'react'
import { message, Table, Tooltip } from 'antd'
import { Link } from 'dva/router'
import { api, defaultData } from '../../services/refundApplication'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import moment from "moment"
import Pc from '@/components/permissionControl'

export const columns = [
    {
        title: '用户ID',
        key: 'userId',
        width: 70,
        dataIndex: 'userId',
        render: t => t || "---"
    },
    {
        title: '用户昵称',
        width: 100,
        key: 'userNickname',
        dataIndex: 'userNickname',
        render: t => t || "---"
    },
    {
        title: '退款类型',
        key: 'refundTypeDesc',
        width: 70,
        dataIndex: 'refundTypeDesc',
        render: t => t || "---"
    },
    {
        title: '退款金额(元)',
        width: 80,
        key: 'refundValue',
        dataIndex: 'refundValue',
        render: t => t !== null ? t : "---"
    },
    {
        title: '美团付款交易单号',
        width: 150,
        key: 'tradeNo',
        dataIndex: 'tradeNo',
        render: t => t || "---"
    },
    {
        title: '系统充值单号',
        width: 150,
        key: 'chargeOrderNo',
        dataIndex: 'chargeOrderNo',
        render: t => t || "---"
    },
    {
        title: '系统付款单号',
        key: 'refundChargeOrderNo',
        width: 150,
        dataIndex: 'refundChargeOrderNo',
        render: t => t || "---"
    },
    {
        title: '渠道名称',
        key: 'channel',
        width: 100,
        dataIndex: 'channel',
        render: t => t || "---"
    },
    {
        title: '城市',
        key: 'city',
        width: 70,
        dataIndex: 'city',
        render: t => t || "---"
    },
    {
        title: '申请时间',
        key: 'ctime',
        width: 150,
        dataIndex: 'ctime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '户名',
        width: 80,
        key: 'cardName',
        dataIndex: 'cardName',
        render: t => t || "---"
    },
    {
        title: '卡号',
        width: 120,
        key: 'cardNum',
        dataIndex: 'cardNum',
        render: t => t || "---"
    },
    {
        title: '银行',
        width: 80,
        key: 'cardBank',
        dataIndex: 'cardBank',
        render: t => t || "---"
    },
    {
        title: '开户网点',
        width: 100,
        key: 'cardOpenbank',
        dataIndex: 'cardOpenbank',
        render: (t, r) => (r.cardPrivnce || "") + "" + (r.cardCity ? " - " + r.cardCity : "") + (t ? " - " + t : "")
    },
    {
        title: '审批状态',
        width: 70,
        key: 'applyStatusDesc',
        dataIndex: 'applyStatusDesc',
        render: t => t || "---"
        // render: t => {
        //     let str = "未知"
        //     switch (t) {
        //         case 10:
        //             str = "查询"
        //             break
        //         case 60:
        //             str = "已发起"
        //             break
        //         case 98:
        //             str = "线下退款失败"
        //             break
        //         case 99:
        //             str = "退款失败"
        //             break
        //         case 100:
        //             str = "退款成功"
        //             break
        //     }
        //     return str
        // }
    },
    {
        title: '备注',
        width: 100,
        key: 'remake',
        dataIndex: 'remake',
        render: t => {
            const text = t && t.length > 10 ? t.substr(0, 10) + "..." : (t || "---")
            return (
                <Tooltip title={t ? <div style={{ overflowWrap: "break-word" }}>{t}</div> : null}>
                    <span>{text}</span>
                </Tooltip>
            )
        }
    },
    {
        title: '操作',
        width: 120,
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
        this.queryApi = 'refundApplication/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => {
        const { queryData } = this.props
        const applyStatus = Number(queryData.applyStatus)
        return (
            <div>
                {
                    record.refundable === 1 && applyStatus === 3 ?
                        <Pc url={api.approval}>
                            <a onClick={() => this.modalToggle(record)} style={{ marginRight: "10px" }}>操作</a>
                        </Pc>
                        : null
                }
                <a onClick={() => this.props.toggleDetailModal(record)}>详情</a>
            </div>
        )
    }

    modalToggle = (record) => {
        const { dispatch, modalToggle } = this.props
        new Promise(resolve => {
            dispatch({
                type: "refundApplication/getApplyImgs",
                payload: {
                    mtRefundId: record.id
                },
                resolve
            })
        })
        modalToggle({ args: record })
    }

    render() {
        const { select, selectedRowKeys, refundApplication: { list, pagination }, notShow = [], loading, ...props } = this.props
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

