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
        title: '扣除押金',
        dataIndex: 'money',
        key: 'money',
        render: t => t !== null ? t : "---",
    },
    {
        title: '扣除个人月租',
        dataIndex: 'fee',
        key: 'fee',
        render: t => t !== null ? t : "---",
    },
    {
        title: '扣除企业月租',
        dataIndex: 'companyFee',
        key: 'companyFee',
        render: t => t !== null ? t : "---",
    },
    {
        title: '用户类型',
        dataIndex: 'isCompany',
        render: (t, r) => t ? `企业( ${r.companyName} )` : '个人',
        key: 'isCompany',
    },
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
            <Link to={`/batteryList/${record.sno}`}>详情</Link>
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
        return (
            <div>
                <Table
                    dataSource={list}
                    columns={this.getColumns(showColumns.filter(c => !notShow.includes(c.key)))}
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

