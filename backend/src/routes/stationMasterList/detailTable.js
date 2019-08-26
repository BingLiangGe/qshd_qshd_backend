/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/stationMasterList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t || "---",
    },
    {
        title: '用户昵称',
        key: 'nickname',
        dataIndex: 'nickname',
        render: t => t || "---",
    },
    {
        title: '手机号码',
        key: 'mobile',
        dataIndex: 'mobile',
        render: t => t || "---",
    },
    {
        title: '邀请时间',
        key: 'invitationTime',
        dataIndex: 'invitationTime',
        render: t => t || "---",
    },
    {
        title: '缴费时间',
        key: 'payTime',
        dataIndex: 'payTime',
        render: t => t || "---",
    },
];

const invalidItme = [
    {
        title: '失效时间',
        key: 'invalidTime',
        dataIndex: 'invalidTime',
        render: t => t || "---",
    },
    {
        title: '失效原因',
        key: 'invalidReason',
        dataIndex: 'invalidReason',
    },
]

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
        };
        this.queryApi = 'stationMasterList/detail';
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    render() {
        const { select, selectedRowKeysDetail, stationMasterList: { detail, paginationDetail }, notShow = [], queryData, loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys: selectedRowKeysDetail
        } : null;
        if (queryData.type === 4) {
            this.columns = [...columns, ...invalidItme]
        } else {
            this.columns = columns
        }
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

