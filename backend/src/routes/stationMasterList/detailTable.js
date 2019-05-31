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
import ViewImages from '../../components/ViewImages';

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
        this.columns = columns.map(c =>
            c.key === 'opt' ? { ...c, render: this.renderOpt } :
                c.key === 'avatar' ? { ...c, render: this.renderAvatar } :
                    c
        );
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/stationMasterList/${record.sno}`}>详情</Link>
        </div>
    )

    renderAvatar = (text, record) => <ViewImages btnName="查看" imgMsg={text} btnTitle="查看照片" />

    render() {
        const { select, selectedRowKeysDetail, stationMasterList: { detail, paginationDetail }, notShow = [], queryData, loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys: selectedRowKeysDetail
        } : null;
        if (queryData.type === 4) {
            this.columns = [...columns, ...invalidItme]
        }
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
                    rowKey="id"
                />
            </div>
        );
    }
}

export default IndexTable;

