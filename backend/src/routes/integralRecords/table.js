/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/integralRecords'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import moment from "moment"

export const columns = [
    {
        title: '用户名',
        key: 'userName',
        dataIndex: 'userName',
        render: t => t !== null ? t : null
    },
    {
        title: '时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t !== null ? moment(t).format("YYYY-MM-DD HH:mm:ss") : null
    },
    {
        title: '类型',
        key: 'strategyKey',
        dataIndex: 'strategyKey',
        render: t => {
            return (
                t === 1 ? "注册" :
                    t === 2 ? "实名认证" :
                        t === 3 ? "押金充值" :
                            t === 4 ? "月卡充值" :
                                t === 5 ? "登录打卡" :
                                    t === 6 ? "老带新" :
                                        t === 7 ? "断租" :
                                            t === 8 ? "超租" :
                                                t === 9 ? "丢失" :
                                                    t === 10 ? "黑名单" :
                                                        t === 11 ? "积分过期" :
                                                            t === 12 ? "退租金" :
                                                                t === 13 ? "手动黑名单" :
                                                                    t === 14 ? "退押金" :
                                                                        null
            )
        }
    },
    {
        title: '积分变化',
        key: 'change',
        dataIndex: 'change',
        render: t => t !== null ? t : "---"
    }
    // {
    //     title: '操作',
    //     key: 'opt'
    // }
]

@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20
        }
        this.queryApi = 'integralRecords/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={`/integralRecords/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, integralRecords: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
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
        )
    }
}

export default IndexTable

