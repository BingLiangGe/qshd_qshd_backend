import React, { Component } from 'react'
import { Form, Input, Modal, Upload, Icon, Button } from 'antd'
import _ from "lodash"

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
        multipartfile: '',
        fileList: [] // 预览图片
    }

    componentWillReceiveProps(nextProps) {
        const currentItem = nextProps.dataObj.siteImgsCurrentItem
        if (!currentItem && this.props.dataObj.siteImgsCurrentItem) {
            this.props.form.resetFields()
            this.setState({
                multipartfile: ''
            })
            this.upload.setState({
                fileList: []
            })
        }
    }

    componentDidMount() {
        const currentItem = this.props.dataObj.siteImgsCurrentItem
        if (currentItem.id) {
            const { form: { setFieldsValue } } = this.props
            setFieldsValue({
                imgName: currentItem.imgName,
                multipartfile: null,
                describe: currentItem.describe
            })
            this.setState({
                fileList: [{
                    uid: currentItem.id,
                    name: currentItem.imgName,
                    status: 'done',
                    url: currentItem.url
                }]
            })
        }
    }

    onOk = () => {
        const { dispatch, form: { validateFieldsAndScroll }, onOk } = this.props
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

    getBase64 = (img, callback) => {
        const reader = new FileReader()
        reader.addEventListener('load', () => callback(reader.result))
        reader.readAsDataURL(img)
    }

    fileChange = async ({ file, fileList }) => {
        this.setState({
            fileList: [file]
        })
        file.status = 'done'
        await this.setState({
            multipartfile: fileList.length ? file : ''
        })
        await this.props.form.setFieldsValue({
            multipartfile: fileList.length ? file.originFileObj : ''
        })
    }

    render() {
        const { form: { getFieldDecorator }, dataObj, hideModal, loadingFlag, title } = this.props
        const { siteImgsCurrentItem } = dataObj
        const { fileList } = this.state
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
                maskClosable={false}
            >
                <Form>
                    <FormItem label="图片名称" {...FormItemCol} style={styles.formItemCss}>
                        {getFieldDecorator('imgName', {
                            rules: [
                                {
                                    required: true,
                                    message: '请输入图片名称'
                                }
                            ]
                        })(<Input/>)}
                    </FormItem>
                    <FormItem label="图片" {...FormItemCol} style={styles.formItemCss}>
                        {getFieldDecorator('multipartfile', {
                            rules: [
                                {
                                    required: !siteImgsCurrentItem.id,
                                    message: '请选择图片'
                                }
                            ]
                        })(
                            <Upload
                                ref={node => this.upload = node}
                                listType="picture"
                                customRequest={this.selApk}
                                onChange={this.fileChange}
                                accept=".png"
                                fileList={fileList}
                                onRemove={false}
                            >
                                <div>
                                    <Button icon="upload">选择文件</Button>
                                </div>
                                {/*{*/}
                                {/*    imageUrl && <img src={imageUrl} alt="avatar" style={{ width: '100%' }}/>*/}
                                {/*}*/}
                            </Upload>
                        )}
                    </FormItem>
                    <FormItem label="说明" {...FormItemCol} style={styles.formItemCss}>
                        {getFieldDecorator('describe', {
                            rules: [
                                {
                                    message: '请输入说明'
                                }
                            ]
                        })(<TextArea style={{ resize: 'none' }} rows={4}/>)}
                    </FormItem>
                    {/*<input style={{ display: 'none' }} type="file" onChange={this.inputChange}*/}
                    {/*       ref={n => this.input = n}/>*/}
                </Form>
            </Modal>
        )
    }
}
