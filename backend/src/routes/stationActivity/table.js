/**
 * Created by C:\Users\admin on 2019/05/27.
 */

import React, { Component } from 'react';
import { Table, Popconfirm, message } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/stationActivity';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import Pc from "../../components/permissionControl";
import { tableScrollWidth } from "@/configs/config"
import { rebateNumberMsg } from "./modal"

function randomRgbaColor(min, max) {
    var r = Math.floor(Math.random() * (max - min) + min);
    var g = Math.floor(Math.random() * (max - min) + min);
    var b = Math.floor(Math.random() * (max - min) + min);
    var alpha = Math.random() * (0.7 - 0.3) + 0.3;
    return `rgb(${r},${g},${b},${alpha})`;
}

export const columns = [
    {
        title: '活动名称',
        key: 'name',
        dataIndex: 'name',
        render: t => t || "---"
    },
    {
        title: '活动地区',
        key: 'city',
        dataIndex: 'city',
        render: t => t || "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t || "---"
    },
    {
        title: '返利满返',
        key: 'fullNumber',
        dataIndex: 'fullNumber',
        render: (t, r) => t !== null && r.fullPersonRebate !== null ? "满 " + t + " 人返 " + r.fullPersonRebate + " 元" : "---"
    },
    {
        title: '单人返利',
        key: 'singlePersonRebate',
        dataIndex: 'singlePersonRebate',
        render: t => t || "---"
    },
    {
        title: '返利方式',
        key: 'rebateMoney',
        dataIndex: 'rebateMoney',
        render: t => {
            if (t) {
                const arr = t.split(",")
                let str = []
                for (let i = 0; i < arr.length; i++) {
                    str.push(<div style={{ backgroundColor: randomRgbaColor(170, 210) }}>{`${rebateNumberMsg[i].name}: `}&yen;<b style={{fontSize: "1.1em"}}>{arr[i]}</b></div>)
                }
                return str
            } else {
                return "---"
            }
        }
    },
    {
        title: '活动时间',
        key: 'startTime',
        dataIndex: 'startTime',
        render: (t, r) => (t || "---") + " - " + (r.endTime || "---")
    },
    {
        title: '活动状态',// 1 待审核  2 待上线 3 已上线 4 已结束 5 已拒绝
        key: 'status',
        dataIndex: 'status',
        render: t => t === 1 ? "待审核" : t === 2 ? "待上线" : t === 3 ? "已上线" : t === 4 ? "已结束" : t === 5 ? "已拒绝" : "---"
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
        this.queryApi = 'stationActivity/query';
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    renderOpt = (text, record) => (
        (record.status === 3 || record.status === 4 || record.status === 1) ?
            <div>
                {
                    (record.status === 3 || record.status === 4) && <Link to={`/stationActivity/${record.id}`}>详情</Link>
                }
                {
                    record.status === 1 &&
                    <div>
                        <span style={{ marginRight: "10px" }}>
                            <Pc url={api.approval}>
                                <Popconfirm
                                    title="你确定要同意该活动?"
                                    onConfirm={() => this.confirmApproval(record.id, 1)}
                                    okText="通过"
                                    cancelText="取消"
                                >
                                    <a>通过</a>
                                </Popconfirm>
                            </Pc>
                        </span>
                        <Pc url={api.approval}>
                            <Popconfirm
                                title="你确定要拒绝该活动?"
                                onConfirm={() => this.confirmApproval(record.id, 2)}
                                okText="拒绝"
                                cancelText="取消"
                            >
                                <a>拒绝</a>
                            </Popconfirm>
                        </Pc>
                    </div>
                }
            </div>
            : "---"
    )

    confirmApproval = (id, type) => {
        const { dispatch, query } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "stationActivity/approval",
                payload: {
                    id,
                    type,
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

    render() {
        const { select, selectedRowKeys, stationActivity: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

