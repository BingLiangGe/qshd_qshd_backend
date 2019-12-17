import React, { Component } from 'react'
import { Table } from 'antd'
import { connect } from 'dva'
import { Link } from 'dva/router'
import moment from 'moment'
import getPagination from '../../../../components/pagination'

export const columns = [
    {
        title: '序号',
        dataIndex: 'index',
        render: t => t || "---"
    },
    {
        title: 'APP版本号',
        dataIndex: 'version',
        render: t => t || "---"
    },
    {
        title: '更新说明',
        dataIndex: 'description',
        render: t => t || "---"
    },
    {
        title: '是否强制',
        dataIndex: 'compulsory',
        render: t => t ? "强制" : "不强制"
    },
    {
        title: '上传时间',
        dataIndex: 'ctime',
        render: (text) => (moment(text).format('YYYY-MM-DD HH:mm:ss'))
    },
    {
        title: '操作',
        dataIndex: 'opt',
        render: (text, record) => (<Link to={`/appVersion/${record.id}`}>详情</Link>)
    }
]

@connect(
    ({ appVersion }) => ({ appVersion })
)
export default class BaseTable extends Component {

    componentDidMount() {
        this.query()
    }

    query = (queryData = {}) => {
        const { dispatch } = this.props
        dispatch({
            type: 'appVersion/queryList',
            payload: queryData
        })
    }

    onShowSizeChange = (current, size) => {
        this.query({
            current,
            size
        })
    }

    onPageChange = (current) => {
        this.query({
            current
        })
    }

    rowSelectionChange = (selectedKeys) => {
        this.props.dispatch({
            type: 'appVersion/set',
            selectedKeys
        })
    }

    render() {
        const { appVersion: { list, queryData, selectedKeys } } = this.props
        const rowSelection = {
            onChange: this.rowSelectionChange,
            selectedRowKeys: selectedKeys
        }
        return (
            <Table
                columns={columns}
                dataSource={list}
                pagination={getPagination({
                    current: queryData.current,
                    size: queryData.size,
                    total: queryData.total,
                    onChange: this.onPageChange,
                    onShowSizeChange: this.onShowSizeChange
                })}
                rowSelection={rowSelection}
                rowKey="id"
            />
        )
    }
}
