/**
 * Created by C:\Users\admin on 2019/06/25.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/monthlyAccount';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '年/月份',
        key: 'str',
        dataIndex: 'str',
        render: t => t ? moment(t).format("YYYY-MM") : "---"
    },
    {
        title: '有效用户总数',
        key: 'num',
        dataIndex: 'num',
        render: t => t !== null ? t : "---"
    },
    // {
    //     title: '累计交易金额(元)',
    //     key: 'name',
    //     dataIndex: 'name',
    //     render: t => t || "---"
    // },
    {
        title: '收入(元)',
        key: 'profit',
        dataIndex: 'profit',
        render: t => t !== null ? Number(t).toLocaleString() : "---"
    },
    {
        title: '支出(元)',
        key: 'expenditure',
        dataIndex: 'expenditure',
        render: t => t !== null ? Number(t).toLocaleString() : "---"
    },
    {
        title: '优惠费用(元)',
        key: 'discount',
        dataIndex: 'discount',
        render: t => t !== null ? Number(t).toLocaleString() : "---"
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
        this.queryApi = 'monthlyAccount/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        record.str ? <div>
            <Link to={`/monthlyAccount/${moment(record.str).format("YYYY-MM")}`}>明细</Link>
        </div>
            : "---"
    )

    render() {
        const { select, selectedRowKeys, monthlyAccount: { list, pagination }, notShow = [], loading, ...props } = this.props;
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
                    // rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        );
    }
}

export default IndexTable;

