import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, DatePicker, Select, Button, Row, Col, Radio, Tooltip, Icon } from 'antd'

const { RangePicker } = DatePicker
import moment from 'moment'
import 'moment/locale/zh-cn'

moment.locale('zh-cn')

const FormItem = Form.Item

const styles = {
    input: {
        marginBottom: '10px'
    }
}

const dateFormat = 'YYYY-MM-DD HH:mm:ss'

const formItemLayout = {
    labelCol: {
        span: 6
    },
    wrapperCol: {
        span: 14
    },
    style: styles.input
}

export const rebateNumberMsg = [
    { name: "首次返利", value: 1 },
    { name: "二次返利", value: 2 },
    { name: "三次返利", value: 3 },
    { name: "四次返利", value: 4 },
    { name: "五次返利", value: 5 },
    { name: "六次返利", value: 6 }
]

@Form.create()
class MyModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            fullNumber: null,
            fullPersonRebate: null
        }
    }

    numberValidator = (rule, value, callback) => {
        const { dispatch, form: { getFieldValue, setFields } } = this.props
        if (value) value = String(value).replace(/[^0-9]/g, "")
        value = value.substr(0, 9)
        let params = { [rule.field]: value }
        this.props.form.setFieldsValue(params)
        value && dispatch({
            type: "order/getMobileAndNickname",
            payload: value
        })
        callback()
    }

    barcodeValidator = (rule, value, callback) => {
        const { currentItem, form: { getFieldValue, setFields } } = this.props
        if (value) value = String(value).replace(/[^0-9a-zA-Z]/g, "")
        if (!/^[A-Za-z0-9]{15,30}$/.test(value)) {
            callback("电池条码格式只能是15-30位数字或英文字母")
            return
        }
        let params = { [rule.field]: value }
        this.props.form.setFieldsValue(params)
        callback()
    }

    testInt = (e) => {
        let value = e.target.value
        if (value) value = String(value).replace(/[\D.]/g, "")
        if (value && Number(value) > 1000) {
            value = "1000"
        }
        if (value !== "" && value < 1) {
            value = "1"
        }
        this.setState({ fullNumber: value })
    }

    testFloat = (e) => {
        const { form: { setFields } } = this.props
        let value = e.target.value
        // if (value) value = String(value).replace(/[^0-9.]/g, "")

        if (value && Number(value) > 1000) {
            value = "1000"
        }
        // if (!value) {
        //     value = ""
        // }
        let fullNumber = null
        if (!/^[1-9]+\d*(\.\d{1,2})?$|^0\.([1-9]|\d[1-9])$/g.test(value)) {
            fullNumber = {
                value: "",
                errors: [new Error("返利金额格式要求: 只能输入大于0的正整数或者两位小数")]
            }
        } else {
            fullNumber = {
                value: value,
                errors: null
            }
        }
        setFields({
            fullNumber
        })
        this.setState({ fullPersonRebate: value })
    }

    okHandler = () => {
        const { onOk, form: { setFields } } = this.props
        const { fullNumber, fullPersonRebate } = this.state
        this.props.form.validateFields((err, values) => {
            let errFlag = false
            if (err) {
                errFlag = true
            }
            if (errFlag) return
            onOk(values)
        })
    }

    disabledDate = (current) => {
        // Can not select days before today and today
        return current && current < moment().startOf('day').subtract(0, 'days')
    }

    render() {
        const { loading, visible, onOk, handleCancel, order: { citys, mobileAndNickname }, form: { getFieldDecorator, getFieldValue } } = this.props
        const loadingFlag = loading.effects[`order/addOrderBase`]
        return (
            <Modal
                title={'手动换电'}
                visible={visible}
                maskClosable={false}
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
                        label="操作"
                    >
                        {
                            getFieldDecorator('type', {
                                initialValue: 1,
                                rules: [
                                    { required: true, message: "请选择操作" }
                                ]
                            })(
                                <Radio.Group disabled={loadingFlag}>
                                    <Radio value={1}>换</Radio>
                                    <Radio value={0}>借</Radio>
                                    <Radio value={2}>还</Radio>
                                </Radio.Group>
                            )
                        }
                    </FormItem>
                    {
                        getFieldValue("type") === 0 ?
                            <FormItem
                                {...formItemLayout}
                                label="地区"
                            >
                                {
                                    getFieldDecorator('city', {
                                        rules: [
                                            { required: true, message: "请选择地区" }
                                        ]
                                    })(
                                        <Radio.Group disabled={loadingFlag}>
                                            {
                                                citys.map(item => <Radio value={item}>{item}</Radio>)
                                            }
                                        </Radio.Group>
                                    )
                                }
                            </FormItem>
                            : null
                    }
                    {
                        getFieldValue("type") === 1 || getFieldValue("type") === 2 ?
                            <FormItem
                                {...formItemLayout}
                                label="归还条码"
                            >
                                {
                                    getFieldDecorator('returnBarSn', {
                                        rules: [
                                            { required: true, message: "数字和英文字母, 位数15-30位", whitespace: true, max: 30 },
                                            { validator: this.barcodeValidator }
                                        ]
                                    })(<Input style={styles.inputCss} placeholder="数字和英文字母, 位数最多30位"
                                              disabled={loadingFlag} disabled={loadingFlag}/>)
                                }
                            </FormItem>
                            : null
                    }
                    {
                        getFieldValue("type") === 1 || getFieldValue("type") === 0 ?
                            <FormItem
                                {...formItemLayout}
                                label="出借条码"
                            >
                                {
                                    getFieldDecorator('borrowBarSn', {
                                        rules: [
                                            { required: true, message: "数字和英文字母, 位数15-30位", whitespace: true, max: 30 },
                                            { validator: this.barcodeValidator }
                                        ]
                                    })(<Input style={styles.inputCss} placeholder="数字和英文字母, 位数15-30位"
                                              disabled={loadingFlag} disabled={loadingFlag}/>)
                                }
                            </FormItem>
                            : null
                    }
                    <FormItem
                        {...formItemLayout}
                        label="用户ID"
                    >
                        {
                            getFieldDecorator('userId', {
                                rules: [
                                    { required: true, message: "请输入用户ID, 长度最长9位", whitespace: true, max: 9 },
                                    { validator: this.numberValidator }
                                ]
                            })(<Input style={styles.inputCss} placeholder="请输入用户ID, 长度最长9位"
                                      disabled={loadingFlag} disabled={loadingFlag}/>)
                        }
                    </FormItem>
                    {
                        mobileAndNickname && mobileAndNickname.mobile ?
                            <FormItem
                                {...formItemLayout}
                                label="用户手机"
                            >
                                <div>{mobileAndNickname.mobile}</div>
                            </FormItem>
                            : null
                    }
                    {
                        mobileAndNickname && mobileAndNickname.nickname ?
                            <FormItem
                                {...formItemLayout}
                                label="用户昵称"
                            >
                                <div>{mobileAndNickname.nickname}</div>
                            </FormItem>
                            : null
                    }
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
