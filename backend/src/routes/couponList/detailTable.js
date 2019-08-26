/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/couponList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t || "---"
    },
    {
        title: '用户昵称',
        key: 'nickname',
        dataIndex: 'nickname',
        render: t => t || "---"
    },
    {
        title: '城市',
        key: 'city',
        dataIndex: 'city',
        render: t => t || "---"
    },
    {
        title: '发放时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '使用时间',
        key: 'utime',
        dataIndex: 'utime',
        render: t => t || "---"
    },
    {
        title: '面额',
        key: 'denomination',
        dataIndex: 'denomination',
        render: t => t || "---"
    },
    {
        title: '使用状态',//1：已领取  2:已使用 7 失效
        key: 'used',
        dataIndex: 'used',
        render: t => t === 1 ? "已领取" : t === 2 ? "已使用" : t === 7 ? "失效" : "---"
    },
    {
        title: '发放原因',
        key: 'remarks',
        dataIndex: 'remarks',
        render: t => t || "---"
    },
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
        this.queryApi = 'couponList/detailListQuery';
        this.columns = columns
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    render() {
        const { couponList: { couponUsedList, couponUsedPagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={couponUsedList}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: couponUsedPagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="index"
                />
            </div>
        );
    }
}

export default DetailTable;

