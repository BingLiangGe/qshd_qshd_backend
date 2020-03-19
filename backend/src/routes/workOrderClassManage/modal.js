import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Button, Switch, Radio, TreeSelect } from 'antd'
import CustomTreeSelectAll from "@/components/CustomTreeSelectAll"
import { ergodicArray } from "@/utils/util"
import _ from "lodash"

const RadioGroup = Radio.Group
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
                dName: data.id.dName !== null ? String(data.id.dName) : "",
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
        // dispatch({
        //     type: "sysUser/set",
        //     payload: {
        //         [key]: val
        //     }
        // })
        setFieldsValue({ [field]: val })
        if (label) {
            this.setState({
                personnelLabel: label ? label.toString() : undefined
            })
        }
    }

    render() {
        const { data, handleCancel, loading, workOrderClassManage, treeData, treeDataPersonnel, departmentId, personnelId, form: { getFieldDecorator, getFieldValue } } = this.props
        const flag = data.id
        const loadingFlag = loading.effects[`workOrderClassManage/${flag ? "update" : "add"}`]

        return (
            <Modal
                title={`${flag ? "编辑" : "添加"}部门`}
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
                        label="部门名称"
                    >
                        {
                            getFieldDecorator('dName', {
                                rules: [
                                    { required: true, message: "请填写部门名称, 位数最多32位", whitespace: true, max: 32 }
                                ]
                            })(<Input style={styles.inputCss} placeholder="请填写部门名称" disabled={loadingFlag}/>)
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
                                    treeData={ergodicArray(_.cloneDeep(treeData), (obj) => {
                                        if (obj.flag === 2 || (flag && flag.id) === obj.value) {
                                            obj.disabled = true
                                        }
                                    })}
                                    // value={departmentId}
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
