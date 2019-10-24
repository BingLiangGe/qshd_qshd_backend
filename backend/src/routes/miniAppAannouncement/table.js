/**
 * 订单表格
 */
import React, { Component } from 'react'
import { Table, Popconfirm, Form, Input, Modal, Row, Button, Col, Tooltip } from 'antd'
import { connect } from 'dva'
import moment from 'moment'
import { browserHistory } from 'dva/router'
import { defaultData } from '../../services/miniAppAannouncement'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import Pc, { isReleaseVersion } from '@/components/permissionControl'
import { api } from '../../services/miniAppAannouncement'
import s from '../login/index.less'
import AddModal from "./addModal"
import PopconfirmCustom from "@/components/PopconfirmCustom"
import { tableScrollWidth } from "@/configs/config"
import RichText from "../../components/richText"

const FormItem = Form.Item

export const styles = {
    overFlow2: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        display: "-webkit-box",
        WebkitLineClamp: "2",
        WebkitBoxOrient: "vertical"
    }
}

export const columns = [
    {
        title: '公告标题',
        dataIndex: 'title',
        key: 'title',
        render: t => {
            const text = t && t.length > 20 ? t.substr(0, 20) + "..." : (t || "---")
            return (
                <Tooltip title={t}>
                    <span>{text}</span>
                </Tooltip>
            )
        }
    },
    {
        title: '公告内容',
        dataIndex: 'noticeDetail',
        key: 'noticeDetail'
    },
    {
        title: '创建时间',
        dataIndex: 'ctime',
        key: 'ctime',
        render: text => text || "---"
    },
    {
        title: '发布时间',
        dataIndex: 'releaseTime',
        key: 'releaseTime',
        render: text => text || "---"
    },
    {
        title: '结束时间',
        dataIndex: 'endTime',
        key: 'endTime',
        render: text => text || "---"
    },
    {
        title: '过期是否小程序展示',
        dataIndex: 'expiredType',
        key: 'expiredType',
        render: text => text === 0 ? "展示" : text === 1 ? "不展示" : "---"
    },
    {
        title: '首页显示',
        dataIndex: 'displayType',
        key: 'displayType',
        render: text => text === 0 ? "是" : text === 1 ? "否" : "---"
    },
    {
        title: '状态',
        dataIndex: 'stat',
        key: 'stat',
        render: (text, record) => text === 5 ? "已下架" : text === 4 ? "已过期" : text === 3 ? "待发布" : text === 1 ? "发布中" : text === 2 ? "已失效" : "---"//状态 0 待发布 1 发布中 2 已失效
    },
    {
        title: '创建人',
        dataIndex: 'username',
        key: 'username',
        render: text => text || "---"
    },
    {
        title: '操作',
        key: 'opt'
    }
]

@onSetItemDecorator
class miniAppAannouncementTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: { ...defaultData },
            selectedRowKeys: [],
            modalVisible: false,
            miniAppAannouncement: {
                pagination: {
                    current: 1,
                    total: 0
                }
            },
            tel: "",
            pass: "",
            newPass: "",
            telError: "",
            passError: "",
            newPassError: "",
            showInfoDetail: false,
            noticeDetail: null
        }
        this.columns = columns.map(c =>
            c.key === "opt" ? { ...c, render: this.renderOpt }
                : c.key === "noticeDetail" ? { ...c, render: this.renderNoticeDetail }
                : c
        )
    }

    componentDidMount() {
        this.query()
    }

    componentWillReceiveProps(nextProps) {
        if (nextProps.miniAppAannouncement) {
            this.setState({ miniAppAannouncement: nextProps.miniAppAannouncement })
        }
        if (nextProps.miniAppAannouncement.isMoveIn) {
            this.props.dispatch({ type: 'miniAppAannouncement/querySuccess', payload: { isMoveIn: false } })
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
        console.log(size)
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
        const agentFlag = this.props.agentFlag
        let time = 0
        this.getMsg(agentFlag, dispatch, data)
        if (!agentFlag) {
            let timer = setInterval(() => {
                const agentFlagNew = this.props.agentFlag
                if (agentFlagNew != 10 && agentFlagNew) {
                    this.getMsg(agentFlagNew, dispatch, data)
                    clearInterval(timer)
                    timer = null
                }
                if (time >= 3000) {
                    clearInterval(timer)
                    timer = null
                } else {
                    time += 500
                }
            }, 500)
        }

    }

    getMsg = (agentFlag, dispatch, data) => {
        dispatch({
            type: 'miniAppAannouncement/query',
            payload: data
        })
    }

    deleteNotice = record => {
        const { dispatch } = this.props
        const { queryData } = this.state
        const { id } = record
        new Promise((resolve, reject) => {
            dispatch({ type: 'miniAppAannouncement/deleteNotice', payload: { id }, resolve, queryData })
        }).then(res => {

        })

    }

    resetPassworld = record => {
        this.setState({
            modalVisible: record.mobile || true
        })
    }

    pageChange = current => {
        const { queryData } = this.state
        this.setState({
            queryData: { ...queryData, current }
        })
    }

    onOk = () => {
        // method
    }

    handleCancel = () => {
        this.setState({
            modalVisible: false
        })
    }

    handleOk = () => {
        const { modalVisible } = this.state
        const {
            dispatch,
            form: {
                validateFieldsAndScroll
            }
        } = this.props
        validateFieldsAndScroll((errors, values) => {
            if (errors) {
                return
            }
            values.mobile = modalVisible
            new Promise((resolve, reject) => {
                dispatch({ type: 'miniAppAannouncement/resetPass', payload: values, resolve })
            }).then(res => {
                if (res === 1) {
                    this.query()
                    this.setState({
                        modalVisible: false
                    })
                }
            })

        })
    }

    validateToNextPassword = (rule, value, callback) => {
        const form = this.props.form
        if (value && this.state.confirmDirty) {
            form.validateFields(['confirm'], { force: true })
        }
        callback()
    }

    compareToFirstPassword = (rule, value, callback) => {
        const form = this.props.form
        if (value && value !== form.getFieldValue('password')) {
            callback('Two passwords that you enter is inconsistent!')
        } else {
            callback()
        }
    }

    toDetail = (record) => {
        browserHistory.push(`miniAppAannouncement/${record.id}`)

    }

    modalResetPass = () => {
        const { modalVisible } = this.state
        const { form: { getFieldDecorator }, loading } = this.props
        return (
            <Modal
                title={'密码重置'}
                visible={modalVisible}
                onOk={this.onOk}
                onCancel={() => this.handleCancel()}
                footer={[
                    <Button key="back" onClick={() => this.handleCancel()}>取消</Button>,
                    <Button key="submit" type="primary" loading={loading.effects[`miniAppAannouncement/resetPass`]}
                            onClick={this.handleOk}>
                        提交
                    </Button>
                ]}
            >
                <form className={s.login}>
                    <FormItem label="手机号码" style={{ marginBottom: "0" }} hasFeedback required>
                        <Input value={modalVisible} readOnly={true}/>
                    </FormItem>
                    <FormItem label="新密码" hasFeedback style={{ marginBottom: "0" }}>
                        {getFieldDecorator('password', {
                            rules: [
                                {
                                    required: true,
                                    message: '请输入新密码'
                                },
                                {
                                    validator: this.validateToNextPassword
                                }
                            ]
                        })(<Input type="password" onPressEnter={this.handleOk} placeholder="新密码"/>)}
                    </FormItem>
                    <FormItem label="再次输入新密码" hasFeedback style={{ marginBottom: "0" }}>
                        {getFieldDecorator('confirm', {
                            rules: [
                                {
                                    required: true,
                                    message: '请再次输入密码'
                                },
                                {
                                    validator: this.compareToFirstPassword
                                }
                            ]
                        })(<Input type="password" onPressEnter={this.handleOk} placeholder="请再次输入密码"/>)}
                    </FormItem>
                </form>
            </Modal>
        )

    }

    renderNoticeDetail = (text, record) => {
        return <a onClick={() => {
            this.showInfoModal(record.noticeDetail)
        }} style={styles.marginR}>预览公告内容</a>
    }

    showInfoModal = (noticeDetail) => {
        this.setState({ noticeDetail, showInfoDetail: true })
    }

    renderOpt = (text, record) => {
        const { loading, dispatch } = this.props
        const { queryData } = this.state
        return (
            <Row type="flex" justify="center">
                <Col>
                    <Pc url={api.editNotice}>
                        <AddModal dispatch={dispatch} ctrlType={2} record={record} loading={loading}
                                  queryData={queryData}/>
                    </Pc>
                </Col>
                {
                    record.stat === 1 || record.stat === 3 ?
                        <Col offset={1}>
                            <Pc url={api.deleteNotice}>
                                <PopconfirmCustom
                                    title="确定要注销?"
                                    onPopOk={() => this.deleteNotice(record)}
                                >
                                    <a>{record.stat === 3 ? "取消" : "下架"}</a>
                                </PopconfirmCustom>
                            </Pc>
                        </Col>
                        : null
                }
                <Col offset={1}>
                    <a onClick={() => this.toDetail(record)}>详情</a>
                </Col>
            </Row>
        )
    }

    render() {
        const { miniAppAannouncement, selectedRowKeys, modalVisible, showInfoDetail, noticeDetail } = this.state
        const { loading } = this.props

        const rowSelection = {
            selectedRowKeys,
            onChange: (selectedRowKeys, selectedRows) => {
                this.setState({ selectedRowKeys })
                this.props.select(selectedRowKeys)
            }
        }
        const newColumns = this.columns
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    // rowSelection={rowSelection}
                    dataSource={miniAppAannouncement.list}
                    columns={newColumns}
                    pagination={getPagination({
                        current: miniAppAannouncement.pagination.current ? miniAppAannouncement.pagination.current : 1,
                        onChange: this.pageChange,
                        onShowSizeChange: this.onShowSizeChange,
                        total: miniAppAannouncement.pagination.total ? miniAppAannouncement.pagination.total : 0
                    })}
                    rowKey="id"
                />
                {modalVisible ? this.modalResetPass() : null}
                {
                    showInfoDetail ?
                        <Modal
                            title={'查看公告内容'}
                            visible={showInfoDetail}
                            maskClosable={false}
                            width="80%"
                            style={{ top: "10%", height: "80%" }}
                            bodyStyle={{ height: "100%" }}
                            onCancel={() => this.setState({ showInfoDetail: false, protocolInfo: null })}
                            footer={[
                                <Button key="back" onClick={() => this.setState({
                                    showInfoDetail: false,
                                    protocolInfo: null
                                })}>取消</Button>
                            ]}
                        >
                            <RichText protocolInfo={noticeDetail}/>
                        </Modal>
                        : null
                }
            </div>
        )
    }
}

//{/*loading={loading.effects['miniAppAannouncement/query']}*/}
miniAppAannouncementTable.propTypes = {}

export default connect(
    ({ miniAppAannouncement, loading }) => ({
        miniAppAannouncement,
        loading,
        tableDisplay: miniAppAannouncement.tableDisplay
    })
)(Form.create()(miniAppAannouncementTable))

