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
        if (data) {
            let obj = {
                cycle: data.cycle !== null ? data.cycle : "",
                frequency: data.frequency !== null ? String(data.frequency) : null,
                score: data.score !== null ? String(data.score) : null
            }
            setFieldsValue(obj)
        }
    }


    IntValidator = (rule, value, callback) => {
        if (value) value = String(value).replace(/[\D.]/g, "")
        if (value && Number(value) > 10000) {
            value = "10000"
        }
        if (parseInt(value) < 0 || parseInt(value) === 0) {
            value = "0"
        }
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    okHandler = () => {
        const { onOk, data } = this.props
        this.props.form.validateFields((err, values) => {
            if (err) {
                return
            }
            values = { ...values, id: data.id }
            onOk(values)
        })
    }

    render() {
        const { data, handleCancel, loading, integralStrategy, form: { getFieldDecorator } } = this.props
        const loadingFlag = loading.effects[`integralStrategy/editItem`]
        return (
            <Modal
                title={'编辑积分策略'}
                visible={data}
                onOk={this.okHandler}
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
                        label="策略周期"
                    >
                        {
                            getFieldDecorator('cycle', {
                                rules: [
                                    { required: true, message: "请选择策略周期" }
                                ]
                            })(
                                <Radio.Group>
                                    <Radio value={1}>一次</Radio>
                                    <Radio value={2}>每天</Radio>
                                    <Radio value={3}>无限</Radio>
                                </Radio.Group>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="奖励次数"
                    >
                        {
                            getFieldDecorator('frequency', {
                                rules: [
                                    { required: true, message: "请选择奖励次数", whitespace: true },
                                    { validator: this.IntValidator }
                                ]
                            })(
                                <Input placeholder="请选择奖励次数"/>
                            )
                        }
                    </FormItem>

                    <FormItem
                        {...formItemLayout}
                        label="积分数量"
                    >
                        {
                            getFieldDecorator('score', {
                                rules: [
                                    { required: true, message: "请选择积分数量", whitespace: true },
                                    { validator: this.IntValidator }
                                ]
                            })(
                                <Input placeholder="请选择积分数量"/>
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
