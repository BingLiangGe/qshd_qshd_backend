/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react';
import { Table, Popconfirm } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/batteryStation';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from "moment";
import PermissionControl from '../../components/permissionControl';
import { tableScrollWidth } from "@/configs/config"


const columns = [
    {
        title: '升级时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '升级版本号',
        key: 'version',
        dataIndex: 'version',
        render: t => t || "---"
    },
    {
        title: '修改描述',
        key: 'content',
        // sorter: true,
        dataIndex: 'content',
        render: t => t || "---"
    },
    // {
    //     title: '操作',
    //     key: 'opt',
    // }
];

@tableDecorator
@onSetItemDecorator
class RulesTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
        };
        this.queryApi = 'batteryStation/historyUpgradeLogsList';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            详情
        </div>
    )

    fieldQuery = (val) => {
        if (!val || !val.field || !val.order) return
        const { queryChange } = this.props
        if (val)
            queryChange({
                orderByF: val.field === "intervalLengthStr" ? "interval_length" : val.field,
                isAsc: val.order === "descend" ? 0 : 1,
                random: Math.random(),
            })
    }

    render() {
        const { select, selectedRowKeys, batteryStation: { historyUpgradeLogsList, paginationHistoryUpgradeLogsList }, notShow = [], loading, ...props } = this.props;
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
                    dataSource={historyUpgradeLogsList}
                    columns={newColumns}
                    onChange={(pagination, filters, sorter) => { this.fieldQuery(sorter) }}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: paginationHistoryUpgradeLogsList.total,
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

export default RulesTable;

