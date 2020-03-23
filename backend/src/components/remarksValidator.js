import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Form, Input } from "antd"

const FormItem = Form.Item

const styles = {
    countsSpan: {
        position: "absolute",
        bottom: "0",
        transform: "translateX(20%)",
        color: "#999"
    }
}

/**
 * @param formItemLayout 基础配置参数 默认: {
    labelCol: { span: 6 },
    wrapperCol: { span: 14 },
    }
 * @param form form 必须的
 * @param required 输入框是否必填 默认: true
 * @param message 输入框是否必填 默认: "请输入信息"
 * @param label label标题 默认: "备注"
 * @param loadingFlag 是否禁用 默认: false
 * @param propsTotal 输入总数 默认: 120
 * @param name form.item组件的name 默认: "remarks"
 * @param inputCounts 编辑状态下输入的个数 默认: 0
 *
 */
class RemarksValidator extends Component {
    constructor(props) {
        super(props)
        this.state = {
            inputCounts: 0//内容输入个数

        }
    }


    componentDidMount() {
        const { inputCounts } = this.props
        this.setState({ inputCounts: (inputCounts && inputCounts.length) || 0 })
    }


    remarksValidator = (rule, value, callback) => {
        const { propsTotal, form: { setFieldsValue }, message, required } = this.props
        if (!value && required) {
            setFieldsValue({ [rule.field]: value })
            this.setState({ inputCounts: val ? val.length : 0 })
            callback(message)
            return
        }
        let val = value
        if (val) {
            val = value.replace(/(^\s*)|(\s*$)/g, "")
            if (val.length > propsTotal) {
                val = val.substr(0, propsTotal)
            }
        }
        setFieldsValue({ [rule.field]: val })
        this.setState({ inputCounts: val ? val.length : 0 })
        callback()
    }

    render() {
        const { formItemLayout, form: { getFieldDecorator, getFieldValue }, required, message, label, loadingFlag, propsTotal, name } = this.props
        const { inputCounts } = this.state

        return (
            <FormItem
                {...formItemLayout}
                label={label}
            >
                {
                    getFieldDecorator(name, {
                        rules: [
                            { required, message: "提示", whitespace: true },
                            { validator: this.remarksValidator }
                        ]
                    })(<Input.TextArea
                        placeholder={message}
                        disabled={loadingFlag}
                        autosize={{ minRows: 4, maxRows: 6 }}
                    />)
                }
                <span
                    style={styles.countsSpan}>{getFieldValue(name) ? getFieldValue(name).length : 0}/{propsTotal}</span>
            </FormItem>
        )
    }
}

RemarksValidator.propTypes = {
    formItemLayout: PropTypes.object,
    form: PropTypes.object.required,
    required: PropTypes.bool,
    message: PropTypes.string,
    label: PropTypes.string,
    loadingFlag: PropTypes.bool,
    propsTotal: PropTypes.number,
    name: PropTypes.string,
    inputCounts: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ])
}
RemarksValidator.defaultProps = {
    formItemLayout: {
        labelCol: { span: 6 },
        wrapperCol: { span: 14 }
    },
    form: PropTypes.object.required,
    required: true,
    message: "请填写信息",
    label: "备注",
    loadingFlag: false,
    propsTotal: 120,
    name: "remarks",
    inputCounts: 0
}

export default RemarksValidator