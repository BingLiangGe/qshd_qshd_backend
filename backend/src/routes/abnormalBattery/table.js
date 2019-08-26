/**
 * Created by C:\Users\admin on 2019/01/25.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/abnormalBattery';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '电池条码',
        key: 'orderBaSn',
        dataIndex: 'orderBaSn',
        render: (text, record) => text || "---"
    },
    {
        title: '更新时间',
        key: 'utime',
        dataIndex: 'utime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
    },
    {
        title: '订单号',
        key: 'orderNo',
        dataIndex: 'orderNo',
        render: (text, record) => text || "---"
    },
    {
        title: '站点名称',
        key: 'deviceSnoName',
        dataIndex: 'deviceSnoName',
        render: (text, record) => text || "---"
    },
    {
        title: '统计时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
    },
    {
        title: '负责人',
        key: 'username',
        dataIndex: 'username',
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
        this.queryApi = 'abnormalBattery/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/abnormalBattery/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, abnormalBattery: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

