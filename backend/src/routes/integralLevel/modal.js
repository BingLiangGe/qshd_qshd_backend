import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Button, Radio } from 'antd'


const FormItem = Form.Item

const styles = {
    input: {
        marginBottom: '10px'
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
class MyModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    componentDidMount() {
        const { data } = this.props
        const { form: { setFieldsValue } } = this.props
        if (data && data.id) {
            let obj = {
                title: data.id.title !== null ? String(data.id.title) : "",
                minimum: data.id.minimum !== null ? String(data.id.minimum) : "",
                maximum: data.id.maximum !== null ? String(data.id.maximum) : "",
                level: data.id.level !== null ? String(data.id.level) : ""
            }
            setFieldsValue(obj)
        }
    }


    IntValidator = (rule, value, callback) => {
        const { form: { setFieldsValue, getFieldValue } } = this.props
        const minimumVal = parseInt(getFieldValue("minimum"))
        const flag = rule.field === "minimum" || (rule.field === "maximum" && minimumVal < 0)

        if (value) {
            if (flag) {
                if (!/^(0|[1-9][0-9]*|-[1-9][0-9]*)$/.test(value)) {
                    callback("只能是正负整数或者0")
                    return
                }
            } else {
                if (minimumVal >= 0) {
                    value = String(value).replace(/[\D]/g, "")
                }
            }
        }
        if (parseInt(value) <= 0) {
            if (minimumVal >= 0) {
                value = "0"
            }
        }
        if (parseInt(value) > 99999999) {
            value = "99999999"
        }
        setFieldsValue({ [rule.field]: value ? String(parseInt(value)) : value })
        callback()
    }

    IntNonzeroValidator = (rule, value, callback) => {
        if (value) value = String(value).replace(/[\D]/g, "")
        if (!value || parseInt(value) <= 0) {
            value = "0"
        }
        if (parseInt(value) > 1000) {
            value = "1000"
        }
        this.props.form.setFieldsValue({ [rule.field]: value ? String(parseInt(value)) : value })
        callback()
    }

    okHandler = () => {
        const { onOk, data, form: { validateFields, setFields } } = this.props
        validateFields((err, values) => {
            if (err) {
                return
            }
            if (parseInt(values.maximum) < parseInt(values.minimum)) {
                setFields({
                    minimum: {
                        value: values.minimum,
                        errors: [new Error('最小积分值不能大于最大积分值')]
                    },
                    maximum: {
                        value: values.maximum,
                        errors: [new Error('最小积分值不能大于最大积分值')]
                    }
                })
                return
            }
            if (data.id) {
                values = { ...values, id: data.id.id }
            }

            onOk(values)
        })
    }

    render() {
        const { data, handleCancel, loading, integralLevel, form: { getFieldDecorator, getFieldValue } } = this.props
        const flag = data.id
        const loadingFlag = loading.effects[`integralLevel/${flag ? "editItem" : "add"}`]
        return (
            <Modal
                title={`${flag ? "编辑" : "添加"}组头衔`}
                visible={data}
                onOk={this.okHandler}
                maskClosable={false}
                onCancel={() => {
                    handleCancel()
                }}
                footer={[
                    <Button key="back" onClick={() => {
                        handleCancel()
                    }}>取消</Button>,
                    <Button key="submit" type="primary" loading={loadingFlag} onClick={this.okHandler}>
                        提交
                    </Button>
                ]}
            >
                <Form horizontal onSubmit={this.okHandler}>
                    <FormItem
                        {...formItemLayout}
                        label="组头衔"
                    >
                        {
                            getFieldDecorator('title', {
                                rules: [
                                    { required: true, message: "请填写组头衔, 位数最多10位", whitespace: true, max: 10 }
                                ]
                            })(<Input style={styles.inputCss} placeholder="请填写组头衔" disabled={loadingFlag}/>)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="组级别"
                    >
                        {
                            getFieldDecorator('level', {
                                rules: [
                                    { required: true, message: "请输入组级别", whitespace: true },
                                    { validator: this.IntNonzeroValidator }
                                ]
                            })(
                                <Input placeholder="请输入组级别" disabled={loadingFlag}/>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="最小积分值"
                    >
                        {
                            getFieldDecorator('minimum', {
                                rules: [
                                    { required: true, message: "请输入最小积分值", whitespace: true },
                                    { validator: this.IntValidator }
                                ]
                            })(
                                <Input placeholder="请输入最小积分值" disabled={loadingFlag}/>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="最大积分值"
                    >
                        {
                            getFieldDecorator('maximum', {
                                rules: [
                                    { required: true, message: "请输入最大积分值", whitespace: true },
                                    { validator: this.IntValidator }
                                ]
                            })(
                                <Input placeholder="请输入最大积分值" disabled={loadingFlag}/>
                            )
                        }
                    </FormItem>
                </Form>
            </Modal>
        )
    }
}

MyModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func
}

export default MyModal
