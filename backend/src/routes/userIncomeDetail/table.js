/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/userIncomeDetail';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment";
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '地区',
        key: 'city',
        dataIndex: 'city',
        render: (text, record) => text || "---"
    },
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: (text, record) => text || "---"
    },
    {
        title: '用户昵称',
        key: 'userName',
        dataIndex: 'userName',
        render: (text, record) => text || "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: (text, record) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---",
    },
    {
        title: '收入',
        key: 'money',
        dataIndex: 'money',
        render: (text, record) => text || "---"
    },
    // {
    // 	title: '操作',
    // 	key: 'opt',
    // }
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
        this.queryApi = 'userIncomeDetail/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/userIncomeDetail/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, userIncomeDetail: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

