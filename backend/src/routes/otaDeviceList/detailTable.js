/**
 * Created by C:\Users\admin on 2019/04/03.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/otaDeviceList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '日志id',
        key: 'id',
        dataIndex: 'id',
        render: t => t || "---"
    },
    {
        title: '设备MAC',
        key: 'cabinetMac',
        dataIndex: 'cabinetMac',
        render: t => t || "---"
    },
    {
        title: '日志内容',
        key: 'ctx',
        width: "40%",
        dataIndex: 'ctx',
        render: t => t || "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '类型',
        key: 'type',
        dataIndex: 'type',
        render: t => t === 0 ? "心跳" : t === 1 ? "订单" : t === 2 ? "离线" : t === 3 ? "在线" : t === 4 ? "其它" : t === 5 ? "异常" : "---"//0心跳1订单2离线3在线4其它
    },
    {
        title: "来自哪里",
        key: 'fromType',
        dataIndex: 'fromType',
        render: t => t === 0 ? "柜子" : t === 1 ? "服务器" : "---"
    },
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
        this.queryApi = 'otaDeviceList/detail';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeysDetail => {
        this.props.select(selectedRowKeysDetail);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/otaDeviceList/${record.mac}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeysDetail, otaDeviceList: { detail, paginationDetail }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeysDetail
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

