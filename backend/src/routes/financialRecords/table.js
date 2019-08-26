/**
 * Created by C:\Users\admin on 2019/01/14.
 */

import React, { Component } from 'react';
import { Table, Popconfirm } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/financialRecords';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment";
import Pc, { isReleaseVersion } from '@/components/permissionControl';
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '订单号',
        key: 'chargeOrderNo',
        dataIndex: 'chargeOrderNo',
        render: (text, record) => text || "---"
    },
    {
        title: '企业名称',
        key: 'username',
        dataIndex: 'username',
        render: (text, record) => text || "---"
    },
    {
        title: '订单类型',
        key: 'payType',
        dataIndex: 'payType',
        render: (text, record) => text === 8 ? "余额充值" : text === 9 ? "保证金充值" : "---"
    },
    {
        title: '操作金额',
        key: 'fee',
        dataIndex: 'fee',
        render: (text, record) => text || "---"
    },
    {
        title: '赠送金额',
        dataIndex: 'discountMoney',
        key: 'discountMoney',
        render: text => text !== null ? text : "---",
    },
    {
        title: '操作时间',
        key: 'sysUtime',
        dataIndex: 'sysUtime',
        render: (text, record) => text || "---"
    },
    {
        title: '操作账户',
        key: 'sysUserName',
        dataIndex: 'sysUserName',
        render: (text, record) => text || "---"
    },
    {
        title: '状态',
        key: 'status',
        dataIndex: 'status',
        render: (text, record) => text === -1 ? "已撤销" : text === 5 ? "订单完成" : "---"
    },
    {
        title: '操作',
        key: 'opt',
    }
];

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
        };
        this.queryApi = 'financialRecords/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    revoke = (chargeOrderNo) => {
        const { dispatch, query } = this.props
        new Promise((resolve) => {
            dispatch({
                type: "financialRecords/revoke",
                payload: chargeOrderNo,
                resolve
            })
        }).then(res => {
            query({ random: Math.random() })
        })

    }

    renderOpt = (text, record) => {
        if (moment(record.sysUtime).valueOf() + (1000 * 60 * 60 * 24) > Date.now() && record.status !== -1) {
            return (
                <Pc url={api.revoke}>
                    <PopconfirmCustom
                        title="确定要撤销?"
                        onPopOk={() => this.revoke(record.chargeOrderNo)}
                    >
                        <a>撤销</a>
                    </PopconfirmCustom>
                </Pc>
            )
        }
        return null
    }

    render() {
        const { select, selectedRowKeys, financialRecords: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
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
                    rowKey="id"
                />
            </div>
        );
    }
}

export default IndexTable;

