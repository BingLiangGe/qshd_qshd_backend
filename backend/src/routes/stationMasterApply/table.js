/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react';
import { Table, Popconfirm, message } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/stationMasterApply';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import ViewImages from '../../components/ViewImages';
import Pc from "../../components/permissionControl";
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '站长姓名',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---",
    },
    {
        title: '身份证号码',
        key: 'cardNo',
        dataIndex: 'cardNo',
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
        title: '申请时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---",
    },
    {
        title: '照片',
        key: 'avatar',
        dataIndex: 'avatar',
    },
    {
        title: '状态',
        key: 'status',
        dataIndex: 'status',
        render: t => t || "---"// t === 0 ? "待审核" : t === 1 ? "已通过" : t === 2 ? "已拒绝" : "---",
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
        this.queryApi = 'stationMasterApply/query';
        this.columns = columns.map(c =>
            c.key === 'opt' ? { ...c, render: this.renderOpt } :
                c.key === 'avatar' ? { ...c, render: this.renderAvatar } :
                    c
        );
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    confirmApproval = (mobile, status) => {
        const { dispatch, query } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "stationMasterApply/approval",
                payload: {
                    mobile,
                    status,
                },
                resolve
            })
        }).then(res => {
            if (res) {
                message.success("操作成功")
            } else {
                message.error("操作失败")
            }
            query({ random: Math.random() })
        }).catch(err => {
            console.log(err);
        })
    }

    renderOpt = (text, record) => (
        record.status === "待审核" ?
            <div>
                <span style={{ marginRight: "10px" }}>
                    <Pc url={api.approval}>
                        <Popconfirm
                            title="你确定要同意该站长申请?"
                            onConfirm={() => this.confirmApproval(record.mobile, 1)}
                            okText="通过"
                            cancelText="取消"
                        >
                            <a>通过</a>
                        </Popconfirm>
                    </Pc>
                </span>
                <Pc url={api.approval}>
                    <Popconfirm
                        title="你确定要拒绝该站长申请?"
                        onConfirm={() => this.confirmApproval(record.mobile, 2)}
                        okText="拒绝"
                        cancelText="取消"
                    >
                        <a>拒绝</a>
                    </Popconfirm>
                </Pc>
            </div>
            : "---"
    )

    renderAvatar = (text, record) => <ViewImages btnName="查看" imgMsg={text} btnTitle="查看照片" />

    render() {
        const { select, selectedRowKeys, stationMasterApply: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

