import React, { Component } from 'react'
import { Form, Input, Modal, Upload, Icon, Button } from 'antd'

const FormItem = Form.Item
const TextArea = Input.TextArea

const styles = {
    formItemCss: {
        marginBottom: "10px"
    }
}


@Form.create()
export default class SiteImgsModal extends Component {

    state = {
        file: ''
    }

    componentWillReceiveProps(nextProps) {
        if (!nextProps.dataObj.siteImgsCurrentItem && this.props.dataObj.siteImgsCurrentItem) {
            this.props.form.resetFields()
            this.setState({
                file: ''
            })
            this.upload.setState({
                fileList: []
            })
        }
    }

    onOk = () => {
        const { dispatch, form: { validateFieldsAndScroll, onOk } } = this.props
        validateFieldsAndScroll((err, values) => {
            if (err) {
                return
            }
            onOk && onOk(values)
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
        const { form: { getFieldDecorator }, dataObj, hideModal, loadingFlag, title } = this.props
        const { siteImgsCurrentItem } = dataObj
        const FormItemCol = {
            labelCol: {
                span: 6
            },
            wrapperCol: {
                span: 15
            }
        }

        return (
            <Modal
                title={title}
                visible={siteImgsCurrentItem}
                confirmLoading={loadingFlag}
                onOk={this.onOk}
                onCancel={hideModal}
            >
                <Form>
                    <FormItem label="APP版本号" {...FormItemCol} style={styles.formItemCss}>
                        {getFieldDecorator('version', {
                            rules: [
                                {
                                    required: true,
                                    message: '请输入APP版本号'
                                }
                            ]
                        })(<Input/>)}
                    </FormItem>
                    <FormItem label="APP安装包" {...FormItemCol} style={styles.formItemCss}>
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
                    <FormItem label="更新说明" {...FormItemCol} style={styles.formItemCss}>
                        {getFieldDecorator('description', {
                            rules: [
                                {
                                    required: true,
                                    message: '请输入更新说明'
                                }
                            ]
                        })(<TextArea style={{ resize: 'none' }} rows={4}/>)}
                    </FormItem>
                    <input style={{ display: 'none' }} type="file" onChange={this.inputChange}
                           ref={n => this.input = n}/>
                </Form>
            </Modal>
        )
    }
}
