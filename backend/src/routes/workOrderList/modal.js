import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Button, Row, Col, Radio, TreeSelect, Select } from 'antd'
import CustomTreeSelectAll from "@/components/CustomTreeSelectAll"

const RadioGroup = Radio.Group
const FormItem = Form.Item
const Search = Input.Search

const styles = {
    input: {
        marginBottom: '10px'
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

export const powerOptions = [
    { name: "查看所有", value: 0 },
    { name: "查看本部门", value: 1 }
]

@Form.create()
class MyModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            personnelLabel: undefined
        }
    }

    componentDidMount() {
        const { data } = this.props
        const { form: { setFieldsValue } } = this.props
        if (data && data.id) {
            let obj = {
                title: data.id.title !== null ? String(data.id.title) : "",
                pid: data.id.pid || undefined,
                dCopyGive: data.id.dCopyGive ? data.id.dCopyGive.split(",").map(Number) : undefined,
                power: data.id.power || 0
            }
            setFieldsValue(obj)
        }
    }

    okHandler = () => {
        const { onOk, data, form: { validateFields, setFields } } = this.props
        const { personnelLabel } = this.state
        validateFields((err, values) => {
            if (err) {
                return
            }
            if (data.id) {
                values = { ...values, id: data.id.id }
            }

            values.dCopyGive = values.dCopyGive ? values.dCopyGive.toString() : values.dCopyGive

            if (personnelLabel) {
                values.copyGiveName = personnelLabel
            }
            onOk(values)
        })
    }

    changeTreeSelectValue = (key, val, field, label) => {
        const { dispatch, form: { setFieldsValue } } = this.props
        dispatch({
            type: "sysUser/set",
            payload: {
                [key]: val
            }
        })
        setFieldsValue({ [field]: val })
        if (label) {
            this.setState({
                personnelLabel: label ? label.toString() : undefined
            })
        }
    }

    render() {
        const {
            data, handleCancel, loading, workOrderList, treeData, userRelationData: { typeList },
            treeDataPersonnel, departmentId, personnelId,
            form: { getFieldDecorator, getFieldValue }
        } = this.props
        const flag = data.id
        const loadingFlag = loading.effects[`workOrderList/${flag ? "update" : "add"}`]

        return (
            <Modal
                width="80%"
                style={{ top: "10%", height: "80%", borderRadius: "4px" }}
                keyboard={false}
                title={`${flag ? "编辑" : "创建"}工单`}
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
                        label="工单标题"
                    >
                        {
                            getFieldDecorator('title', {
                                rules: [
                                    { required: true, message: "请填写工单标题, 位数最多32位", whitespace: true, max: 32 }
                                ]
                            })(<Input style={styles.inputCss} placeholder="请填写工单标题" disabled={loadingFlag}/>)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="工单描述"
                    >
                        {
                            getFieldDecorator('docDescribe', {
                                rules: [
                                    { required: true, message: "请填写工单描述, 位数最多32位", whitespace: true, max: 32 }
                                ]
                            })(<Input style={styles.inputCss} placeholder="请填写工单描述" disabled={loadingFlag}/>)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="所属工单类型"
                    >
                        {
                            getFieldDecorator('docTypeId', {
                                initialValue: "",
                                rules: [
                                    { required: true, message: "请选择所属工单类型" }
                                ]
                            })(
                                <Select>
                                    {(typeList || []).map(o =>
                                        <Option
                                            value={o.value}
                                            className="overflow_1"
                                            title={o.name}
                                        >{o.name}</Option>)}
                                </Select>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="订单相关"
                    >
                        {
                            getFieldDecorator('orderNo', {
                                rules: [
                                    { required: true, message: "请填写订单编号", whitespace: true, max: 32 }
                                    // { validator: this.orderNoValidator }
                                ]
                            })(
                                <Row gutter={16}>
                                    <Col span={12}>
                                        <Row gutter={16}>
                                            <Col span={5}>订单编号</Col>
                                            <Col span={19}>
                                                <Search
                                                    disabled={loadingFlag}
                                                    placeholder="请填写订单编号"
                                                    onSearch={value => console.log(value)}
                                                />
                                            </Col>
                                        </Row>
                                    </Col>
                                    <Col span={12}>
                                        <Input disabled={true}/>
                                    </Col>
                                </Row>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="上级部门"
                    >
                        {
                            getFieldDecorator('pid', {
                                rules: [
                                    {
                                        required: true,
                                        message: '请选择上级部门!'
                                    }
                                ]
                            })(
                                <CustomTreeSelectAll
                                    onChange={(val) => this.changeTreeSelectValue("departmentId", val, "pid")}
                                    treeData={treeData}
                                    value={departmentId}
                                />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="工单抄送人"
                    >
                        {
                            getFieldDecorator('dCopyGive', {
                                // rules: [
                                //     {
                                //         message: '请选择工单抄送人!'
                                //     }
                                // ]
                            })(
                                <CustomTreeSelectAll
                                    onChange={(val, label) => this.changeTreeSelectValue("personnelId", val, "dCopyGive", label)}
                                    treeData={treeDataPersonnel}
                                    value={personnelId}
                                    treeCheckable={true}
                                />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="工单查看范围"
                    >
                        {
                            getFieldDecorator('power', {
                                initialValue: 0,
                                rules: [
                                    {
                                        required: true,
                                        message: '请选择工单查看范围!'
                                    }
                                ]
                            })(
                                <RadioGroup>
                                    {powerOptions.map(i => (<Radio value={i.value}>{i.name}</Radio>))}
                                </RadioGroup>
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
