import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Button, Switch, Radio } from 'antd'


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
                name: data.id.name !== null ? String(data.id.name) : "",
                status: data.id.status === 1 ? true : false,
                productType: data.id.productType
            }
            setFieldsValue(obj)
        }
    }

    okHandler = () => {
        const { onOk, data, form: { validateFields, setFields } } = this.props
        validateFields((err, values) => {
            if (err) {
                return
            }
            if (data.id) {
                values = { ...values, id: data.id.id }
            }

            values.status = values.status ? 1 : 0

            onOk(values)
        })
    }

    render() {
        const { data, handleCancel, loading, workOrderType, form: { getFieldDecorator, getFieldValue } } = this.props
        const flag = data.id
        const loadingFlag = loading.effects[`workOrderType/${flag ? "update" : "add"}`]
        return (
            <Modal
                title={`${flag ? "编辑" : "添加"}工单类型`}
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
                        label="工单类型名称"
                    >
                        {
                            getFieldDecorator('name', {
                                rules: [
                                    { required: true, message: "请填写工单类型名称, 位数最多32位", whitespace: true, max: 32 }
                                ]
                            })(<Input style={styles.inputCss} placeholder="请填写工单类型名称" disabled={loadingFlag}/>)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="启用工单类型"
                    >
                        {
                            getFieldDecorator('status')(
                                <Switch checkedChildren="开" unCheckedChildren="关" disabled={loadingFlag}
                                        checked={getFieldValue("status")}/>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="所属产品类型"
                    >
                        {
                            getFieldDecorator('productType', {
                                rules: [
                                    { required: true, message: "请选择所属产品类型" }
                                ]
                            })(
                                <Radio.Group disabled={loadingFlag}>
                                    <Radio value={0}>柜子</Radio>
                                    <Radio value={1}>电池</Radio>
                                    <Radio value={2}>订单</Radio>
                                </Radio.Group>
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
