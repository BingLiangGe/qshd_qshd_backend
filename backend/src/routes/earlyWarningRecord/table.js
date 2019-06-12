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
        key: 'name',
        dataIndex: 'name',
        render: t => t !== null ? t : "---"
    },
    {
        title: '上报数据',
        key: 'name',
        dataIndex: 'name',
        render: t => t !== null ? t : "---"
    },
    {
        title: '预警值',
        key: 'number',
        dataIndex: 'number',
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
        key: 'name',
        dataIndex: 'name',
        render: t => t !== null ? t : "---"
    },
    {
        title: '处理人',
        key: 'cabinetResponsible',
        dataIndex: 'cabinetResponsible',
        render: (t, r) => t !== null && r.informUser !== null ? t + ", " + r.informUser : t !== null ? t : "---"
    },
    {
        title: '提醒方式',
        key: 'msgForm',
        dataIndex: 'msgForm',
        render: t => {
            let str = "---"
            if (typeof t === "string") {
                if (t.indexOf(1) !== -1 && t.indexOf(2) !== -1) {
                    str = "短信, 钉钉群"
                }
                else if (t.indexOf(1) !== -1) {
                    str = "短信"
                }
                else if (t.indexOf(2) !== -1) {
                    str = "钉钉群"
                }
            }
            return str
        }
    },
    {
        title: '预警状态',
        key: 'warningType',
        dataIndex: 'warningType',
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
        key: 'begin',
        dataIndex: 'begin',
        render: t => t !== null ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---",
    },
    {
        title: '接受时间',
        key: 'end',
        dataIndex: 'end',
        render: t => t !== null ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---",
    },
    {
        title: '处理时长',
        key: 'name',
        dataIndex: 'name',
        render: (t, record) => t !== null ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---",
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
        this.queryApi = 'earlyWarningRecord/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        <div>
            <Link to={`/earlyWarningRecord/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, earlyWarningRecord: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

