/**
 * create time: 10/1/2019
 * author: Peng
 */

import React, { Component } from 'react'
import { Modal, Form, DatePicker, TimePicker, Button, Spin, Input, Select, Radio, Checkbox } from 'antd'
// import message from '../routes/message';
const FormItem = Form.Item
const { TextArea } = Input
const RadioGroup = Radio.Group
import moment from 'moment'
import RichText from "../../components/richText"
import { typeList } from "./table"

const Option = Select.Option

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
                    typeName: record.typeName,
                    typeContent: record.typeContent
                })
                // this.setState({ inputCounts: record.noticeDetail.length })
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
        const { dispatch, ctrlType, reloadList } = this.props
        this.props.form.validateFields((err, fieldsValue) => {
            if (err) {
                return
            }
            const title = fieldsValue.title
            const content = fieldsValue.content
            const type = fieldsValue.type
            const isTop = fieldsValue.isTop ? 1 : 0

            new Promise((resolve, reject) => {
                ctrlType === 1 ? dispatch({
                        type: "questionType/updateQuestionType",
                        payload: fieldsValue,
                        resolve
                    }) :
                    dispatch({
                        type: "questionType/updateQuestionType",
                        payload: {
                            id: this.props.record.id,
                            ...fieldsValue
                        },
                        resolve
                    })
            }).then(() => {
                this.setState({ visible: false })
                reloadList()
            })
        })
    }

    handleConfirmtitle = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        const val = value.replace(/(^\s*)|(\s*$)/g, "")
        if (val.length > 60) {
            callback("标题长度最长60位!")
            this.props.form.setFieldsValue({ title: val.substr(0, 60) })
        }
        callback()
    }

    handleConfirmcontent = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        let val = value.replace(/(^\s*)|(\s*$)/g, "")
        if (val.length > 200) {
            val = val.substr(0, 200)
        }
        this.props.form.setFieldsValue({ "content": val })
        this.setState({ inputCounts: val.length })
        callback()
    }

    changeInfo = (content) => {
        const { form: { setFieldsValue } } = this.props
        setFieldsValue({ content })
    }

    render() {
        let { inputCounts, visible } = this.state
        const { ctrlType, loading, record } = this.props
        const { getFieldDecorator } = this.props.form
        const titleName = ctrlType === 2 ? "编辑" : "添加"
        const config = {
            rules: [{ type: 'object', required: true, message: '请选择时间!' }]
        }

        const content = record && record.content ? record.content : null

        const loadingFlag = loading.effects[`questionType/updateQuestionType`]

        return (
            <div style={{textAlign: 'right', margin: '10px 0'}}>
                {
                    ctrlType === 1 ?
                        <Button type="primary" onClick={this.showModal}>{titleName}</Button> :
                        <a onClick={this.showModal}>编辑</a>
                }
                {
                    visible ?
                        <Modal
                            width={600}
                            style={{ top: "10%", height: "80%", borderRadius: "4px" }}
                            keyboard={false}
                            visible={visible}
                            maskClosable={false}
                            title={`${titleName}`}
                            onOk={this.handleSubmit}
                            onCancel={this.handleCancel}
                            footer={[
                                <Button type="primary" onClick={this.handleCancel}>取消</Button>,
                                <Button type="primary" onClick={this.handleSubmit} loading={loadingFlag}>提交</Button>
                            ]}
                        >
                            <Spin tip="正在提交..." spinning={!!loadingFlag}>
                                <Form onSubmit={this.handleSubmit}>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="类型名称"
                                    >
                                        {getFieldDecorator('typeName', {
                                            rules: [
                                                { required: true, message: '请输入类型名称', whitespace: true },
                                                { validator: this.handleConfirmtitle }
                                            ]
                                        })(
                                            <Input placeholder="请输入类型名称" disabled={loadingFlag}/>
                                        )}
                                    </Form.Item>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="类型说明"
                                    >
                                        {getFieldDecorator('typeContent', {
                                            rules: [
                                                { required: true, message: '请输入类型说明', whitespace: true },
                                                { validator: this.handleConfirmtitle }
                                            ]
                                        })(
                                            <Input.TextArea rows={4} placeholder="请输入类型说明" disabled={loadingFlag}/>
                                        )}
                                    </Form.Item>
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