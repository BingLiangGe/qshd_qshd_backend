/**
 * 订单表格
 */
import React, { Component } from 'react'
import { Input, message, Modal, Select, Table } from 'antd'
import { connect } from 'dva'
import { Link } from 'dva/router'
import { defaultData } from '../../services/employeeList'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { browserHistory } from 'react-router'
import { tableScrollWidth } from "@/configs/config"
import EditableCell from "@/components/pages/EditableCell"
import { options3, styles } from "./filter"

const { TextArea } = Input

export const columns = [
    {
        title: '员工ID',
        dataIndex: 'userID',
        key: 'userID'
    },
    {
        title: '员工昵称',
        dataIndex: 'nickName',
        key: 'nickName'
    },
    {
        title: '所在地',
        dataIndex: 'province',
        key: 'province',
        render: (text, record) => {
            return text + record.city
        }
    },
    // {
    // 	title: '性别',
    // 	dataIndex: 'mobile',
    // 	key: 'mobile',
    // },
    {
        title: '电话',
        dataIndex: 'mobile',
        key: 'mobile'
    },
    {
        title: '入企时间',
        dataIndex: 'jointime',
        key: 'jointime'
    },
    {
        title: '押金属性',
        dataIndex: 'payType',
        key: 'payType'
    },
    {
        title: '备注',
        dataIndex: 'remark',
        key: 'remark',
        width: "20%"
    },
    {
        title: '订单是否使用中',
        key: 'useOrderType',
        dataIndex: 'useOrderType',
        render: text => text === 4 ? "是" : "否"
    },
    {
        title: '操作',
        key: 'opt'
    }
]

@onSetItemDecorator
class WxListTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: { ...defaultData.query },
            selectedRowKeys: [],
            employeeList: {
                pagination: {
                    current: 1,
                    total: 0
                }
            },
            remarkVisible: null,
            remarkVal: undefined
        }
        this.columns = columns.map(c => c.key === 'opt' ?
            { ...c, render: this.renderOpt } :
            c.key === "remark" ? { ...c, render: this.renderRemark }
                : c
        )
        this.updateRemarkApi = "employeeList/updateRemark"
    }

    componentDidMount() {
        this.props.onRef(this)
        this.query()
    }

    componentWillReceiveProps(nextProps) {
        if (nextProps.employeeList) {
            this.setState({ employeeList: nextProps.employeeList })
        }
        if (nextProps.employeeList.isMoveIn) {
            this.props.dispatch({ type: 'employeeList/querySuccess', payload: { isMoveIn: false } })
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
            type: 'employeeList/query',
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
        window.sessionStorage.setItem('employeeList', JSON.stringify(res))
        browserHistory.push('/employeeList/' + res.userID)
    }

    renderOpt = (text, record) => {
        return <a onClick={() => {
            this.goDetails(record)
        }}>详情</a>
    }

    renderRemark = (t, r) => {
        // return <EditableCell
        //     value={t}
        //     onChange={(v) => this.remarkChang(v, r.userID)}
        // />
        return <div>
            {
                t ? <div>{t}</div> : null
            }
            <div><a onClick={() => this.setState({ remarkVisible: r, remarkVal: t })}> {t ? "编辑" : "添加备注"}</a></div>
        </div>
    }

    remarkChang = (v, id) => {
        const { dispatch, queryChange, query } = this.props
        const val = v.replace(/\r|\n/g, "")
        if (!val) {
            message.warning("请输入备注信息")
            return
        }
        dispatch({
            type: this.updateRemarkApi,
            payload: {
                companyUserId: id,
                remark: val
            }
        })
        queryChange({ ...query, reload: Math.random() })
        this.onCancelRemark()
    }

    deleteRows = () => {
        this.setState({
            selectedRowKeys: []
        })
    }

    changeRemark = val => {
        this.setState({ remarkVal: val })
    }

    onCancelRemark = () => {
        this.setState({ remarkVal: undefined, remarkVisible: undefined })
    }

    remarkHandleChange = (e) => {

        this.setState({ value })
    }

    render() {
        const { employeeList, selectedRowKeys, remarkVisible, remarkVal } = this.state
        const { loading } = this.props
        const rowSelection = {
            selectedRowKeys,
            type: 'radio',
            hideDefaultSelections: 'true',
            onChange: (selectedRowKeys, selectedRows) => {
                this.setState({ selectedRowKeys })
                this.props.select(selectedRows)
            }
        }
        const newColumns = this.getColumns(this.columns)
        return (
            <div>
                <Table
                    rowSelection={rowSelection}
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={employeeList.list}
                    columns={newColumns}
                    pagination={getPagination({
                        current: employeeList.pagination.current ? employeeList.pagination.current : 1,
                        onChange: this.pageChange,
                        onShowSizeChange: this.onShowSizeChange,
                        total: employeeList.pagination.total ? employeeList.pagination.total : 0
                    })}
                    loading={loading.effects['employeeList/query']}
                    rowKey="id"
                />
                {
                    remarkVisible ?
                        <Modal
                            title="编辑备注"
                            visible={remarkVisible} style={{ textAlign: 'center' }}
                            onOk={() => this.remarkChang(remarkVal, remarkVisible.userID)}
                            confirmLoading={loading.effects[this.updateRemarkApi]}
                            onCancel={this.onCancelRemark}
                        >
                            <div style={styles.rd}>
                                <span style={{ ...styles.select, ...styles.remarkTitle }}>备注:</span>
                                <TextArea
                                    rows={4}
                                    placeholder={'请输入需要备注的信息'}
                                    style={{ ...styles.input, ...styles.remarkInput }}
                                    value={remarkVal}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(/\r|\n/g, "")
                                        this.changeRemark(value)
                                    }}
                                />
                            </div>
                        </Modal>
                        : null
                }
            </div>
        )
    }
}

WxListTable.propTypes = {}

export default connect(
    ({ employeeList, loading }) => ({ employeeList, loading })
)(WxListTable)

