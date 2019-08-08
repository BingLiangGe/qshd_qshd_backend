/**
 * Created by C:\Users\admin on 2019/08/02.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/unitCabinOrderLog';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';

export const columns = [
    {
        title: '创建日期',
        key: 'ctime',
        dataIndex: 'ctime',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '订单编号',
        key: 'orderNo',
        dataIndex: 'orderNo',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '用户昵称',
        key: 'nickname',
        dataIndex: 'nickname',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '订单类型',
        key: 'orderType',
        dataIndex: 'orderType',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '电池条码',
        key: 'barSn',
        dataIndex: 'barSn',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '订单状态',
        key: 'orderStatus',
        dataIndex: 'orderStatus',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '对象',
        key: 'cabinetAndDoor',
        dataIndex: 'cabinetAndDoor',
        width: "25%",
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '操作/异常',
        key: 'operationOrUnusual',
        dataIndex: 'operationOrUnusual',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: '结果',
        key: 'result',
        dataIndex: 'result',
        render: (t, r) => t !== null ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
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
        this.queryApi = 'unitCabinOrderLog/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <a onClick={() => this.props.detailToggle(record.orderNo)}>详情</a>
        </div>
    )

    render() {
        const { select, selectedRowKeys, unitCabinOrderLog: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
        return (
            <div>
                <Table
                    dataSource={list}
                    columns={this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))}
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

