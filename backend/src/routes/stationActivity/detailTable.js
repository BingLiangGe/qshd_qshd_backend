/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/stationActivity';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import ViewImages from '../../components/ViewImages';

export const columns = [
    {
        title: '用户名称',
        key: 'nickname',
        dataIndex: 'nickname',
        render: t => t || "---",
    },
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t || "---",
    },
    {
        title: '站长名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---",
    },
    {
        title: '站长ID',
        key: 'id',
        dataIndex: 'id',
        render: t => t || "---",
    },
    {
        title: '返利时间',
        key: 'rebateTime',
        dataIndex: 'rebateTime',
        render: t => t || "---",
    },
    {
        title: '返利金额',
        key: 'rebateMoney',
        dataIndex: 'rebateMoney',
        render: t => t || "---",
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
        this.queryApi = 'stationActivity/detail';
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
            <Link to={`/stationActivity/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeysDetail, stationActivity: { detail, paginationDetail }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys: selectedRowKeysDetail
        } : null;
        return (
            <div>
                <Table
                    dataSource={detail}
                    columns={this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: paginationDetail.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="index"
                />
            </div>
        );
    }
}

export default IndexTable;

