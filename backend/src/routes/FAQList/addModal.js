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
import api from '../../services/FAQList'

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
            inputCounts: 0,//内容输入个数
            questionTypeList: []
        }
    }
    componentDidMount() {
        api.listType().then(res => {
            if (res.code === '200') {
                this.setState({
                    questionTypeList: res.data
                })
            }
        })
    }
    showModal = () => {
        const { ctrlType, record } = this.props
        const { visible } = this.state
        this.setState({
            visible: true
        }, () => {
            if (ctrlType === 2 && this.state.visible) {
                this.props.form.setFieldsValue({
                    title: record.title,
                    content: record.content,
                    type: record.type,
                    isTop: record.isTop,
                    questionType: record.questionType ? record.questionType.split(',').map(i => +i) : []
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
            const questionType = fieldsValue.questionType.join(',')

            new Promise((resolve, reject) => {
                ctrlType === 1 ? dispatch({
                        type: "FAQList/updateFAQ",
                        payload: {
                            title: title,
                            content,
                            type,
                            isTop,
                            questionType
                        },
                        resolve
                    }) :
                    dispatch({
                        type: "FAQList/updateFAQ",
                        payload: {
                            id: this.props.record.id,
                            title: title,
                            content,
                            type,
                            isTop,
                            questionType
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
        let { inputCounts, visible, questionTypeList } = this.state
        const { ctrlType, loading, record } = this.props
        const { getFieldDecorator } = this.props.form
        const titleName = ctrlType === 2 ? "编辑" : "添加"
        const config = {
            rules: [{ type: 'object', required: true, message: '请选择时间!' }]
        }

        const content = record && record.content ? record.content : null

        const loadingFlag = loading.effects[`FAQList/${ctrlType === 2 ? "updateFAQ" : "updateFAQ"}`]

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
                                        label="标题"
                                    >
                                        {getFieldDecorator('title', {
                                            rules: [
                                                { required: true, message: '请输入标题', whitespace: true },
                                                { validator: this.handleConfirmtitle }
                                            ]
                                        })(
                                            <Input placeholder="请输入标题" disabled={loadingFlag}/>
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="分类"
                                    >
                                        {getFieldDecorator('type', {
                                            initialValue: "",
                                            rules: [{ required: true, message: '请选择分类' }]
                                        })(
                                            // <RadioGroup disabled={loadingFlag}>
                                            //     <Radio value={0}>过期后在小程序展示</Radio>
                                            //     <Radio value={1}>过期后不在小程序展示</Radio>
                                            // </RadioGroup>
                                            <Select disabled={loadingFlag}>
                                                {
                                                    typeList.map(item => <Option
                                                        value={item.value}>{item.name}</Option>)
                                                }
                                            </Select>
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="正文"
                                    >
                                        {getFieldDecorator('content', {
                                            rules: [
                                                { required: true, message: '请填写正文', whitespace: true }
                                                // { validator: this.handleConfirmcontent }
                                            ]
                                        })(
                                            <RichText
                                                changeInfo={this.changeInfo}
                                                placeholder="请输入正文"
                                                protocolInfo={content}
                                                contentStyle={{ width: "100%", height: "200px" }}
                                            />
                                        )}
                                        {/*<TextArea disabled={loadingFlag} autosize={{ minRows: 4 }} style={{ paddingBottom: "25px" }} placeholder="请输入公告内容" />*/}
                                        {/*<span style={styles.countsSpan}>{inputCounts}/200</span>*/}
                                    </Form.Item>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="问题类型"
                                    >
                                        {getFieldDecorator('questionType', {
                                            initialValue: [],
                                            rules: [{ required: true, message: '请选择问题类型' }]
                                        })(
                                            <Select disabled={loadingFlag} mode="multiple" placeholder='请选择问题类型'>
                                                {
                                                    questionTypeList.map(item => <Option key={item.id}
                                                        value={item.id}>{item.typeName}</Option>)
                                                }
                                            </Select>
                                        )}
                                    </Form.Item>
                                    <Form.Item
                                        {...formItemLayout}
                                        label="是否置顶"
                                    >
                                        {getFieldDecorator('isTop', {
                                            rules: [{ required: false, message: '请选择是否置顶' }],
                                            valuePropName: "checked"
                                        })(
                                            <Checkbox disabled={loadingFlag}>选中即为置顶</Checkbox>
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