/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import React, { Component } from 'react';
import { Table, Tooltip } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/batteryLose';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '订单编号',
        key: 'orderNos',
        dataIndex: 'orderNos',
        render: t => {
            const text = t && t.length > 20 ? t.substr(0, 20) + "..." : (t || "---")
            return (
                <Tooltip title={t ? <div style={{ overflowWrap: "break-word" }}>{t}</div> : null}>
                    <span>{text}</span>
                </Tooltip>
            )
        }
    },
    {
        title: '电池条码',
        key: 'barCode',
        dataIndex: 'barCode',
        render: t => t || "---"
    },
    {
        title: '用户昵称',
        key: 'userNickname',
        dataIndex: 'userNickname',
        render: t => t || "---"
    },
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t || "---"
    },
    // {
    //     title: '用户类型',
    //     dataIndex: 'depositCompanyOrderNos',
    //     render: (t, r) => t ? `企业( ${r.companyName} )` : '个人',
    //     key: 'depositCompanyOrderNos',
    // },
    // 丢失操作
    {
        title: '申请时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    // {
    //     title: '恢复请求',
    //     key: 'utime',
    //     dataIndex: 'utime',
    //     render: (t, r) => r.companyId ? `押金: ${(r.amount || "0") + "元"}, 租金: ${(r.companyFee || "0") + "元"}` : `押金: ${(r.amount || "0") + "元"}, 增加天数: ${(r.cardDay || "0") + "天"}`
    // },
    {
        title: '操作人',
        key: 'sysUserName',
        dataIndex: 'sysUserName',
        render: t => t || "---"
    },
    {
        title: '申请原因',
        key: 'refundReason',
        dataIndex: 'refundReason',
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
        title: '状态',
        dataIndex: 'status',
        key: 'status',
        render: t => t === 1 ? "待审核" : t === 2 ? "审核通过" : t === 3 ? "审核不通过" : t === 4 ? "已退款" : "---"
    },
    {
        title: "操作",
        key: "opt",
        dataIndex: "opt",
    }
];

@tableDecorator
@onSetItemDecorator
class DetailTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
        };
        this.queryApi = 'batteryLose/applylist';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    renderOpt = (text, record) => (
        <div>
            {
                record.status === 1 ?
                    <a onClick={() => this.showRestoreModal(record)}>审批</a>
                    : <a onClick={() => this.showRestoreModal(record, 1)}>详情</a>
            }
        </div>
    )

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    showRestoreModal = (record, readonly) => {
        const { modalToggle } = this.props
        modalToggle({ args: record, pageType: 2, readonly })
    }

    render() {
        const { batteryLose: { applyList, applyPagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={applyList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: applyPagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        );
    }
}

export default DetailTable;

