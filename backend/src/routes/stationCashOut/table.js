/**
 * Created by C:\Users\admin on 2019/06/10.
 */

import React, { Component } from 'react';
import { Table, Modal, message } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/stationCashOut';
import Pc from "../../components/permissionControl";
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';

export const columns = [
    {
        title: '姓名',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---",
    },
    {
        title: '开户行',
        key: 'openingBank',
        dataIndex: 'openingBank',
        render: t => t || "---",
    },
    {
        title: '银行卡号',
        key: 'bankCardNumber',
        dataIndex: 'bankCardNumber',
        render: t => t || "---",
    },
    {
        title: '提现金额',
        key: 'preTaxMoney',
        dataIndex: 'preTaxMoney',
        render: t => t || "---",
    },
    {
        title: '税后金额',
        key: 'afterTaxMoney',
        dataIndex: 'afterTaxMoney',
        render: t => t || "---",
    },
    {
        title: '申请时间',
        key: 'applyTime',
        dataIndex: 'applyTime',
        render: t => t || "---",
    },
    {
        title: '处理时间',
        key: 'operationTime',
        dataIndex: 'operationTime',
        render: t => t || "---",
    },
    {
        title: '状态',
        key: 'status',
        dataIndex: 'status',
        render: t => t === 1 ? "待处理" : t === 2 ? "已处理" : "---",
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
        this.queryApi = 'stationCashOut/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    showConfirm = (id) => {
        const { dispatch, queryChange, loading } = this.props
        const apiName = "stationCashOut/operate"
        const loadingFlag = loading.effects[apiName]
        Modal.confirm({
            title: '你确定要该站长提现处理完成了吗?',
            confirmLoading: loadingFlag,
            // content: 'When clicked the OK button, this dialog will be closed after 1 second',
            onOk() {
                new Promise((resolve, reject) => {
                    dispatch({
                        type: apiName,
                        payload: id,
                        resolve,
                    })
                }).then(res => {
                    if (res) {
                        message.success("提现操作成功")
                        queryChange({ random: Math.random() })
                    } else {
                        message.error("提现操作失败")
                    }

                })
            },
            onCancel() { },
        });
    }

    renderOpt = (text, record) => (
        <div>
            {
                record.status === 1 ?
                    <Pc url={api.operate}>
                        <a onClick={() => this.showConfirm(record.id)}>提现处理</a>
                    </Pc>
                    : "---"
            }
        </div>
    )

    render() {
        const { select, selectedRowKeys, stationCashOut: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

