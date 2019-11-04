/**
 * Created by C:\Users\admin on 2019/11/04.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/doubleElevenPayRecordList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    // {
    // 	title: 'name',
    // 	key: 'name',
    // 	dataIndex: 'name',
    // 	render: (text, record) => {}
    // },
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
        this.queryApi = 'doubleElevenPayRecordList/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/doubleElevenPayRecordList/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, doubleElevenPayRecordList: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

