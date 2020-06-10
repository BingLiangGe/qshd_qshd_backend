import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Tooltip, Icon, Select, Upload, Button, message, Spin } from 'antd'
import { connect } from 'dva'
import RichText from "../../components/richText"


const FormItem = Form.Item

const styles = {
    input: {
        marginBottom: '0'
    }
}

const formItemLayout = {
    labelCol: {
        span: 6
    },
    wrapperCol: {
        span: 14
    },
    style: styles.input
}

@Form.create()
class ProtocolModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            name: '',
            error: '',
            fileList: null
        }
    }

    componentDidMount = () => {
        const { data: { protocolName, protocolNumber, protocolType, protocolInfo }, form: { setFieldsValue } } = this.props
        setFieldsValue({
            protocolName,
            protocolNumber,
            protocolType: protocolType === "普通协议" ? "1" : "2",
            protocolInfo
        })
    }


    change = e => {
        const { list, data } = this.props
        const state = {
            name: e.target.value
        }
        state.error = list.find(t => t.name === state.name && t.id !== data.id) ? '产品品类已存在' : null
        state.error = !state.error && !state.name ? '请输入产品品类' : state.error
        state.error = !state.error && !/^[\u4e00-\u9fa5a-zA-Z0-9]{1,30}$/.test(state.name) ? '最多输入30个字符，只能输入中文、数字或英文字母' : state.error
        this.setState(state)
    }

    handleSubmit = e => {
        const { form: { validateFields }, dispatch } = this.props
        validateFields((err, values) => {
            console.log(values)
            if (err) {
                return
            }
            this.requestMsg(values)
            // dispatch({
            //     type: 'protocol/create',
            //     payload: { ...values }
            // });
        })
    }

    normFile = (e) => {
        if (Array.isArray(e)) {
            return e
        }
        return e && e.fileList
    }

    changeFile = file => {
        const { setFieldsValue } = this.props.form
        this.setState({
            fileList: file
        })
        setFieldsValue({ file })
    }

    clearFile = () => {
        const { setFieldsValue } = this.props.form
        this.setState({
            fileList: null
        })
        setFieldsValue({ file: undefined })
    }

    requestMsg = (values) => {
        const { dispatch, data } = this.props
        dispatch({
            type: `protocol/${!data.id ? "create" : "editor"}`,
            payload: {
                ...values, id: data.id
            }
        })
    }

    changeInfo = (protocolInfo) => {
        const { form: { setFieldsValue } } = this.props
        setFieldsValue({ protocolInfo })
    }

    render() {
        const { name, error } = this.state
        const { data, handleCancel, form: { getFieldDecorator }, loading } = this.props
        const visible = data
        const protocolInfo = data && data.protocolInfo ? data.protocolInfo : null
        const loadingShow = loading.effects[`protocol/${!data ? "create" : "editor"}`]
        return (
            <Modal
                title={'新增协议'}
                visible={visible}
                onOk={this.handleSubmit}
                maskClosable={false}
                width="80%"
                style={{ top: "10%", height: "80%", borderRadius: "4px" }}
                // bodyStyle={{ height: "500px" }}
                // confirmLoading={loadingShow}
                onCancel={() => {
                    this.setState({ name: '', error: '' })
                    handleCancel()
                }}
                footer={[
                    <Button key="back" disabled={loadingShow} onClick={() => {
                        this.setState({ name: '', error: '' })
                        handleCancel()
                    }}>取消</Button>,
                    <Button key="submit" type="primary" loading={loadingShow} onClick={this.handleSubmit}>
                        {loadingShow ? "提交中" : "提交"}
                    </Button>
                ]}
            >
                <Spin tip="正在提交..." spinning={!!loadingShow}>
                    <Form {...formItemLayout} layout="horizontal" style={{
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between"
                    }}>
                        <Form.Item
                            labelCol={{ span: 5 }}
                            wrapperCol={{ span: 19 }}
                            label={(
                                <span>
                                协议名称&nbsp;
                                    {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                            )}
                        >
                            {getFieldDecorator('protocolName', {
                                rules: [{ required: true, message: '请输入协议名称', whitespace: true }]
                            })(
                                <Input onPressEnter={this.handleSubmit} disabled={loadingShow}/>
                            )}
                        </Form.Item>
                        <Form.Item
                            labelCol={{ span: 5 }}
                            wrapperCol={{ span: 19 }}
                            label={(
                                <span>
                                协议编号&nbsp;
                                    {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                            )}
                        >
                            {getFieldDecorator('protocolNumber', {
                                rules: [{ required: true, message: '请输入协议编号', whitespace: true }]
                            })(
                                <Input onPressEnter={this.handleSubmit} disabled={loadingShow}/>
                            )}
                        </Form.Item>
                        <Form.Item
                            labelCol={{ span: 5 }}
                            wrapperCol={{ span: 19 }}
                            label={(
                                <span>
                                协议类型&nbsp;
                                    {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                            )}
                        >
                            {getFieldDecorator('protocolType', {
                                rules: [{ required: true, message: '请选择协议类型', whitespace: true }]
                            })(
                                <Select disabled={loadingShow}>
                                    <Option value="1">普通协议</Option>
                                    <Option value="2">主用户协议</Option>
                                    <Option value="3">租金协议</Option>
                                    <Option value="4">押金协议</Option>
                                </Select>
                            )}
                        </Form.Item>
                        <Form.Item
                            labelCol={{ span: 5 }}
                            wrapperCol={{ span: 19 }}
                            label={(
                                <span>
                                协议内容&nbsp;
                                    {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                            )}
                        >
                            {getFieldDecorator('protocolInfo', {
                                rules: [{ required: true, message: '请输入协议内容', whitespace: true }]
                            })(
                                <RichText changeInfo={this.changeInfo} protocolInfo={protocolInfo}/>
                            )}
                        </Form.Item>
                    </Form>
                </Spin>
            </Modal>
        )
    }
}

ProtocolModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func
}

export default ProtocolModal
