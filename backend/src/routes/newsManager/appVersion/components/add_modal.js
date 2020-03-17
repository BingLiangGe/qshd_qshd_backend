import React, { Component } from 'react'
import { Form, Input, Modal, Upload, Progress, Button, Radio } from 'antd'
import { connect } from 'dva'
import axios from "axios"

const FormItem = Form.Item
const TextArea = Input.TextArea
const RadioGroup = Radio.Group
const CancelToken = axios.CancelToken
const source = CancelToken.source()


const styles = {
    progressContainer: {
        position: "absolute",
        left: "50%",
        top: "50%",
        padding: "40px",
        transform: "translate(-50%,-50%)",
        backgroundColor: "rgba(0,0,0,0.3)",
        zIndex: "1000",
        borderRadius: "10px"
    }
}

@Form.create()
export default class AddModal extends Component {

    state = {
        file: '',
        percent: 0,
        progressStatus: ""
    }

    componentWillReceiveProps(nextProps) {
        if (!nextProps.appVersion.addVisible && this.props.appVersion.addVisible) {
            this.props.form.resetFields()
            this.setState({
                file: '',
                percent: 0
            })
            this.upload.setState({
                fileList: []
            })
        }
    }

    //
    // componentDidMount() {
    //     let timer = setInterval(() => {
    //         const { percent } = this.state
    //         let newPercent = percent
    //         newPercent += 10
    //         console.log(newPercent)
    //         if (newPercent <= 100) {
    //             this.setState({
    //                 percent: newPercent
    //             })
    //         } else {
    //             clearInterval(timer)
    //         }
    //
    //     }, 1000)
    // }

    componentWillUnmount() {
        source.cancel("取消上传")
        source.token = null
    }

    onCancel = () => {
        const { loading } = this.props
        // const loadingFlag = loading.effects["appVersion/create"]
        // !loadingFlag && this.props.dispatch({
        //     type: 'appVersion/set',
        //     addVisible: false
        // })
        source.cancel("取消上传")
        source.token = null
        this.props.dispatch({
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
            this.setState({
                progressStatus: "active"
            })
            new Promise((resolve, reject) => {
                dispatch({
                    type: 'appVersion/create',
                    payload: values,
                    resolve,
                    onUploadProgress: (progressEvent) => {
                        if (progressEvent && progressEvent.lengthComputable) {
                            let percent = Math.floor((progressEvent.loaded / progressEvent.total) * 100)
                            if (percent >= 99) {
                                percent = 99.99
                            }
                            this.setState({
                                percent
                            })
                        }
                    },
                    cancelToken: source.token
                })
            }).then(res => {
                let progressStatus = "exception"
                if (res) {
                    progressStatus = "success"
                }
                this.setState({
                    progressStatus: progressStatus
                })
                setTimeout(() => {
                    this.setState({
                        percent: 0
                    })
                }, 500)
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
        const { percent, progressStatus } = this.state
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
                        })(<Input disabled={loadingFlag}/>)}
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
                                disabled={loadingFlag}
                                onRemove={() => !loadingFlag}
                            >
                                {!this.state.file && <Button icon="upload">选择文件</Button>}
                            </Upload>
                        )}
                    </FormItem>
                    {
                        percent ?
                            <div style={styles.progressContainer}>
                                <Progress type="circle" percent={percent} status={progressStatus}/>
                            </div>
                            : null
                    }
                    <FormItem label="更新说明" {...FormItemCol}>
                        {getFieldDecorator('description', {
                            rules: [
                                {
                                    required: true,
                                    message: '请输入更新说明'
                                }
                            ]
                        })(<TextArea style={{ resize: 'none' }} disabled={loadingFlag} rows={4}/>)}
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
                            <RadioGroup disabled={loadingFlag}>
                                <Radio value={true}>强制</Radio>
                                <Radio value={false}>不强制</Radio>
                            </RadioGroup>
                        )}
                    </FormItem>
                    {/*<input style={{ display: 'none' }} type="file" onChange={this.inputChange}*/}
                    {/*       ref={n => this.input = n}/>*/}
                </Form>
            </Modal>
        )
    }
}
