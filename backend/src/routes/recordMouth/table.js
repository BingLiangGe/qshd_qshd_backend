/**
 * Created by C:\Users\admin on 2018/12/26.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/recordMouth';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { tableScrollWidth } from "@/configs/config"

export const columnsQuery = [
    {
        title: '所属商',
        dataIndex: 'affiliatedEnterprises',
        key: 'affiliatedEnterprises',
        render: t => t || '---'
    },
    {
        title: '车辆总数',
        dataIndex: 'totalVehicle',
        key: 'totalVehicle',
        render: t => t || '---',
    },
    {
        title: '使用车辆数',
        dataIndex: 'totalUsage',
        key: 'totalUsage',
        render: t => t || '---',
    },
    {
        title: '返点车辆数',
        dataIndex: 'returnTotalVehicle',
        key: 'returnTotalVehicle',
        render: t => t || '---',
    },
    {
        title: '确认状态',
        dataIndex: 'status',
        render: v => v === 1 ? '确认中' : (v === 3 || v === 0) ? '已确认' : '---',
        key: 'status',
    },
    {
        title: '操作',
        key: 'opt',
    }
];
export const columnsDetail = [
    {
        title: '用户ID',
        dataIndex: 'userId',
        key: 'userId',
        render: t => t || '---'
    },
    {
        title: '车架号',
        dataIndex: 'frameNumber',
        key: 'frameNumber',
        render: t => t || '---'
    },
    {
        title: '车牌号',
        dataIndex: 'licensePlateNumber',
        key: 'licensePlateNumber',
        render: t => t || '---',
    },
    {
        title: '用户昵称',
        dataIndex: 'userName',
        key: 'userName',
        render: t => t || '---',
    },
    {
        title: '电话号码',
        dataIndex: 'mobile',
        key: 'mobile',
        render: t => t || '---',
    },
    {
        title: '是否返点',
        dataIndex: 'pointStatus',
        render: v => v === 0 ? '未缴费' : v === 1 ? '已缴费未确定' : v === 2 ? '已缴费已确定' : v === 3 ? '已返点' : '---',
        key: 'pointStatus',
    },
];

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context);
        const { status } = this.props
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
        };
        this.queryApi = status ? 'recordMouth/detail' : 'recordMouth/query';
        this.columns = status ? columnsDetail : (columnsQuery).map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={{ pathname: `/recordList/${record.month}/${record.affiliatedEnterprises}`, query: { enterpriseId: record.enterpriseId } }}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, recordMouth: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

