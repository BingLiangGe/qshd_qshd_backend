/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/monthlyAccount';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import ViewImages from '../../components/ViewImages';
import moment from "moment"
import { typeOptions } from "./detailFilter"

export const columns = [
    {
        title: '时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: 'ID',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t || "---"
    },
    {
        title: '用户名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '操作类型',
        key: 'type',
        dataIndex: 'type',
        render: t => {
            if (typeOptions && t !== null) {
                const type = typeOptions.filter(_ => _.value === t)
                if (type && type[0] && type[0].name) {
                    return type[0].name
                }
            }
            return "---"
        }
    },
    {
        title: '现金金额(元)',
        key: 'currentAmount',
        dataIndex: 'currentAmount',
        render: t => t || "---"
    },
    {
        title: '优惠券金额(元)',
        key: 'mobilePeferences',
        dataIndex: 'mobilePeferences',
        render: t => t || "---"
    },
    {
        title: '现金余额(元)',
        key: 'accountBalance',
        dataIndex: 'accountBalance',
        render: t => t || "---"
    },
    {
        title: '优惠券余额(元)',
        key: 'preferentialBalance',
        dataIndex: 'preferentialBalance',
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
        this.queryApi = 'monthlyAccount/detail';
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
            <Link to={`/monthlyAccount/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeysDetail, monthlyAccount: { detail, paginationDetail }, notShow = [], loading, ...props } = this.props;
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

