/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/batteryLose';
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
        title: '订单号',
        dataIndex: 'orderNo',
        key: 'orderNo',
        render: t => t || "---",
    },
    {
        title: '电池条码',
        dataIndex: 'sno',
        key: 'sno',
        render: t => t || "---",
    },
    {
        title: '用户ID',
        dataIndex: 'userId',
        key: 'userId',
        render: t => t || "---",
    },
    {
        title: '用户昵称',
        dataIndex: 'userName',
        key: 'userName',
        render: t => t || "---",
    },
    {
        title: '操作时间',
        dataIndex: 'ctime',
        key: 'ctime',
        render: t => t || "---",
    },
    {
        title: '扣除个人押金',
        dataIndex: 'depositOrderNos',
        key: 'depositOrderNos',
        render: (t, r) => t !== null ? r.money : "0",
    },
    {
        title: '扣除个人月租',
        dataIndex: 'fee',
        key: 'fee',
        render: t => t !== null ? t : "0",
    },
    {
        title: '扣除企业月租',
        dataIndex: 'companyFee',
        key: 'companyFee',
        render: t => t !== null ? t : "0",
    },
    {
        title: '扣除企业保证金',
        dataIndex: 'depositComapanyOrderNos',
        key: 'depositComapanyOrderNos',
        render: (t, r) => t !== null ? r.money : "0",
    },
    // {
    //     title: '可补偿天数明细',
    //     dataIndex: 'remainderDayInfo',
    //     key: 'remainderDayInfo',
    //     render: t => {
    //         const newT = JSON.parse(t)
    //         let str = []
    //         Object.keys(newT).forEach((item, index) => {
    //             str.push(<div>{`${item}: ${newT[item]}`}</div>)
    //         })
    //         return <div style={{ textAlign: "left" }}>{str}</div>
    //     }
    // },
    {
        title: '恢复审批状态',
        dataIndex: 'auditStatus',
        key: 'auditStatus',
        render: t => t === 1 ? "待审核" : t === 2 ? "审核通过" : t === 3 ? "审核不通过" : t === 4 ? "已退款" : "---"
    },
    {
        title: '操作',
        key: 'opt',
    }
];

@tableDecorator
@onSetItemDecorator
class DeviceTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
        };
        this.queryApi = 'batteryLose/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            {/* <Link to={`/batteryList/${record.sno}`}>详情</Link> */}
            <a onClick={() => this.props.toggleDetailModal(record)}>详情</a>
        </div>
    )

    render() {
        const { select, selectedRowKeys, batteryLose: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            type: "radio",
            onChange: this.onChange,
            selectedRowKeys,
            getCheckboxProps: record => ({
                //禁止掉的就是Disabled User这一项，也就是不能点
                disabled: record.auditStatus === 1 || record.auditStatus === 2,
            }),
        } : null;
        const showColumns = columns.map(c => c.key === 'opt' ? { ...c, render: (text, record) => this.renderOpt(text, record) } : c);
        const newColumns = this.getColumns(showColumns.filter(c => !notShow.includes(c.key)))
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
DeviceTable.propTypes = {

};

export default DeviceTable;

