/**
 * Created by C:\Users\admin on 2019/02/13.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/monthlyCardRefundRecord';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '月卡单号',
        key: 'orderNo',
        dataIndex: 'orderNo',
        render: text => text || "---",
    },
    {
        title: '购买日期',
        key: 'payTime',
        dataIndex: 'payTime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
    },
    {
        title: '使用日期',
        key: 'activeTime',
        dataIndex: 'activeTime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
    },
    {
        title: '退款日期',
        key: 'refundTime',
        dataIndex: 'refundTime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
    },
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: text => text || "---",
    },
    {
        title: '所属地区',
        key: 'city',
        dataIndex: 'city',
        render: text => text || "---",
    },
    {
        title: '实付金额',
        key: 'fee',
        dataIndex: 'fee',
        render: text => text || "---",
    },
    {
        title: '优惠金额',
        key: 'couponPrice',
        dataIndex: 'couponPrice',
        render: text => text || "---",
    },
    {
        title: '原价',
        key: 'originalPrice',
        dataIndex: 'originalPrice',
        render: text => text || "---",
    },
    {
        title: '退款金额',
        key: 'refundFee',
        dataIndex: 'refundFee',
        render: text => text || "---",
    },
    {
        title: '剩余天数',
        key: 'remainderDay',
        dataIndex: 'remainderDay',
        render: text => text || "---",
    },
    {
        title: '结果',
        key: 'resultCode',
        dataIndex: 'resultCode',
        render: text => text === 7 ? "已退款" : text === 8 ? "退款失败" : "---",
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
        this.queryApi = 'monthlyCardRefundRecord/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/monthlyCardRefundRecord/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, monthlyCardRefundRecord: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

