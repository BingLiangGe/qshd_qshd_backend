/**
 * Created by C:\Users\Peng on 2020/02/07.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/stationAmountDetails';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '骑手ID',
        key: 'inviteeId',
        dataIndex: 'inviteeId',
        render: t => t || "---"
    },
    {
        title: '手机号',
        key: 'mobile',
        dataIndex: 'mobile',
        render: t => t || "---"
    },
    {
        title: '姓名',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '注册日期',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '缴费日期',
        key: 'payTime',
        dataIndex: 'payTime',
        render: t => t || "---"
    },
    {
        title: '返利日期',
        key: 'utime',
        dataIndex: 'utime',
        render: t => t || "---"
    },
    {
        title: '返利金额',
        key: 'returnAmount',
        dataIndex: 'returnAmount',
        render: t => t || "---"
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
        this.queryApi = 'stationAmountDetails/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={ `/stationAmountDetails/${ record.sno }` }>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, stationAmountDetails: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={ tableScrollWidth(newColumns.length) }
                    dataSource={ list }
                    columns={ newColumns }
                    pagination={ getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    }) }
                    rowSelection={ rowSelection }
                    loading={ loading.effects[this.queryApi] }
                    { ...props }
                    rowKey="id"
                />
            </div>
        );
    }
}

export default IndexTable;

