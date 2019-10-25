/**
 * 订单表格
 */
import React, { Component } from 'react'
import { Table } from 'antd'
import { connect } from 'dva'
import { Link, routerRedux } from 'dva/router'
import { browserHistory } from 'react-router'
import { defaultData } from '../../services/enterpriseOperationRecord'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableScrollWidth } from "@/configs/config"


export const columns = [
    {
        title: '流水号',
        dataIndex: 'tradeNo',
        key: 'tradeNo',
        render: text => text || "---"
    },
    {
        title: '类型',
        dataIndex: 'operationTypeName',
        key: 'operationTypeName',
        render: text => text || "---"
    },
    {
        title: '对象',
        dataIndex: 'nickName',
        key: 'nickName',
        render: t => t || "---"
    },
    {
        title: '企业账户',
        dataIndex: 'companyName',
        key: 'companyName',
        render: t => t || "---"
    },
    {
        title: '手机号码',
        dataIndex: 'mobile',
        key: 'mobile',
        render: text => text || "---"
    },
    {
        title: '用户ID',
        dataIndex: 'userID',
        key: 'userID',
        render: text => text || "---"
    },
    {
        title: '时间',
        dataIndex: 'ctime',
        key: 'ctime',
        render: text => text || "---"
    },
    {
        title: '金额',
        dataIndex: 'money',
        key: 'money',
        render: t => t !== null ? t : "---"
    },
    {
        title: '赠送金额',
        dataIndex: 'discountMoney',
        key: 'discountMoney',
        render: t => t !== null ? t : "---"
    }
    // {
    // 	title: '操作',
    // 	key: 'opt'
    // }
]

@onSetItemDecorator
class WxListTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: { ...defaultData.query },
            selectedRowKeys: [],
            enterpriseOperationRecord: {
                pagination: {
                    current: 1,
                    total: 0
                }
            }
        }
        this.columns = columns.map(c => c.key !== 'opt' ? c : { ...c, render: this.renderOpt })
    }

    componentDidMount() {
        this.query()
    }

    componentWillReceiveProps(nextProps) {
        if (nextProps.enterpriseOperationRecord) {
            this.setState({ enterpriseOperationRecord: nextProps.enterpriseOperationRecord })
        }
        if (nextProps.enterpriseOperationRecord.isMoveIn) {
            this.props.dispatch({ type: 'enterpriseOperationRecord/querySuccess', payload: { isMoveIn: false } })
            this.query()
        }
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.queryData !== this.state.queryData) {
            this.query()
        }
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    onShowSizeChange = (current, size) => {
        const { queryData } = this.state
        this.setState({
            queryData: { ...queryData, current: 1, size }
        })
    }

    query() {
        // 请求数据
        const { dispatch, query } = this.props
        const { queryData } = this.state
        const data = { ...queryData }
        data.query = query
        dispatch({
            type: 'enterpriseOperationRecord/query',
            payload: data
        })
    }

    pageChange = current => {
        const { queryData } = this.state
        this.setState({
            queryData: { ...queryData, current }
        })
    }
    goDetails = (res) => {
        window.sessionStorage.setItem('enterpriseOperationRecord', JSON.stringify(res))
        browserHistory.push('/enterpriseOperationRecord/' + res.userID)
    }
    renderOpt = (text, record) => {
        return <a onClick={() => {
            this.goDetails(record)
        }}>详情</a>
    }

    render() {
        const { enterpriseOperationRecord, selectedRowKeys } = this.state
        const { loading, isFinance } = this.props

        const rowSelection = {
            selectedRowKeys,
            onChange: (selectedRowKeys, selectedRows) => {
                this.setState({ selectedRowKeys })
                this.props.select(selectedRowKeys)
            }
        }
        let newColumns = this.getColumns(this.columns)
        if (!isFinance) {
            newColumns = newColumns.filter(a => a.key !== "companyName")
        }
        return (
            <div>
                <Table
                    rowSelection={rowSelection}
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={enterpriseOperationRecord.list}
                    columns={newColumns}
                    pagination={getPagination({
                        current: enterpriseOperationRecord.pagination.current ? enterpriseOperationRecord.pagination.current : 1,
                        onChange: this.pageChange,
                        onShowSizeChange: this.onShowSizeChange,
                        total: enterpriseOperationRecord.pagination.total ? enterpriseOperationRecord.pagination.total : 0
                    })}
                    loading={loading.effects['enterpriseOperationRecord/query']}
                    rowKey="id"
                />
            </div>
        )
    }
}

WxListTable.propTypes = {}

export default connect(
    ({ enterpriseOperationRecord, loading }) => ({
        enterpriseOperationRecord,
        loading,
        tableDisplay: enterpriseOperationRecord.tableDisplay
    })
)(WxListTable)

