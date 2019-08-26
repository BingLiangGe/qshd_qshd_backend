/**
 * Created by C:\Users\admin on 2018/12/29.
 */

import React, { Component } from 'react';
import { Table, Popconfirm } from 'antd';
import { Link } from 'dva/router';
import { defaultData, api } from '../../services/monthlyFreezing';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';
import Pc from '@/components/permissionControl';
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"

export const columnsIndex = [
    {
        title: '冻结活动ID',
        key: 'id',
        dataIndex: 'id',
        render: text => text || "---"
    },
    {
        title: '开始时间',
        key: 'functionOpenTime',
        dataIndex: 'functionOpenTime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
    },
    {
        title: '结束时间',
        key: 'functionEndTime',
        dataIndex: 'functionEndTime',
        render: (text) => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
    },
    {
        title: '冻结天数',
        key: 'blockedPackageTime',
        dataIndex: 'blockedPackageTime',
        render: text => text || "---"
    },
    {
        title: '可冻结次数',
        key: 'blockedCount',
        dataIndex: 'blockedCount',
        render: text => text || "---"
    },
    {
        title: '活动地区',
        key: 'city',
        dataIndex: 'city',
        render: text => text || "---"
    },
    {
        title: '活动状态',
        key: 'stat',
        dataIndex: 'stat',
        render: text => text === 3 ? "待开始" : text === 1 ? "已结束" : text === 2 ? "进行中" : "---"//0 待开始 1 已结束 2进行中
    },
    {
        title: '操作',
        key: 'opt',
    }
];
export const columnsDetail = [
    {
        title: '用户ID',
        key: 'userId',
        dataIndex: 'userId',
        render: text => text || "---"
    },
    {
        title: '用户昵称',
        key: 'userName',
        dataIndex: 'userName',
        render: text => text || "---"
    },
    {
        title: '冻结开始时间',
        key: 'startBlockedTime',
        dataIndex: 'startBlockedTime',
        render: (text) => {
            return text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
        }
    },
    {
        title: '解冻时间',
        key: 'thawTime',
        dataIndex: 'thawTime',
        render: (text) => {
            return text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : "---"
        }
    },
    {
        title: '解冻方式',
        key: 'thawtType',
        dataIndex: 'thawtType',
        render: text => text === 0 ? "手动解冻" : text === 1 ? "自动解冻" : text === 2 ? "未解冻" : "---"//0 待开始 1 已开始 2进行中
    },
    {
        title: '所属城市',
        key: 'city',
        dataIndex: 'city',
        render: text => text || "---"
    }
];

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context);
        const { status } = this.props;
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20,
        };
        this.queryApi = status === 1 ? 'monthlyFreezing/detail' : 'monthlyFreezing/query';
        this.columns = status === 1 ? columnsDetail : columnsIndex.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    settlement = (record) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'monthlyFreezing/remove',
            payload: record.id
        });
    }

    editItem = (record) => {
        const _this = this
        new Promise(resolve => {
            _this.props.dispatch({
                type: 'monthlyFreezing/changeVisibleStatus',
                payload: {
                    id: record.id,
                    resolve,
                }
            });
        }).then(res => {
            if (res === 1) {
                _this.props.add(1)
            }
        })

    }

    renderOpt = (text, record) => (
        <div>
            {(record.stat === 3) && (
                <a style={{ marginRight: '10px' }} onClick={() => this.editItem(record)}>编辑</a>
            )}
            {(record.stat === 3) && (
                <Pc url={api.remove}>
                    <PopconfirmCustom
                        title="确定要删除?"
                        onPopOk={() => this.settlement(record)}
                    >
                        <a style={{ marginRight: '10px' }}>删除</a>
                    </PopconfirmCustom>
                </Pc>
            )}
            <Link to={`/monthlyFreezing/${record.id}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, monthlyFreezing: { list, pagination }, notShow = [], loading, ...props } = this.props;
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

