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

    FloatValidator = (rule, value, callback) => {
        const { currentItem, form: { getFieldValue, setFields } } = this.props

        if (value) value = String(value).replace(/[^0-9.]/g, "")
        if (!/^[1-9]+\d*(\.\d{1,2})?$|^0\.([1-9]|\d[1-9])$/.test(value)) {
            callback("格式要求: 只能输入大于0的正整数或者两位小数")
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
        const { onOk, form: { setFields }, currentItem } = this.props
        const { fullNumber, fullPersonRebate } = this.state
        this.props.form.validateFields((err, values) => {
            const beginTime = values.time && values.time[0] ? values.time[0].format('YYYY-MM-DD HH:mm:ss') : ''
            const endTime = values.time && values.time[1] ? values.time[1].format('YYYY-MM-DD HH:mm:ss') : ''
            let errFlag = false
            if (err) {
                errFlag = true
            }
            if ((fullNumber && !fullPersonRebate) || (fullPersonRebate && !fullNumber)) {
                setFields({
                    fullNumber: {
                        value: "",
                        errors: [new Error("返利满足人数或金额未填写")]
                    }
                })
                errFlag = true
            }
            if (fullNumber && !/^[1-9]+\d*(\.\d{1,2})?$|^0\.([1-9]|\d[1-9])$/g.test(fullPersonRebate)) {
                setFields({
                    fullNumber: {
                        value: "",
                        errors: [new Error("返利金额格式要求: 只能输入大于0的正整数或者两位小数")]
                    }
                })
                errFlag = true
            }

            if (errFlag) return
            values = { ...values, startTime: beginTime, endTime }
            if (fullNumber && fullPersonRebate) {
                values = { ...values, fullNumber, fullPersonRebate }
            }
            if (values.rebateType === 2) {
                var rebateMoney = ""
                for (let i = 1; i <= values.rebateNumber; i++) {
                    rebateMoney += `${values[("rebatePrice" + i)]}`
                    if (i < values.rebateNumber) {
                        rebateMoney += ","
                    }
                }
            }
            values = { ...values, rebateMoney }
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
            if (time && time[0] && (moment(time[0]).valueOf() + 120000) < moment().valueOf()) {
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

    renderFormItem = () => {
        const { form: { getFieldDecorator, getFieldValue }, loading } = this.props
        const loadingFlag = loading.effects[`stationActivity/create`]
        let itemArr = []
        rebateNumberMsg.forEach(item => {
            if (item.value <= getFieldValue("rebateNumber")) {
                itemArr.push(
                    <FormItem
                        {...formItemLayout}
                        label={item.name}
                    >
                        {
                            getFieldDecorator(`rebatePrice${item.value}`, {
                                rules: [
                                    { required: true, message: "单人返利金额", whitespace: true },
                                    { validator: this.FloatValidator }
                                ]
                            })(<Input
                                style={styles.inputCss}
                                placeholder={`请填写${item.name}`}
                                disabled={loadingFlag}
                                addonAfter={<div>元</div>}
                            />)
                        }
                    </FormItem>
                )
            }
        })
        return itemArr
    }

    render() {
        const { fullNumber, fullPersonRebate } = this.state
        const { data, handleCancel, loading, stationActivity, form: { getFieldDecorator, getFieldValue } } = this.props
        const { cityMsg } = stationActivity
        const loadingFlag = loading.effects[`stationActivity/create`]
        const rebateVal = getFieldValue("rebateType")
        const rebateNumberVal = getFieldValue("rebateNumber")
        return (
            <Modal
                title={'创建活动'}
                visible={data}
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
                        label="活动名称"
                    >
                        {
                            getFieldDecorator('name', {
                                rules: [
                                    { required: true, message: "请填写活动名称, 位数最多10位", whitespace: true, max: 10 }
                                ]
                            })(<Input style={styles.inputCss} placeholder="请填写活动名称" disabled={loadingFlag}/>)
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="活动时间"
                    >
                        {
                            getFieldDecorator('time', {
                                rules: [
                                    { required: true, message: "请选择活动时间" }
                                ]
                            })(
                                <RangePicker
                                    style={{ width: "100%" }}
                                    disabled={loadingFlag}
                                    disabledDate={this.disabledDate}
                                    disabledTime={this.disabledRangeTime}
                                    onOpenChange={this.onOpenChange}
                                    showTime
                                    format="YYYY-MM-DD HH:mm:ss"
                                />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="活动地区"
                    >
                        {
                            getFieldDecorator('city', {
                                initialValue: "",
                                rules: [
                                    { required: true, message: "请选择活动地区" }
                                ]
                            })(
                                <Select style={styles.select} value="" disabled={loadingFlag}>
                                    {cityMsg.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="返利方式"
                    >
                        {
                            getFieldDecorator('rebateType', {
                                initialValue: "",
                                rules: [
                                    { required: true, message: "请选择返利方式" }
                                ]
                            })(
                                <Radio.Group onChange={() => {
                                    this.setState({ fullNumber: null, fullPersonRebate: null })
                                }}>
                                    <Radio value={1}>单次返利</Radio>
                                    <Radio value={2}>多次返利</Radio>
                                </Radio.Group>
                            )
                        }
                    </FormItem>
                    {
                        rebateVal === 1 ?
                            <FormItem
                                {...formItemLayout}
                                label="单人返利金额"
                            >
                                {
                                    getFieldDecorator('singlePersonRebate', {
                                        rules: [
                                            { required: true, message: "单人返利金额", whitespace: true },
                                            { validator: this.FloatValidator }
                                        ]
                                    })(<Input
                                        style={styles.inputCss}
                                        placeholder="请填写单人返利金额"
                                        disabled={loadingFlag}
                                        addonAfter={<div>元</div>}
                                    />)
                                }
                            </FormItem>
                            :
                            null
                    }
                    {
                        rebateVal === 1 ?
                            <FormItem
                                {...formItemLayout}
                                label="返利满足人数"
                            >
                                {
                                    getFieldDecorator('fullNumber')(
                                        <Row>
                                            <Col span={2}>
                                                <div style={{ textAlign: "center" }}>满</div>
                                            </Col>
                                            <Col span={10}>
                                                <Input
                                                    style={styles.inputCss}
                                                    onChange={this.testInt}
                                                    value={fullNumber}
                                                    placeholder="返利满足人数"
                                                    disabled={loadingFlag}
                                                    addonAfter={<div>人</div>}
                                                />
                                            </Col>
                                            <Col span={2}>
                                                <div style={{ textAlign: "center" }}>返</div>
                                            </Col>
                                            <Col span={10}>
                                                <Input
                                                    style={styles.inputCss}
                                                    onChange={this.testFloat}
                                                    value={fullPersonRebate}
                                                    placeholder="满足后返利金额"
                                                    disabled={!fullNumber || loadingFlag}
                                                    addonAfter={<div>元</div>}
                                                />
                                            </Col>
                                        </Row>
                                    )
                                }
                            </FormItem>
                            :
                            null
                    }
                    {
                        rebateVal === 1 ?
                            <FormItem
                                {...formItemLayout}
                                label={
                                    <span>
                                                定制活动&nbsp;
                                        <Tooltip
                                            title={
                                                <div>
                                                    <div><b>非定制</b>：站长邀请新用户后，新用户15天内买月卡，使用10天后生效返利；</div>
                                                    <div style={{
                                                        margin: "5px 0",
                                                        backgroundColor: "#999",
                                                        height: "1px",
                                                        width: "100%"
                                                    }}/>
                                                    <div><b>定制</b>：站长邀请新用户后，在活动时间内买月卡，使用10天后生效返利；</div>
                                                </div>
                                            }
                                        >
                                                    <Icon type="question-circle-o"/>
                                                </Tooltip>
                                            </span>
                                }
                            >
                                {
                                    getFieldDecorator("customized", {
                                        initialValue: 0,
                                        rules: [
                                            { required: true }
                                        ]
                                    })(
                                        <Radio.Group>
                                            <Radio value={0}>非定制</Radio>
                                            <Radio value={1}>定制</Radio>
                                        </Radio.Group>
                                    )
                                }
                            </FormItem>
                            :
                            null
                    }
                    {
                        rebateVal === 2 ?
                            <FormItem
                                {...formItemLayout}
                                label="返利次数"
                            >
                                {
                                    getFieldDecorator('rebateNumber', {
                                        initialValue: "",
                                        rules: [
                                            { required: true, message: "请选择返利次数" }
                                        ]
                                    })(
                                        <Select style={styles.select} disabled={loadingFlag}>
                                            <Option value="">请选择返利次数</Option>
                                            {rebateNumberMsg.map(o => <Option value={o.value}>{o.value}</Option>)}
                                        </Select>
                                    )
                                }
                            </FormItem>
                            :
                            null
                    }
                    {
                        rebateVal === 2 && rebateNumberVal ?
                            this.renderFormItem()
                            :
                            null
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
