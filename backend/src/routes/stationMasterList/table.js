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
import moment from "moment"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '站长ID',
        key: 'id',
        dataIndex: 'id',
        render: t => t || "---",
    },
    {
        title: '站长姓名',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---",
    },
    {
        title: '手机号码',
        key: 'mobile',
        dataIndex: 'mobile',
        render: t => t || "---",
    },
    {
        title: '站点ID',
        key: 'stationId',
        dataIndex: 'stationId',
        render: t => t || "---",
    },
    {
        title: '站点名称',
        key: 'stationName',
        dataIndex: 'stationName',
        render: t => t || "---",
    },
    {
        title: '审核时间',
        key: 'auditTime',
        dataIndex: 'auditTime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---",
    },
    {
        title: '返利金额',
        key: 'rebate',
        dataIndex: 'rebate',
    },
    {
        title: '照片',
        key: 'avatar',
        dataIndex: 'avatar',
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
        this.queryApi = 'stationMasterList/query';
        this.columns = columns.map(c =>
            c.key === 'opt' ? { ...c, render: this.renderOpt } :
                c.key === 'avatar' ? { ...c, render: this.renderAvatar } :
                    c.key === 'rebate' ? { ...c, render: this.renderRebate } :
                        c
        );
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderRebate = (text, record) => (
        <div>
            {
                text !== null ?
                    <Link
                        to={ {
                            pathname: `/stationAmountDetails`, query: {
                                id: record.id,
                                pathname: this.props.location.pathname,
                                title: "站长列表"
                            }
                        } }
                        title="查看明细"
                    >
                        { text }元
                    </Link>
                    : "---"
            }
        </div>
    )

    renderOpt = (text, record) => (
        <div>
            <Link to={ `/stationMasterList/${ record.id }` }>详情</Link>
        </div>
    )

    renderAvatar = (text, record) => <ViewImages btnName="查看" imgMsg={ text } btnTitle="查看照片"/>

    render() {
        const { select, selectedRowKeys, stationMasterList: { list, pagination }, notShow = [], loading, ...props } = this.props;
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
                    rowKey="index"
                />
            </div>
        );
    }
}

export default IndexTable;

