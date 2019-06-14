/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React, { Component } from 'react';
import { Table } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/earlyWarningRecord';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment'

export const columns = [
    {
        title: '预警名称',
        width: '10%',
        key: 'warningName',
        dataIndex: 'warningName',
        render: t => t !== null ? t : "---"
    },
    {
        title: '参数',
        key: 'parameter',
        dataIndex: 'parameter',
        render: t => t === "check_error_CELL_TEMP" ? "电池温度" : t === "check_error_CELL_VOLTAGE_DIFF" ? "压差" : "---"
    },
    {
        title: '预警设备',
        key: 'sn',
        dataIndex: 'sn',
        render: t => t !== null ? t : "---"
    },
    {
        title: '上报数据',
        key: 'reportNumber',
        dataIndex: 'reportNumber',
        sorter: true,
        render: t => t !== null ? t : "---"
    },
    {
        title: '预警值',
        key: 'warningNumber',
        dataIndex: 'warningNumber',
        render: t => t !== null ? t : "---"
    },
    {
        title: '级别',
        key: 'level',
        dataIndex: 'level',
        render: t => t === 1 ? "常规" : t === 2 ? "低风险" : t === 3 ? "高风险" : t === 4 ? "事故" : "---",
    },
    {
        title: '城市',
        key: 'city',
        dataIndex: 'city',
        render: t => t !== null ? t : "---"
    },
    {
        title: '位置信息',
        key: 'address',
        width: '10%',
        dataIndex: 'address',
        render: (t, r) => t !== null ?
            t + (r.cabinetName ? r.cabinetName + " - " + (r.cabinetIdx ? r.cabinetIdx + "号仓" : " 无") : "")
            : "---"
    },
    {
        title: '处理人',
        key: 'informUser',
        dataIndex: 'informUser',
        render: (t, r) => t !== null && r.cabinetResponsible !== null ? t + ", " + r.cabinetResponsible : t !== null ? t : "---"
    },
    {
        title: '第二处理人联系方式',
        key: 'informUserMobile',
        dataIndex: 'informUserMobile',
        render: t => t || "---"
    },
    {
        title: '设备负责人',
        key: 'cabinetResponsible',
        dataIndex: 'cabinetResponsible',
        render: t => t || "---"
    },
    {
        title: '设备负责人联系方式',
        key: 'cabinetResponsibleMobile',
        dataIndex: 'cabinetResponsibleMobile',
        render: t => t || "---"
    },
    {
        title: '提醒方式',
        width: '100px',
        key: 'msgResult',
        dataIndex: 'msgResult',
        render: t => t || "---"
    },
    {
        title: '预警状态',
        key: 'msgStatus',
        dataIndex: 'msgStatus',
        render: t => (
            <div>
                {
                    t === 0 ? <div style={{ color: "#F00" }}>未处理</div> :
                        t === 1 ? <div style={{ color: "#333" }}>处理中</div> :
                            t === 2 ? <div style={{ color: "#090" }}>已处理</div> :
                                "---"
                }
            </div>
        )
    },
    {
        title: '预警时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t !== null ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---",
    },
    // {
    //     title: '接受时间',
    //     key: 'confirmCtime',
    //     dataIndex: 'confirmCtime',
    //     render: t => t !== null ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---",
    // },
    // {
    //     title: '处理时长',
    //     key: 'msgDuration',
    //     dataIndex: 'msgDuration',
    //     render: (t, record) => t !== null ? t + "小时" : "---",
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
        this.queryApi = 'earlyWarningRecord/query';
        let newColumns = []
        columns.forEach(item => {
            if (item.dataIndex !== "cabinetResponsible" && item.dataIndex !== "cabinetResponsibleMobile" && item.dataIndex !== "informUserMobile") {
                newColumns.push(item)
            }
        })
        this.columns = newColumns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <a onClick={() => this.props.toggleModal(record)}>详情</a>
        </div>
    )

    fieldQuery = (val) => {
        console.log(val)
        if (!val || !val.field || !val.order) return
        const { queryChange } = this.props
        if (val)
            queryChange({
                orderByField: val.field,
                isAsc: val.order === "descend" ? 0 : 1,
                random: Math.random(),
            })
    }

    render() {
        const { select, selectedRowKeys, earlyWarningRecord: { list, pagination }, notShow = [], loading, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;
        console.log(this.state.defaultQuery);
        return (
            <div>
                <Table
                    dataSource={list}
                    columns={this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))}
                    onChange={(pagination, filters, sorter) => { this.fieldQuery(sorter) }}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    // rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        );
    }
}

export default IndexTable;

