import React, { Component } from 'react'
import { Form, Input, Modal, Upload, Icon, Button, Radio } from 'antd'
import { connect } from 'dva'

const FormItem = Form.Item
const TextArea = Input.TextArea
const RadioGroup = Radio.Group

@connect(
    ({ appVersion, loading }) => ({ appVersion, loading })
)
@Form.create()
export default class AddModal extends Component {

    state = {
        file: ''
    }

    componentWillReceiveProps(nextProps) {
        if (!nextProps.appVersion.addVisible && this.props.appVersion.addVisible) {
            this.props.form.resetFields()
            this.setState({
                file: ''
            })
            this.upload.setState({
                fileList: []
            })
        }
    }

    onCancel = () => {
        const { loading } = this.props
        const loadingFlag = loading.effects["appVersion/create"]
        !loadingFlag && this.props.dispatch({
            type: 'appVersion/set',
            addVisible: false
        })
    }

    onOk = () => {
        const { dispatch, form: { validateFieldsAndScroll } } = this.props
        validateFieldsAndScroll((err, values) => {
            if (err) {
                return
            }
            dispatch({
                type: 'appVersion/create',
                payload: values
            })
        })
    }

    // 选择文件
    selApk = ({ onSuccess }) => {
        onSuccess()
    }

    fileChange = async ({ file, fileList }) => {
        file.status = 'done'
        await this.setState({
            file: fileList.length ? file : ''
        })
        await this.props.form.setFieldsValue({
            file: fileList.length ? file.originFileObj : ''
        })
    }

    render() {
        const { form: { getFieldDecorator }, appVersion, loading } = this.props
        const FormItemCol = {
            labelCol: {
                span: 6
            },
            wrapperCol: {
                span: 15
            }
        }
        const loadingFlag = loading.effects["appVersion/create"]

        return (
            <Modal
                title="添加版本"
                visible={appVersion.addVisible}
                maskClosable={false}
                onOk={this.onOk}
                onCancel={this.onCancel}
                confirmLoading={loadingFlag}
            >
                <Form>
                    <FormItem label="APP版本号" {...FormItemCol}>
                        {getFieldDecorator('version', {
                            rules: [
                                {
                                    required: true,
                                    message: '请输入APP版本号'
                                }
                            ]
                        })(<Input/>)}
                    </FormItem>
                    <FormItem label="APP安装包" {...FormItemCol}>
                        {getFieldDecorator('file', {
                            rules: [
                                {
                                    required: true,
                                    message: '请选择APP安装包'
                                }
                            ]
                        })(
                            <Upload
                                ref={node => this.upload = node}
                                listType="text"
                                customRequest={this.selApk}
                                onChange={this.fileChange}
                            >
                                {!this.state.file && <Button icon="upload">选择文件</Button>}
                            </Upload>
                        )}
                    </FormItem>
                    <FormItem label="更新说明" {...FormItemCol}>
                        {getFieldDecorator('description', {
                            rules: [
                                {
                                    required: true,
                                    message: '请输入更新说明'
                                }
                            ]
                        })(<TextArea style={{ resize: 'none' }} rows={4}/>)}
                    </FormItem>
                    <FormItem label="是否强制" {...FormItemCol}>
                        {getFieldDecorator('compulsory', {
                            initialValue: true,
                            rules: [
                                {
                                    required: true,
                                    message: '请输入更新说明'
                                }
                            ]
                        })(
                            <RadioGroup>
                                <Radio value={true}>强制</Radio>
                                <Radio value={false}>不强制</Radio>
                            </RadioGroup>
                        )}
                    </FormItem>
                    <input style={{ display: 'none' }} type="file" onChange={this.inputChange}
                           ref={n => this.input = n}/>
                </Form>
            </Modal>
        )
    }
}
