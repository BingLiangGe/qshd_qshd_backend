/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/monthlyAccount';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import ViewImages from '../../components/ViewImages';
import moment from "moment"
import { typeOptions } from "./detailFilter"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '创建时间',
        key: 'ctimeDesc',
        dataIndex: 'ctimeDesc',
        render: t => t !== null ? t : "---"
    },
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t !== null ? t : "---"
    },
    {
        title: '用户名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t !== null ? t : "---"
    },
    {
        title: '操作类型',
        key: 'typeDesc',
        dataIndex: 'typeDesc',
        render: t => t !== null ? t : "---"
    },
    {
        title: '现金金额(元)',
        key: 'currentAmount',
        dataIndex: 'currentAmount',
        render: t => t !== null ? t : "---"
    },
    {
        title: '红包金额(元)',
        key: 'mobilePeferences',
        dataIndex: 'mobilePeferences',
        render: t => t !== null ? t : "---"
    },
    {
        title: '现金余额(元)',
        key: 'accountBalance',
        dataIndex: 'accountBalance',
        render: t => t !== null ? t : "---"
    },
    {
        title: '红包余额(元)',
        key: 'preferentialBalance',
        dataIndex: 'preferentialBalance',
        render: t => t !== null ? t : "---"
    },
    {
        title: '交易状态',
        key: 'statusDesc',
        dataIndex: 'statusDesc',
        render: t => t !== null ? t : "---"
    },
    {
        title: '地区',
        key: 'city',
        dataIndex: 'city',
        render: t => t || "---"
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
        this.queryApi = 'monthlyAccount/detail';
        this.columns = columns.map(c =>
            c.key === 'opt' ? { ...c, render: this.renderOpt } :
                c
        );
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <a onClick={() => this.props.toggleDetailModal(record)}>详情</a>
        </div>
    )

    render() {
        const { select, selectedRowKeysDetail, monthlyAccount: { detail, paginationDetail }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys: selectedRowKeysDetail
        } : null;
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={detail}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: paginationDetail.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    // rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="index"
                />
            </div>
        );
    }
}

export default IndexTable;

