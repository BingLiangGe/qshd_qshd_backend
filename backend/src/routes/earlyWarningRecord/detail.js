import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Row, Col, Button, Popconfirm, Form, Input } from 'antd'
import moment from 'moment'
import { defaultData, api } from '../../services/earlyWarningRecord'
import Pc from "../../components/permissionControl"

const { TextArea } = Input

const styles = {
    detailBox: {
        textAlign: 'center',
        color: "#999"
    },
    rowContent: {
        marginBottom: '10px'
    },
    colContent: {
        textAlign: 'left',
        color: "#333"
    },
    titleContent: {
        textAlign: 'right'
    },
    countsSpan: {
        position: "absolute",
        bottom: "0",
        transform: "translateX(20%)",
        color: "#999"
    }
}

const formItemLayout = {
    labelCol: {
        xs: { span: 24 },
        sm: { span: 8 }
    },
    wrapperCol: {
        xs: { span: 26 },
        sm: { span: 12 }
    }
}

const detailRender = (record) =>
    [
        {
            name: "预警名称",
            value: record.warningName !== null ? record.warningName : "---"
        },
        {
            name: "预警类型",
            value: record.warningType === 1 ? "硬件故障" : record.warningType === 2 ? "软件故障" : t || "---"
        },
        {
            name: "级别",
            value: record.level === 1 ? "常规" : record.level === 2 ? "低风险" : record.level === 3 ? "高风险" : record.level === 4 ? "事故" : t || "---"
        },
        {
            name: "处理人",
            value: record.cabinetResponsible !== null ? record.cabinetResponsible : "---"
        },
        {
            name: "第二处理人",
            value: record.informUser !== null ? record.informUser : "---"
        },
        {
            name: "预警状态",
            value: record.msgStatus === 0 ? "未处理" : record.msgStatus === 1 ? "处理中" : record.msgStatus === 2 ? "已处理" : t || "---"
        },
        {
            name: "预警时间",
            value: record.ctime ? moment(record.ctime).format("YYYY-MM-DD HH:mm:ss") : "---"
        },
        {
            name: "设备编号",
            value: record.sn !== null ? record.sn : "---"
        },
        {
            name: "位置信息",
            value: record.address !== null || record.cabinetName || record.cabinetIdx ?
                <div>{record.address ? <span>{record.address}
                    <br/></span> : null} {(record.cabinetName || record.cabinetIdx ? record.cabinetName + " - " + (record.cabinetIdx ? record.cabinetIdx + "号仓" : " 无") : "")}</div>
                : "---"
        },
        {
            name: "上报数据",
            value: record.reportNumber !== null ? record.reportNumber : "---"
        },
        {
            name: "预警值",
            value: record.warningNumber !== null ? record.warningNumber : "---"
        },
        {
            name: "接受时间",
            value: record.confirmCtime !== null ? moment(record.confirmCtime).format("YYYY-MM-DD HH:mm:ss") : "---"
        },
        {
            name: "预警解除时间",
            value: record.confirmEndtime !== null ? moment(record.confirmEndtime).format("YYYY-MM-DD HH:mm:ss") : "---"
        },
        {
            name: "处理时长",
            value: record.msgDuration !== null ? record.msgDuration + "小时" : "---"
        },
        {
            name: "原因",
            value: record.causes !== null ? record.causes : "---"
        },
        {
            name: "处理结果",
            value: record.result !== null ? record.result : "---"
        },
        {
            name: "改善意见",
            value: record.proposal !== null ? record.proposal : "---"
        }
    ]

class Detail extends Component {
    constructor(props) {
        super(props)
        this.state = {
            inputCounts: {//使用说明内容输入个数
                causes: 0,
                result: 0,
                proposal: 0
            }
        }
    }

    handleConfirmremarks = (rule, value, callback) => {
        const { inputCounts } = this.state
        const field = rule.field
        if (!value) {
            this.setState({ inputCounts: { ...inputCounts, [field]: val ? val.length : "0" } })
            callback()
            return
        }
        let val = value.replace(/(^\s*)|(\s*$)/g, "")
        if (val.length > 300) {
            val = val.substr(0, 300)
        }

        this.props.form.setFieldsValue({ [field]: val })
        this.setState({ inputCounts: { ...inputCounts, [field]: val ? val.length : "0" } })
        callback()
    }

    submitFinish = (e) => {
        e.preventDefault()
        const { submitWarning, detailMsg, form: { setFields } } = this.props
        this.props.form.validateFields((err, values) => {
            if (err) {
                return
            }
            let data = {
                id: detailMsg.id,
                causes: values.causes,
                result: values.result,
                proposal: values.proposal
            }
            submitWarning(data, 2)
        })
    }

    componentDidMount() {
        const { detailMsg } = this.props
        if (detailMsg) {
            this.setState({
                inputCounts: {
                    causes: detailMsg.causes ? detailMsg.causes.length : "0",
                    result: detailMsg.result ? detailMsg.result.length : "0",
                    proposal: detailMsg.proposal ? detailMsg.proposal.length : "0"
                }
            })
        }
    }

    render() {
        const { detailMsg, toggleModal, form: { getFieldDecorator, getFieldValue }, loading, finishWarnVisible } = this.props
        const { inputCounts } = this.state
        const disabledFlag = loading.effects['earlyWarningRecord/completeWarninghandle']
        const causesVal = getFieldValue("causes") || detailMsg.causes
        const resultVal = getFieldValue("result") || detailMsg.result
        const proposalVal = getFieldValue("proposal") || detailMsg.proposal
        return (
            <div>
                <Modal
                    title="预警详情"
                    visible={JSON.stringify(detailMsg) !== "{}"}
                    onCancel={() => toggleModal({})}
                    footer={null}
                >
                    <div style={styles.detailBox}>
                        {
                            detailRender(detailMsg).map(item => (
                                <Row style={styles.rowContent}>
                                    <Col span={6} style={styles.titleContent}>{item.name}:</Col>
                                    <Col offset={1} span={17} style={styles.colContent}>{item.value}</Col>
                                </Row>
                            ))
                        }
                        {
                            detailMsg.msgStatus === 0 &&
                            <Pc url={api.acceptWarninghandle}>
                                <Popconfirm
                                    title="你确定要接受该预警?"
                                    onConfirm={() => this.props.submitWarning({ id: detailMsg.id }, 1)}
                                    okText="确定"
                                    cancelText="取消"
                                >
                                    <div style={{ margin: "20px 0 10px" }}>
                                        <Button type="primary">接受预警</Button>
                                    </div>
                                </Popconfirm>
                            </Pc>
                        }
                        {
                            detailMsg.msgStatus === 1 &&
                            <Pc url={api.completeWarninghandle}>
                                <div style={{ margin: "20px 0 10px" }} onClick={() => this.props.toggleFinish(true)}>
                                    <Button type="primary">处理完成</Button>
                                </div>
                            </Pc>
                        }
                    </div>
                </Modal>
                {
                    finishWarnVisible &&
                    <Modal
                        title="预警处理完成"
                        visible={finishWarnVisible}
                        confirmLoading={disabledFlag}
                        onCancel={() => this.props.toggleFinish(false)}
                        onOk={this.submitFinish}
                    >
                        <Form horizontal onSubmit={this.okHandler}>
                            <Form.Item
                                {...formItemLayout}
                                label="原因"
                            >
                                {getFieldDecorator('causes', {
                                    initialValue: detailMsg.causes,
                                    rules: [
                                        { required: true, message: '请输入原因!', whitespace: true },
                                        { validator: this.handleConfirmremarks }
                                    ]
                                })(
                                    <TextArea disabled={disabledFlag} autosize={{ minRows: 4 }}
                                              style={{ paddingBottom: "25px" }} placeholder="请输入红包使用说明内容"/>
                                )}
                                <span style={styles.countsSpan}>{inputCounts["causes"]}/300</span>
                            </Form.Item>
                        </Form>
                        <Form horizontal onSubmit={this.okHandler}>
                            <Form.Item
                                {...formItemLayout}
                                label="处理结果"
                            >
                                {getFieldDecorator('result', {
                                    rules: [
                                        { required: true, message: '请输入处理结果!', whitespace: true },
                                        { validator: this.handleConfirmremarks }
                                    ]
                                })(
                                    <TextArea disabled={disabledFlag} autosize={{ minRows: 4 }}
                                              style={{ paddingBottom: "25px" }} placeholder="请输入红包使用说明内容"/>
                                )}
                                <span style={styles.countsSpan}>{inputCounts["result"]}/300</span>
                            </Form.Item>
                        </Form>
                        <Form horizontal onSubmit={this.okHandler}>
                            <Form.Item
                                {...formItemLayout}
                                label="改善意见"
                            >
                                {getFieldDecorator('proposal', {
                                    rules: [
                                        { required: true, message: '请输入改善意见!', whitespace: true },
                                        { validator: this.handleConfirmremarks }
                                    ]
                                })(
                                    <TextArea disabled={disabledFlag} autosize={{ minRows: 4 }}
                                              style={{ paddingBottom: "25px" }} placeholder="请输入红包使用说明内容"/>
                                )}
                                <span style={styles.countsSpan}>{inputCounts["proposal"]}/300</span>
                            </Form.Item>
                        </Form>
                    </Modal>
                }
            </div>
        )
    }
}

Detail.propTypes = {}

export default Form.create()(Detail)