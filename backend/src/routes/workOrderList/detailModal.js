import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Button, Switch, Radio, TreeSelect } from 'antd'
import CustomTreeSelectAll from "@/components/CustomTreeSelectAll"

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
class DetailModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        const { data, handleCancel, loading, workOrderList, treeData, treeDataPersonnel, departmentId, personnelId, form: { getFieldDecorator, getFieldValue } } = this.props
        const loadingFlag = loading.effects[`workOrderList/xxxxx`]

        return (
            <Modal
                width="80%"
                style={ { top: "10%", height: "80%", borderRadius: "4px" } }
                title="工单详情"
                visible={ data }
                onOk={ this.okHandler }
                maskClosable={ false }
                onCancel={ () => {
                    handleCancel()
                } }
                footer={ [
                    <Button key="back" onClick={ () => {
                        handleCancel()
                    } }>取消</Button>,
                    <Button key="submit" type="primary" loading={ loadingFlag } onClick={ this.okHandler }>
                        提交
                    </Button>
                ] }
            >
                <div>11111111</div>

                {/*<Form horizontal onSubmit={this.okHandler}>*/ }
                {/*    <FormItem*/ }
                {/*        {...formItemLayout}*/ }
                {/*        label="部门名称"*/ }
                {/*    >*/ }
                {/*        {*/ }
                {/*            getFieldDecorator('dName', {*/ }
                {/*                rules: [*/ }
                {/*                    { required: true, message: "请填写部门名称, 位数最多32位", whitespace: true, max: 32 }*/ }
                {/*                ]*/ }
                {/*            })(<Input style={styles.inputCss} placeholder="请填写部门名称" disabled={loadingFlag}/>)*/ }
                {/*        }*/ }
                {/*    </FormItem>*/ }
                {/*    <FormItem*/ }
                {/*        {...formItemLayout}*/ }
                {/*        label="上级部门"*/ }
                {/*    >*/ }
                {/*        {*/ }
                {/*            getFieldDecorator('pid', {*/ }
                {/*                rules: [*/ }
                {/*                    {*/ }
                {/*                        required: true,*/ }
                {/*                        message: '请选择上级部门!'*/ }
                {/*                    }*/ }
                {/*                ]*/ }
                {/*            })(*/ }
                {/*                <CustomTreeSelectAll*/ }
                {/*                    onChange={(val) => this.changeTreeSelectValue("departmentId", val, "pid")}*/ }
                {/*                    treeData={treeData}*/ }
                {/*                    value={departmentId}*/ }
                {/*                />*/ }
                {/*            )*/ }
                {/*        }*/ }
                {/*    </FormItem>*/ }
                {/*    <FormItem*/ }
                {/*        {...formItemLayout}*/ }
                {/*        label="工单抄送人"*/ }
                {/*    >*/ }
                {/*        {*/ }
                {/*            getFieldDecorator('dCopyGive', {*/ }
                {/*                // rules: [*/ }
                {/*                //     {*/ }
                {/*                //         message: '请选择工单抄送人!'*/ }
                {/*                //     }*/ }
                {/*                // ]*/ }
                {/*            })(*/ }
                {/*                <CustomTreeSelectAll*/ }
                {/*                    onChange={(val, label) => this.changeTreeSelectValue("personnelId", val, "dCopyGive", label)}*/ }
                {/*                    treeData={treeDataPersonnel}*/ }
                {/*                    value={personnelId}*/ }
                {/*                    treeCheckable={true}*/ }
                {/*                />*/ }
                {/*            )*/ }
                {/*        }*/ }
                {/*    </FormItem>*/ }
                {/*    <FormItem*/ }
                {/*        {...formItemLayout}*/ }
                {/*        label="工单查看范围"*/ }
                {/*    >*/ }
                {/*        {*/ }
                {/*            getFieldDecorator('power', {*/ }
                {/*                initialValue: 0,*/ }
                {/*                rules: [*/ }
                {/*                    {*/ }
                {/*                        required: true,*/ }
                {/*                        message: '请选择工单查看范围!'*/ }
                {/*                    }*/ }
                {/*                ]*/ }
                {/*            })(*/ }
                {/*                <RadioGroup>*/ }
                {/*                    {powerOptions.map(i => (<Radio value={i.value}>{i.name}</Radio>))}*/ }
                {/*                </RadioGroup>*/ }
                {/*            )*/ }
                {/*        }*/ }
                {/*    </FormItem>*/ }
                {/*</Form>*/ }
            </Modal>
        )
    }
}

DetailModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func
}

export default DetailModal
