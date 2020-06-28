/**
 * 企业信息列表
 */
import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import { Link } from 'dva/router'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'


@shouldComponentUpdate
@onSetItemDecorator
class AccountDetails extends React.Component {

    constructor(props, context) {
        super(props, context)
        this.state = {
            columns: [
                {
                    title: '企业ID',
                    dataIndex: 'id',
                    key: 'id',
                    width: 70
                },
                {
                    title: '企业名称',
                    dataIndex: 'companyName',
                    key: 'companyName'
                },
                {
                    title: '企业地址',
                    key: 'address',
                    dataIndex: 'address'
                },
                {
                    title: '联系人',
                    dataIndex: 'companyUsername',
                    key: 'companyUsername'
                },
                {
                    title: '联系电话',
                    dataIndex: 'companyMobile',
                    key: 'companyMobile'
                },
                {
                    title: '加入时间',
                    key: 'ctime',
                    dataIndex: 'ctime',
                    render(text, record) {
                        return formatDateTime(text)
                    }
                },
                {
                    title: '操作',
                    key: 'opt',
                    dataIndex: 'opt',
                    render: (text, record) => <span><Link to={`/accountDetails/${record.id}`}>详情</Link><Link style={{marginLeft: 8}} to={`/accountDetails/add/${record.id}`}>编辑</Link></span>
                }
            ],
            selectedRowKeys: []
        }
    }

    componentDidMount() {
        this.query()
    }

    onShowSizeChange = (current, size) => {
        const { dispatch } = this.props
        dispatch({
            type: 'accountDetails/querybase',
            payload: { current, size }
        })
    }

    // 请求数据
    query() {
        const { dispatch } = this.props
        dispatch({
            type: 'accountDetails/querybase'
        })
    }

    queryChange = queryData => {
        const { dispatch } = this.props
        dispatch({
            type: 'accountDetails/querybase',
            payload: {
                query: queryData,
                current: 1
            }
        })
    }

    pageChange = page => {
        const { dispatch } = this.props
        dispatch({
            type: 'accountDetails/querybase',
            payload: { current: page }
        })
    }

    sureDelete = () => {
        const { dispatch } = this.props
        dispatch({
            type: 'accountDetails/delete',
            payload: this.state.selectedRowKeys
        })
        this.setState(
            {
                ...this.state,
                selectedRowKeys: []
            })
    }

    render() {
        const { selectedRowKeys } = this.state

        const { accountDetails, tableDisplay } = this.props
        const { list } = accountDetails
        const rowSelection = {
            selectedRowKeys,
            onChange: (selectedRowKeys, selectedRows) => {
                this.setState({ ...this.state, selectedRowKeys })
            }
        }
        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    query={this.queryChange}
                    exportTitle="agentExport"
                    tableDisplay={tableDisplay}
                    sureDelete={this.sureDelete.bind(this)}
                />
                <div>

                    <Table
                        rowSelection={rowSelection}
                        exportTitle="agentExport"
                        columns={this.state.columns}
                        dataSource={accountDetails.list}
                        pagination={getPagination({
                            current: accountDetails.data.current,
                            onChange: this.pageChange,
                            onShowSizeChange: this.onShowSizeChange,
                            total: accountDetails.data.total,
                            pageSize: accountDetails.data.size
                        })}
                        rowKey="id"
                    />
                </div>
            </div>
        )
    }
}

export default connect(
    ({ accountDetails }) => ({ accountDetails })
)(AccountDetails)
function formatDateTime(inputTime) {
    var date = new Date(inputTime)
    var y = date.getFullYear()
    var m = date.getMonth() + 1
    m = m < 10 ? ('0' + m) : m
    var d = date.getDate()
    d = d < 10 ? ('0' + d) : d
    var h = date.getHours()
    h = h < 10 ? ('0' + h) : h
    var minute = date.getMinutes()
    var second = date.getSeconds()
    minute = minute < 10 ? ('0' + minute) : minute
    second = second < 10 ? ('0' + second) : second
    return y + '-' + m + '-' + d + ' ' + h + ':' + minute + ':' + second
}
