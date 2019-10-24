/**
 * create time: 10/1/2019
 * author: Peng
 */

import React, { Component } from 'react'
import { Modal, Form, DatePicker, TimePicker, Button, Spin, Input, message, Radio } from 'antd'
// import message from '../routes/message';
const FormItem = Form.Item
const { TextArea } = Input
const RadioGroup = Radio.Group
import moment from 'moment'
import RichText from "../../components/richText"

const styles = {
    marginBottom: {
        height: "70px",
        overflow: "hidden",
        margin: 0
    },
    input: {
        marginBottom: '10px'
    },
    fl: {
        float: "left"
    },
    countsSpan: {
        position: "absolute",
        bottom: "0",
        right: "5px",
        color: "#999"
    }
}
const formItemLayout = {
    labelCol: {
        span: 5
    },
    wrapperCol: {
        span: 19
    },
    style: styles.input
}

let code = ''
let lastTime,
    nextTime,
    lastCode,
    nextCode

@Form.create()
class Sample extends Component {
    constructor(props) {
        super(props)
        this.state = {
            visible: false,
            inputCounts: 0//内容输入个数
        }
    }

    showModal = () => {
        const { ctrlType, record } = this.props
        const { visible } = this.state
        this.setState({
            visible: true
        }, () => {
            if (ctrlType === 2 && this.state.visible) {
                this.props.form.setFieldsValue({
                    startTime: moment(record.releaseTime),
                    endTime: moment(record.endTime),
                    noticeTitle: record.title,
                    noticeContent: record.noticeDetail,
                    expiredType: record.expiredType,
                    displayType: record.displayType
                })
                this.setState({ inputCounts: record.noticeDetail.length })
            }
        })
    }

    handleCancel = () => {
        const { loading, ctrlType } = this.props
        const loadingFlag = loading.effects[`miniAppAannouncement/${ctrlType === 2 ? "editNotice" : "addNotice"}`]
        if (loadingFlag) return
        this.setState({ visible: false })
    }

    handleSubmit = (e) => {
        e.preventDefault()
        const { dispatch, ctrlType, queryData } = this.props
        this.props.form.validateFields((err, fieldsValue) => {
            if (err) {
                return
            }
            const startTime = fieldsValue.startTime.format('YYYY-MM-DD HH:mm:ss')
            const endTime = fieldsValue.endTime.format('YYYY-MM-DD HH:mm:ss')
            const noticeTitle = fieldsValue.noticeTitle
            const noticeContent = fieldsValue.noticeContent
            const expiredType = fieldsValue.expiredType
            const displayType = fieldsValue.displayType
            const startC = moment(startTime).valueOf()
            const endC = moment(endTime).valueOf()
            if (startC >= endC) {
                message.warning("结束时间必须大于开始时间")
                return
            }
            new Promise((resolve, reject) => {
                ctrlType === 1 ? dispatch({
                        type: "miniAppAannouncement/addNotice",
                        payload: {
                            releaseTime: startTime,
                            endTime,
                            title: noticeTitle,
                            noticeDetail: noticeContent,
                            expiredType,
                            displayType
                        },
                        resolve
                    }) :
                    dispatch({
                        type: "miniAppAannouncement/editNotice",
                        payload: {
                            id: this.props.record.id,
                            releaseTime: startTime,
                            endTime,
                            title: noticeTitle,
                            noticeDetail: noticeContent,
                            expiredType,
                            displayType
                        },
                        resolve,
                        queryData
                    })
            }).then(() => {
                this.setState({ visible: false })
            })
        })
    }

    handleConfirmNoticeTitle = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        const val = value.replace(/(^\s*)|(\s*$)/g, "")
        if (val.length > 60) {
            callback("标题长度最长60位!")
            this.props.form.setFieldsValue({ noticeTitle: val.substr(0, 60) })
        }
        callback()
    }

    handleConfirmNoticeContent = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        let val = value.replace(/(^\s*)|(\s*$)/g, "")
        if (val.length > 200) {
            val = val.substr(0, 200)
        }
        this.props.form.setFieldsValue({ "noticeContent": val })
        this.setState({ inputCounts: val.length })
        callback()
    }

    changeInfo = (noticeContent) => {
        const { form: { setFieldsValue } } = this.props
        setFieldsValue({ noticeContent })
    }

    render() {
        let { inputCounts, visible } = this.state
        const { ctrlType, loading, record } = this.props
        const { getFieldDecorator } = this.props.form
        const titleName = ctrlType === 2 ? "编辑公告" : "添加公告"
        const config = {
            rules: [{ type: 'object', required: true, message: '请选择时间!' }]
        }

        const noticeContent = record && record.noticeDetail ? record.noticeDetail : null

        const loadingFlag = loading.effects[`miniAppAannouncement/${ctrlType === 2 ? "editNotice" : "addNotice"}`]
        console.log(loadingFlag)
        return (
            <div>
                {
                    ctrlType === 1 ?
                        <Button type="primary" onClick={this.showModal}>{titleName}</Button> :
                        <a onClick={this.showModal}>编辑</a>
                }
                {

                    visible ?
                        <Modal
                            width="80%"
                            style={{ top: "10%", height: "80%", borderRadius: "4px" }}
                            keyboard={false}
                            visible={visible}
                            maskClosable={false}
                            title={`${titleName}`}
                            onOk={this.handleSubmit}
                            onCancel={this.handleCancel}
                            footer={[
                                <Button type="primary" onClick={this.handleSubmit} loading={loadingFlag}>提交</Button>
                                // <Button key="submit" type="primary" loading={loading} onClick={this.handleOk}>提交</Button>
                            ]}
                        >
                            <Spin tip="正在提交..." spinning={!!loadingFlag}>
                                <Form onSubmit={this.handleSubmit}>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="开始时间"
                                    >
                                        {getFieldDecorator('startTime', config)(
                                            <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" style={{ width: "100%" }}
                                                        disabled={loadingFlag}/>
                                        )}
                                    </Form.Item>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="结束时间"
                                    >
                                        {getFieldDecorator('endTime', config)(
                                            <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" style={{ width: "100%" }}
                                                        disabled={loadingFlag}/>
                                        )}
                                    </Form.Item>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="过期类型"
                                    >
                                        {getFieldDecorator('expiredType', {
                                            rules: [{ required: true, message: '请选择过期类型!' }]
                                        })(
                                            <RadioGroup disabled={loadingFlag}>
                                                <Radio value={0}>过期后在小程序展示</Radio>
                                                <Radio value={1}>过期后不在小程序展示</Radio>
                                            </RadioGroup>
                                        )}
                                    </Form.Item>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="是否首页显示"
                                    >
                                        {getFieldDecorator('displayType', {
                                            rules: [{ required: true, message: '请选择是否首页显示!' }]
                                        })(
                                            <RadioGroup disabled={loadingFlag}>
                                                <Radio value={0}>是</Radio>
                                                <Radio value={1}>否</Radio>
                                            </RadioGroup>
                                        )}
                                    </Form.Item>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="公告标题"
                                    >
                                        {getFieldDecorator('noticeTitle', {
                                            rules: [
                                                { required: true, message: '请输入公告标题!', whitespace: true },
                                                { validator: this.handleConfirmNoticeTitle }
                                            ]
                                        })(
                                            <Input placeholder="请输入公告标题" disabled={loadingFlag}/>
                                        )}
                                    </Form.Item>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="公告内容"
                                    >
                                        {getFieldDecorator('noticeContent', {
                                            rules: [
                                                { required: true, message: '请输入公告内容!', whitespace: true }
                                                // { validator: this.handleConfirmNoticeContent }
                                            ]
                                        })(
                                            <RichText changeInfo={this.changeInfo} protocolInfo={noticeContent}/>
                                        )}
                                        {/*<TextArea disabled={loadingFlag} autosize={{ minRows: 4 }} style={{ paddingBottom: "25px" }} placeholder="请输入公告内容" />*/}
                                        {/*<span style={styles.countsSpan}>{inputCounts}/200</span>*/}
                                    </Form.Item>

                                    {/* <Form.Item
                                wrapperCol={{
                                    xs: { span: 24, offset: 0 },
                                    sm: { span: 16, offset: 8 },
                                }}
                            >
                                <Button type="primary" htmlType="submit">Submit</Button>
                            </Form.Item> */}
                                </Form>
                            </Spin>
                        </Modal>
                        : null
                }
            </div>

        )
    }
}

export default Form.create()(Sample)