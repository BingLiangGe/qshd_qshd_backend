import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Select, Button, Checkbox, Row, Col } from 'antd'
import moment from 'moment'
import InputEnterTags from '../../components/InputEnterTags'
import 'moment/locale/zh-cn'
import { mobileExp } from '../../utils/regExp'

moment.locale('zh-cn')

const FormItem = Form.Item

const styles = {
    input: {
        marginBottom: '10px'
    },
    checkboxShow: {
        lineHeight: "15px",
        marginTop: "5px",
        color: "#999"
    }
}

const typeOptions = [
    { name: "选择类型", value: '' },
    { name: "硬件故障", value: 1 }
    // { name: "软件故障", value: 2 },
]

const levelOptions = [
    { name: "选择级别", value: '' },
    { name: "常规", value: 1 },
    { name: "低风险", value: 2 },
    { name: "高风险", value: 3 },
    { name: "事故", value: 4 }
]

const msgFormOptions = [
    { name: "全部", value: "" },
    { name: "短信", value: 1 },
    { name: "钉钉群", value: 2 }
]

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

@Form.create()
class MyModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            informUserMobileTags: null // 抄送人数组[]
        }
    }

    componentDidMount() {
        const { form: { setFieldsValue }, data } = this.props
        const msg = data.id
        if (msg) {
            const msgForm = typeof msg.msgForm === "string" ? msg.msgForm.split(",") : []
            setFieldsValue({
                warningName: msg.warningName,
                type: msg.type,
                level: msg.level,
                parameter: msg.parameter,
                // req: msg.req,
                value: String(msg.value),
                informUser: msg.informUser,
                informUserMobile: msg.informUserMobile,
                msgForm: msgForm.length ? msgForm : [],
                msgUrl: msg.msgUrl,
                lockout: msg.lockout ? true : false
            })
            const informUserMobileTags = msg.informUserMobile ? msg.informUserMobile.split(",") : []
            this.setState({ informUserMobileTags })
            if (this.InputTags) {
                this.InputTags.setState({ tags: informUserMobileTags })
            }
        }

    }

    FloatValidator = (rule, value, callback) => {
        const { data, form: { getFieldValue, setFieldsValue, setFields } } = this.props
        if (value) value = String(value).replace(/[^0-9.]/g, "")
        if (value && Number(value) > 70000) {
            value = "70000"
        }
        if (!/^[1-9]+\d*(\.\d{1,2})?$|^0\.([1-9]|\d[1-9])$/.test(value)) {
            callback("格式要求: 只能输入大于0的正整数或者两位小数")
            setFields({
                totalPrice: {
                    value: "",
                    errors: [new Error("请填写单人返利金额")]
                }
            })
            return
        }
        let params = { [rule.field]: value }
        setFieldsValue(params)
        callback()
    }

    okHandler = () => {
        const { onOk, form: { validateFields }, data } = this.props
        const { informUserMobileTags } = this.state
        validateFields((err, values) => {
            if (err) {
                return
            }
            let mobileStr = ""
            informUserMobileTags instanceof Array && informUserMobileTags.forEach((item, index) => {
                mobileStr += (index !== (informUserMobileTags.length - 1) || index === 0 ? item : `,${item}`)
            })
            values.informUserMobile = mobileStr
            if (data.id) values.id = data.id.id
            values.msgForm = values.msgForm.join()
            values.msgUrl = values.msgUrl || ""
            values.lockout = values.lockout ? 1 : 0
            onOk(values)
        })
    }

    disabledDate = (current) => {
        // Can not select days before today and today
        return current && current < moment().startOf('day').subtract(0, 'days')
    }

    disabledRangeTime = (_, type) => {
        const { form: { getFieldValue } } = this.props
        if (type === 'start') {
            const nowHours = moment().hours()
            const time = getFieldValue("time")
            if (time && time[0] && moment(time[0].format("YYYY-MM-DD")).valueOf() <= moment(moment().format("YYYY-MM-DD")).valueOf()) {
                return {
                    disabledHours: () => this.range(0, nowHours)
                }
            }
        }
    }

    range = (start, end) => {
        const result = []
        for (let i = start; i < end; i++) {
            result.push(i)
        }
        return result
    }

    onOpenChange = (status) => {
        const { form: { getFieldValue, setFields } } = this.props
        const time = getFieldValue("time")
        if (!status) {
            if (time && time[0] && (moment(time[0]).valueOf() + 170000) < moment().valueOf()) {
                setFields({
                    time: {
                        value: null,
                        errors: [new Error("开始时间不能小于当前时间")]
                    }
                })
            }
        } else {
            this.setState({ nowTime: moment().valueOf })
        }
    }
    mobileTagsReg = (tar) => {
        return tar.replace(/(^\s*)|(\s*$)|(^\;)/ig, "")
    }
    submitValidor = (newVal) => {
        const { form: { setFields } } = this.props
        if (!mobileExp.exp.test(String(newVal))) {
            // setFields({
            //     informUserMobile: {
            //         value: null,
            //         errors: [new Error("手机号码格式不正确")]
            //     }
            // })
            return false
        } else {
            // setFields({
            //     informUserMobile: {
            //         value: newVal,
            //         errors: null
            //     }
            // })
            return newVal
        }

    }

    render() {
        const { functionOpenTime, functionEndTime, title } = this.state
        const { data, handleCancel, loading, earlyWarningSetUp, form: { getFieldDecorator, setFields, getFieldValue } } = this.props
        const loadingFlag = loading.effects[`earlyWarningSetUp/${data.id ? "modify" : "create"}`]
        const modalTitle = data.id ? "编辑预警" : "创建预警"
        return (
            <Modal
                title={modalTitle}
                maskClosable={false}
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
                        label="预警标题"
                    >
                        {
                            getFieldDecorator('warningName', {
                                rules: [
                                    { required: true, message: "请填写预警标题, 最长30位", whitespace: true, max: 30 }
                                ]
                            })(<Input placeholder="请填写预警标题" disabled={loadingFlag}/>)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="类型"
                    >
                        {
                            getFieldDecorator('type', {
                                initialValue: '',
                                rules: [
                                    { required: true, message: "请选择类型" }
                                ]
                            })(
                                <Select style={styles.select} disabled={loadingFlag}>
                                    {typeOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="级别"
                    >
                        {
                            getFieldDecorator('level', {
                                initialValue: '',
                                rules: [
                                    { required: true, message: "请选择级别" }
                                ]
                            })(
                                <Select style={styles.select} disabled={loadingFlag}>
                                    {levelOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="参数"
                    >
                        {
                            getFieldDecorator('parameter', {
                                initialValue: "",
                                rules: [
                                    { required: true, message: "请选择参数" }
                                ]
                            })(
                                <Select style={styles.select} disabled={loadingFlag}>
                                    <Option value="">请选择参数</Option>
                                    <Option value="check_error_CELL_TEMP">电池温度</Option>
                                    <Option value="check_error_CELL_VOLTAGE_DIFF">压差</Option>
                                    <Option value="check_error_BATTERY_DISCHARGE_ABNORMAL">放电过度</Option>
                                    <Option value="backup_bat_voltage_fire_pump">消防泵备用电池电压</Option>
                                    <Option value="backup_bat_voltage_industrial_control_panel">工控板备用电池电压</Option>
                                    <Option value="water_tanks">消防水箱</Option>
                                    <Option value="smoke_enable">烟感触发</Option>
                                    <Option value="check_error_BMS_Fang">放电MOS错误</Option>
                                    <Option value="check_error_BMS_Chong">充电MOS错误</Option>
                                </Select>
                            )
                        }
                    </FormItem>
                    {/*<FormItem*/}
                    {/*    {...formItemLayout}*/}
                    {/*    label="条件"*/}
                    {/*>*/}
                    {/*    {*/}
                    {/*        getFieldDecorator('req', {*/}
                    {/*            initialValue: "",*/}
                    {/*            rules: [*/}
                    {/*                { required: true, message: "请选择条件" }*/}
                    {/*            ]*/}
                    {/*        })(*/}
                    {/*            <Select style={styles.select} disabled={loadingFlag}>*/}
                    {/*                <Option value="">请选择条件</Option>*/}
                    {/*                <Option value={true}>大于</Option>*/}
                    {/*                <Option value={false}>小于</Option>*/}
                    {/*            </Select>*/}
                    {/*        )*/}
                    {/*    }*/}
                    {/*</FormItem>*/}
                    <FormItem
                        {...formItemLayout}
                        label="阈值"
                    >
                        {
                            getFieldDecorator('value', {
                                rules: [
                                    { required: true, message: "请填写阈值, 最长100位", whitespace: true, max: 100 }
                                    // { validator: this.FloatValidator }
                                ]
                            })(<Input
                                placeholder="请填写阈值"
                                disabled={loadingFlag}
                                // addonAfter={<div>元</div>}
                            />)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="处理人"
                    >
                        {
                            getFieldDecorator('informUser', {
                                rules: [
                                    { required: true, message: "请勾选处理人" }
                                ]
                            })(
                                <div>
                                    <Checkbox
                                        checked={true}
                                        disabled={true}
                                    >
                                        设备负责人
                                    </Checkbox>
                                    <div
                                        style={styles.checkboxShow}>说明：设备负责人，设备流转环节中的负责人。如：站长、仓管或BD运营等。勾选该项，预警短息发送给设备负责人。
                                    </div>
                                </div>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="第二处理人"
                    >
                        {
                            getFieldDecorator('informUser', {
                                rules: [
                                    { message: "请填写第二处理人, 位数最多10位", whitespace: true, max: 10 }
                                ]
                            })(<Input placeholder="请填写第二处理人" disabled={loadingFlag}/>)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="短信抄送"
                    >
                        {
                            getFieldDecorator('informUserMobile')(
                                <InputEnterTags
                                    ref={ref => this.InputTags = ref}
                                    setTagsValue={(val) => {
                                        setFields({
                                            informUserMobile: {
                                                value: val.length ? val : null,
                                                errors: val.length ? null : [new Error("手机号码格式不正确")]
                                            }
                                        })
                                        this.setState({ informUserMobileTags: val })
                                    }}
                                    placeholder="第二处理人手机号, 多个可回车或者按分号( ; )隔开"
                                    regRules={this.mobileTagsReg}
                                    submitValidor={this.submitValidor}
                                    requestLoading={loadingFlag}
                                />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="提醒方式"
                    >
                        {
                            getFieldDecorator('msgForm', {
                                initialValue: data.id ? ["2"] : [],
                                rules: [
                                    { required: false, message: "请选择提醒方式" }
                                ]
                            })(
                                <Checkbox.Group style={{ width: '100%' }}>
                                    <Row>
                                        <Col span={8}>
                                            <Checkbox value="1" disabled={loadingFlag}>短信</Checkbox>
                                        </Col>
                                        <Col span={8}>
                                            <Checkbox value="2" checked
                                                      disabled={loadingFlag}><span>钉钉群</span></Checkbox>
                                        </Col>
                                        <Col span={8}>
                                            <Checkbox value="3" checked
                                                      disabled={loadingFlag}><span>电话</span></Checkbox>
                                        </Col>
                                    </Row>
                                </Checkbox.Group>
                                // <Select style={styles.select} disabled={loadingFlag}>
                                //     {msgFormOptions.map(o => <Option value={o.value}>{o.name}</Option>)}
                                // </Select>
                            )
                        }
                    </FormItem>
                    {
                        getFieldValue("msgForm").indexOf("2") !== -1 &&
                        <FormItem
                            {...formItemLayout}
                            label="钉钉群地址"
                        >
                            {
                                getFieldDecorator('msgUrl', {
                                    rules: [
                                        { message: "请填写钉钉群地址, 位数最多70000位", whitespace: true }
                                    ]
                                })(<Input placeholder="请填写钉钉群地址" disabled={loadingFlag}/>)
                            }
                        </FormItem>
                    }
                    <FormItem
                        {...formItemLayout}
                        label="锁仓断电"
                    >
                        {
                            getFieldDecorator('lockout', {
                                valuePropName: "checked"
                            })(
                                <Checkbox
                                    disabled={loadingFlag}
                                >
                                    勾选锁仓并断电
                                    <div
                                        style={styles.checkboxShow}>说明：勾选该选项，预警电池若在单元仓内，将直接锁仓同时做断电处理；若电池你在订单中，则电池下一次入柜时会被锁仓和断电。</div>
                                </Checkbox>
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
