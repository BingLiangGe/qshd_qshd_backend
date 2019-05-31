/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React, { Component } from 'react';
import { Table, Popconfirm } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/earlyWarningSetUp';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import Pc from "../../components/permissionControl";

export const columns = [
    {
        title: '预警标题',
        key: 'warningName',
        dataIndex: 'warningName',
        render: t => t || "---",
    },
    {
        title: '类型',
        key: 'type',
        dataIndex: 'type',
        render: t => t === 1 ? "硬件故障" : t === 2 ? "软件故障" : "---",
    },
    {
        title: '级别',
        key: 'level',
        dataIndex: 'level',
        render: t => t === 1 ? "紧急" : t === 2 ? "常规" : "---",
    },
    // {
    // 	title: '参数条件',
    // 	key: 'warningName',
    // 	dataIndex: 'warningName',
    // 	render: t => t || "---",
    // },
    {
        title: '提醒方式',
        key: 'msgForm',
        dataIndex: 'msgForm',
        render: t => t === 0 ? "全部" : t === 1 ? "短信" : t === 2 ? "钉钉" : "---",
    },
    // {
    //     title: '频次',
    //     key: 'warningName',
    //     dataIndex: 'warningName',
    //     render: t => t || "---",
    // },
    {
        title: '处理人',
        key: 'informUser',
        dataIndex: 'informUser',
        render: t => t || "---",
    },
    {
        title: '电话',
        key: 'informUserMobile',
        dataIndex: 'informUserMobile',
        render: t => t || "---",
    },
    {
        title: '预警次数',
        key: 'msgCount',
        dataIndex: 'msgCount',
        render: t => t !== null ? t : "---",
    },
    {
        title: '已处理',
        key: 'msgIsComplet',
        dataIndex: 'msgIsComplet',
        render: t => t !== null ? t : "---",
    },
    {
        title: '未处理',
        key: 'msgUntreated',
        dataIndex: 'msgUntreated',
        render: t => t !== null ? t : "---",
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
        this.queryApi = 'earlyWarningSetUp/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <span style={{ marginRight: "10px" }}>
                <Pc url={api.modify}>
                    <Popconfirm
                        title="你确定要同意该活动?"
                        onConfirm={() => this.removeWarning(record.id, 1)}
                        okText="通过"
                        cancelText="取消"
                    >
                        <a>编辑</a>
                    </Popconfirm>
                </Pc>
            </span>
            <Pc url={api.remove}>
                <Popconfirm
                    title="你确定要删除该预警?"
                    onConfirm={() => this.removeWarning(record.id)}
                    okText="确定"
                    cancelText="取消"
                >
                    <a>删除</a>
                </Popconfirm>
            </Pc>
        </div>
    )

    removeWarning = (id) => {
        const { dispatch } = this.props
        dispatch({
            type: "earlyWarningSetUp/remove",
            payload: {
                id
            }
        })
    }

    render() {
        const { select, selectedRowKeys, earlyWarningSetUp: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

