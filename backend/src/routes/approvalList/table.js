/**
 * Created by C:\Users\admin on 2019/04/17.
 */

import React, { Component } from 'react';
import { Table, Popconfirm, message } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/approvalList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import { updateBase } from './updateBase';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '优惠券ID',
        key: 'couponId',
        dataIndex: 'couponId',
        render: t => t || "---"
    },
    {
        title: '优惠券名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '券种类',
        key: 'type',
        dataIndex: 'type',
        render: t => t === 0 ? "返点优惠券" : t === 1 ? "天数卷" : t === 2 ? "满减券" : "---"
    },
    {
        title: '面额',
        key: 'denomination',
        dataIndex: 'denomination',
        render: t => t || "---"
    },
    {
        title: '折算单价',
        key: 'unitPrice',
        dataIndex: 'unitPrice',
        render: t => t || "---"
    },
    {
        title: '活动时间',
        key: 'grantStartTime',
        dataIndex: 'grantStartTime',
        render: (t, record) => (record.grantStartTime || "---") + " - " + (record.grantEndTime || "---")
    },
    {
        title: '活动天数',
        key: 'activityDays',
        dataIndex: 'activityDays',
        render: t => t || "---"
    },
    {
        title: '发放数量',
        key: 'grantNumber',
        dataIndex: 'grantNumber',
        render: t => t || "---"
    },
    {
        title: '总成本',
        key: 'totalCost',
        dataIndex: 'totalCost',
        render: t => t || "---"
    },
    {
        title: '状态',//0, 进行中/正常 1, 待审核 2, 已结束 3, 已拒绝 4,待发布 5，已下架
        key: 'status',
        dataIndex: 'status',
        render: t => t === 0 ? "进行中" : t === 1 ? "待审核" : t === 2 ? "已结束" : t === 3 ? "已拒绝" : t === 4 ? "待发布" : t === 5 ? "已下架" : "---"
    },
    {
        title: '操作',
        key: 'opt',
    }
];

@updateBase
@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
            textAreaValue: "",
            approvalVisible: false,
        };
        this.queryApi = 'approvalList/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
        this.approvalCancel = this.approvalCancel.bind(this)
        this.update = this.update.bind(this)
        this.renderModal = this.renderModal.bind(this)
        this.textAreaChange = this.textAreaChange.bind(this)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            {
                record.status === 1 ?
                    <Pc url={api.update}>
                        <PopconfirmCustom
                            title="确定要同意?"
                            onPopOk={() => this.update(record.couponId, 1)}
                        >
                            <a>同意</a>
                        </PopconfirmCustom>
                    </Pc>
                    : null
            }
            {
                record.status === 1 ?
                    <Pc url={api.update}>
                        <a style={{ margin: "0 10px" }} onClick={() => this.setState({ approvalVisible: record.couponId })}>拒绝</a>
                    </Pc>
                    : null
            }
            <Pc url={api.detail}>
                <Link to={`/approvalList/${record.couponId}`}>查看</Link>
            </Pc>

        </div>
    )


    render() {
        const { select, selectedRowKeys, approvalList: { list, pagination }, notShow = [], loading, ...props } = this.props;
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
                {this.renderModal()}
            </div>
        );
    }
}

export default IndexTable;

