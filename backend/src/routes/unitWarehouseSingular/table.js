/**
 * Created by C:\Users\admin on 2019/07/24.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/unitWarehouseSingular';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '换电柜名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---",
    },
    {
        title: '柜子mac',
        key: 'mac',
        dataIndex: 'mac',
        render: t => t || "---",
    },
    {
        title: '舱门号',
        key: 'door',
        dataIndex: 'door',
        render: t => t || "---",
    },
    {
        title: '舱门状态',
        key: 'doorType',
        dataIndex: 'doorType',
        render: t => t === 0 ? "关闭" : t === 1 ? "开启" : "---",
    },
    {
        title: '是否禁用',
        key: 'doorEnable',
        dataIndex: 'doorEnable',
        render: t => t === 0 ? "启用" : t === 1 ? "禁用" : "---",
    },
    {
        title: '舱门版本',
        key: 'ver',
        dataIndex: 'ver',
        render: t => t || "---",
    },
    {
        title: '操作时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---",
    },
    {
        title: '电池条码',
        key: 'barcode',
        dataIndex: 'barcode',
        render: t => t || "---",
    },
    {
        title: 'CAN通讯',
        key: 'changeType',
        dataIndex: 'changeType',
        render: t => t === 0 ? "无 -> 有" : t === 1 ? "有 -> 无" : t === 2 ? "有" : t === 3 ? "无" : "---",
    },
    {
        title: '电池变化',
        key: 'batteryType',
        dataIndex: 'batteryType',
        render: t => t === 0 ? "无 -> 有" : t === 1 ? "有 -> 无" : t === 2 ? "有" : t === 3 ? "无" : "---",
    },
    {
        title: '行程开关变化',
        key: 'switchType',
        dataIndex: 'switchType',
        render: t => t === 0 ? "无 -> 有" : t === 1 ? "有 -> 无" : t === 2 ? "有" : t === 3 ? "无" : "---",
    },
    {
        title: '电池通讯变化',
        key: 'connectType',
        dataIndex: 'connectType',
        render: t => t === 0 ? "无 -> 有" : t === 1 ? "有 -> 无" : t === 2 ? "有" : t === 3 ? "无" : "---",
    },
    // {
    //     title: '操作',
    //     key: 'opt',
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
        this.queryApi = 'unitWarehouseSingular/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/unitWarehouseSingular/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, unitWarehouseSingular: { list, pagination }, notShow = [], loading, ...props } = this.props;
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
                    rowKey="index"
                />
            </div>
        );
    }
}

export default IndexTable;

