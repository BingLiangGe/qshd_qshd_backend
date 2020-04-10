/**
 * create time: 15/4/2019
 * author: Peng
 */

import React, { Component } from 'react'
import {
    Modal,
    Form,
    DatePicker,
    Tooltip,
    Button,
    Select,
    Input,
    InputNumber,
    Icon,
    Radio,
    Row,
    Col,
    Checkbox
} from 'antd'
// import message from '../routes/message';
import { numberExp } from "@/utils/regExp"
import moment from 'moment'
import "./index.less"

const { RangePicker } = DatePicker
const FormItem = Form.Item
const { TextArea } = Input
const RadioGroup = Radio.Group

const styles = {
    marginBottom: {
        height: "70px",
        overflow: "hidden",
        margin: 0
    },
    input: {
        marginBottom: '10px'
    },
    fl: {
        float: "left"
    },
    countsSpan: {
        maxWidth: "20%",
        position: "absolute",
        bottom: "0",
        transform: "translateX(20%)",
        color: "#999"
    }
}
const formItemLayout = {
    style: styles.input
}


let workStatus = [
    { name: '不限', value: '' }
]

export const userTypeWorks = [
    { name: '全部用户', value: 0 }
    // { name: '新用户', value: 1 },
    // { name: '非活跃用户', value: 3 },
    // { name: '回流用户', value: 4 }
]

export const productTypeWorks = [
    { name: '单电', value: 0 },
    { name: '双电', value: 1 }
]

let code = ''
let lastTime,
    nextTime,
    lastCode,
    nextCode

class Sample extends Component {
    constructor(props) {
        super(props)
        this.state = {
            keyWord: [], //输入数据
            inputCounts: 0, //使用说明内容输入个数
            couponTitleCounts: 0, //红包标题输入个数
            couponTitleTotalCounts: 15,//红包标题输入总数
            couponNumberCounts: 0, //红包数量输入个数
            couponNumberTotalCounts: 1000000, //红包数量输入总数
            couponTypeStatus: "", //红包种类 1 = 天数券, 2 = 现金券
            giveDuration: "", //赠送多少时长
            satisfy: "", //满足多少钱
            subtract: "", //减去多少钱
            validDay: "", //领取后有效时长
            validDayRadioVal: 0,//使用有效期单选框值
            fixedDate: "", //固定日期
            isrefundValue: false // true能退款, false不能退款
        }
    }

    componentDidMount() {
        const { data: { id: item }, form: { setFieldsValue } } = this.props
        if (item) {
            this.setState({
                couponTitleCounts: item.name.length,
                couponTypeStatus: item.type,
                // couponTypeStatus === 1 ? giveDuration : couponTypeStatus === 2 ? subtract : 0
                ...{ [item.type === 1 ? "giveDuration" : "subtract"]: item.num },
                satisfy: item.freeFlag,
                isrefundValue: item.isrefund,
                couponNumberCounts: item.couponNumber,
                inputCounts: item.remarks.length,
                ...{
                    [
                        item.startTime && item.endTime ? "fixedDate"
                            : item.validDay !== -1 ? "validDay"
                            : undefined
                        ]:
                        item.startTime && item.endTime ? [moment(item.startTime), moment(item.endTime)]
                            : item.validDay !== -1 ? item.validDay
                            : undefined
                }
            })
            setFieldsValue({
                name: item.name,
                grantCondition: item.grantCondition,
                couponNumber: item.couponNumber,
                validDay: item.startTime && item.endTime ? 0 : item.validDay !== -1 ? 1 : -1,
                paymentTime: [moment(item.grantStartTime), moment(item.grantEndTime)],
                remarks: item.remarks,
                peopleLimitNumber: item.peopleLimitNumber,
                city: item.city,
                userType: item.userType,
                productType: item.productType,
                giveType: item.giveType === 1 ? true : false
            })
            setTimeout(() => {
                setFieldsValue({
                    customized: item.customized
                })
            }, 100)
        }
    }

    handleSubmit = (e) => {
        e.preventDefault()
        const { dispatch, ctrlType, queryData, form: { setFields } } = this.props
        this.props.form.validateFields((err, fieldsValue) => {
            const { fixedDate, validDay, subtract, isrefundValue, giveDuration, satisfy, couponTypeStatus } = this.state
            const startTime = fieldsValue.validDay === 0 ? (fixedDate && fixedDate[0] ? fixedDate[0].format('YYYY-MM-DD HH:mm') : "") : ""
            const endTime = fieldsValue.validDay === 0 ? (fixedDate && fixedDate[1] ? fixedDate[1].format('YYYY-MM-DD HH:mm') : "") : ""
            const grantStartTime = fieldsValue.paymentTime && fieldsValue.paymentTime[0] ? fieldsValue.paymentTime[0].format('YYYY-MM-DD HH:mm:ss') : ""
            const grantEndTime = fieldsValue.paymentTime && fieldsValue.paymentTime[1] ? fieldsValue.paymentTime[1].format('YYYY-MM-DD HH:mm:ss') : ""
            let errorFlag = false
            if (fieldsValue.validDay === 0 && (!startTime || !endTime)) {
                setFields({
                    validDay: {
                        errors: [new Error('请选择固定日期')]
                    }
                })
                errorFlag = true
            }
            if (fieldsValue.validDay === 1 && !validDay) {
                setFields({
                    validDay: {
                        errors: [new Error('请选择有效时长')]
                    }
                })
                errorFlag = true
            }
            if (couponTypeStatus === 1 && !giveDuration) {
                setFields({
                    type: {
                        errors: [new Error('请填写正确信息')]
                    }
                })
                errorFlag = true
            }
            if (
                couponTypeStatus === 2 && ((!subtract || !satisfy) ||
                (!this.regExpPrice(subtract)) || (!this.regExpPrice(satisfy))) ||
                (subtract > 1000000 || satisfy > 1000000)
            ) {
                setFields({
                    type: {
                        errors: [new Error('请输入合法的大于0小于1000000的正数,最多两位小数')]
                    }
                })
                errorFlag = true
            }
            if (couponTypeStatus === 2 && (satisfy <= subtract)) {
                setFields({
                    type: {
                        errors: [new Error('现金券满足金额必须大于抵扣金额')]
                    }
                })
                errorFlag = true
            }
            if (fieldsValue.peopleLimitNumber > fieldsValue.couponNumber) {
                setFields({
                    peopleLimitNumber: {
                        errors: [new Error('每人限领张数不能大于红包数量')]
                    }
                })
                errorFlag = true
            }
            if (err) {
                errorFlag = true
            }

            if (errorFlag) {
                return
            }
            const data = {
                name: fieldsValue.name,
                grantCondition: fieldsValue.grantCondition,
                type: couponTypeStatus,
                num: couponTypeStatus === 1 ? giveDuration : couponTypeStatus === 2 ? subtract : 0,
                freeFlag: satisfy,
                couponNumber: fieldsValue.couponNumber,
                validDay: fieldsValue.validDay !== -1 ? validDay : "-1",
                startTime,
                endTime,
                grantStartTime,
                grantEndTime,
                remarks: fieldsValue.remarks,
                peopleLimitNumber: fieldsValue.peopleLimitNumber,
                city: fieldsValue.city,
                userType: fieldsValue.userType,
                productType: fieldsValue.productType,
                giveType: fieldsValue.giveType ? 1 : 0
            }

            if (fieldsValue.customized) data.customized = fieldsValue.customized
            if (fieldsValue.invitationValidDay) data.invitationValidDay = fieldsValue.invitationValidDay
            if (fieldsValue.invitationRebateDay) data.invitationRebateDay = fieldsValue.invitationRebateDay

            if (couponTypeStatus === 2) {
                data["isrefund"] = isrefundValue
            }

            // const startC = moment(startTime).valueOf()
            // const endC = moment(endTime).valueOf()
            // if (startC >= endC) {
            //     message.warning("结束时间必须大于开始时间")
            //     return
            // }
            dispatch({
                type: "couponList/addCoupon",
                payload: data
            })
        })
    }

    handleConfirmCouponTitle = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        const { couponTitleTotalCounts } = this.state
        let val = value.replace(/(^\s*)|(\s*$)/g, "")
        if (Number(val.length) > (couponTitleTotalCounts)) {
            val = val.substr(0, couponTitleTotalCounts)
            callback("长度不能大于" + couponTitleTotalCounts)
        }
        this.props.form.setFieldsValue({ name: val })
        this.setState({ couponTitleCounts: val.length })
        callback()
    }

    handleConfirmCouponNumber = (rule, value, callback) => {
        if (!value) {
            this.setState({ couponNumberCounts: 0 })
            callback()
            return
        }
        const { form: { getFieldValue } } = this.props
        const { couponNumberTotalCounts } = this.state
        const peopleLimitNumber = Number(getFieldValue("peopleLimitNumber"))
        let val = String(value).replace(/(^\s*)|(\s*$)/g, "")
        val = val.replace(/^[^1-9]|[^0-9]*/g, "")
        let newVal = val
        if (Number(val) >= couponNumberTotalCounts) {
            newVal = couponNumberTotalCounts
        }

        if (!Number(newVal)) {
            newVal = 0
        }
        if (peopleLimitNumber > newVal) {
            this.props.form.setFields({
                peopleLimitNumber: {
                    errors: [new Error("每人限领张数不能大于红包数量")]
                }
            })
        }

        this.setState({ couponNumberCounts: newVal })
        this.props.form.setFieldsValue({ couponNumber: newVal || "" })
        callback()
    }

    handleConfirmremarks = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        let val = value.replace(/(^\s*)|(\s*$)/g, "")
        if (val.length > 200) {
            val = val.substr(0, 200)
        }
        this.props.form.setFieldsValue({ "remarks": val })
        this.setState({ inputCounts: val.length })
        callback()
    }

    handleConfirmPeopleLimitNumber = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        const fieldName = rule["field"]
        const { form: { getFieldValue } } = this.props
        let val = String(value).replace(/(^\s*)|(\s*$)/g, "")
        val = val.replace(/[^0-9]*/g, "")
        if (fieldName === "peopleLimitNumber") {
            const couponNumber = Number(getFieldValue("couponNumber"))
            const grantCondition = getFieldValue("grantCondition")
            if (grantCondition !== 3 && (Number(val) > couponNumber || !couponNumber)) {
                val = couponNumber || 0
            }
        }
        this.props.form.setFields({
            [fieldName]: {
                value: Number(val)
            }
        })
        callback()
    }

    couponTypeChange = status => {
        this.setState({
            couponTypeStatus: status
        })
        this.props.form.setFieldsValue({
            giveDuration: "",
            satisfy: "",
            subtract: ""
        })
        this.props.form.setFields({
            city: {
                errors: null
            },
            type: {
                value: null
            }
        })
    }

    disabledDate = (current) => {
        // Can not select days before today and yesterday
        return current && current < moment(new Date()).add(-1, 'days')
    }

    validDayRadioChange = (e) => {
        const tar = e.target.value
        const { form: { setFieldsValue } } = this.props
        this.setState({
            validDayRadioVal: tar,
            fixedDate: "",
            validDay: ""
        })
        if (tar === -1) {
            setFieldsValue({ validDay: tar })
        }
    }

    handleSelectChange = (value, name) => {
        this.props.form.setFieldsValue({
            [name]: value
        })
    }

    clearValidDayError = () => {
        this.props.form.setFields({
            validDay: {
                errors: null
            }
        })
    }

    regExpPrice = (val) => {
        return numberExp.exp.test(String(val))
    }

    substrDay = (val) => {
        let newVal = String(val).replace(/^[^1-9]|[^0-9]*/g, "")
        newVal = newVal.substr(0, 3)
        return newVal
    }

    isrefundChange = (e) => {
        this.setState({ isrefundValue: e.target.checked })
    }

    render() {
        let {
            inputCounts,
            couponTitleCounts,
            couponTitleTotalCounts,
            couponNumberCounts,
            couponNumberTotalCounts,
            couponTypeStatus,
            giveDuration,
            satisfy,
            subtract,
            validDay,
            validDayRadioVal,
            isrefundValue,
            fixedDate
        } = this.state
        const { loading, handleCancel, couponList: { cityMsg, currentItem }, data } = this.props
        const { getFieldDecorator, setFields, getFieldValue } = this.props.form
        const ctrlType = currentItem && currentItem.id ? 2 : 1
        const titleName = ctrlType === 2 ? "编辑红包" : "添加红包"
        const config = {
            rules: [{ type: 'object', required: true, message: '请选择时间!' }]
        }
        const disabledFlag = data.id || loading.effects['couponList/addCoupon']
        const formItemLayout = {
            labelCol: {
                xs: { span: 24 },
                sm: { span: 8 }
            },
            wrapperCol: {
                xs: { span: 26 },
                sm: { span: 12 }
            }
        }

        if (cityMsg && cityMsg.length) {
            workStatus = [...workStatus, ...cityMsg]
        }

        return (
            <div>
                {
                    currentItem ?
                        <Modal
                            width="70%"
                            maskClosable={false}
                            keyboard={false}
                            visible={currentItem}
                            title={`${titleName}`}
                            onOk={this.handleSubmit}
                            onCancel={handleCancel}
                            footer={!data.id ?
                                [
                                    <Button onClick={handleCancel}>取消</Button>,
                                    <Button type="primary" onClick={this.handleSubmit}
                                            loading={disabledFlag}>提交</Button>
                                ] :
                                [
                                    <Button onClick={handleCancel}>取消</Button>
                                ]
                            }
                        >
                            <div>
                                <Form onSubmit={this.handleSubmit}>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="红包名称"
                                    >
                                        {getFieldDecorator('name', {
                                            rules: [
                                                { required: true, message: '请输入红包名称!', whitespace: true },
                                                { validator: this.handleConfirmCouponTitle }
                                            ]
                                        })(
                                            <Input placeholder="请输入红包名称" disabled={disabledFlag}
                                                   className="couponTitleCss" style={{ width: "100%" }} addonAfter={
                                                <div style={{ backgroundColor: "transparent" }}>
                                                    <span className="currentCountsCss">{couponTitleCounts}</span>
                                                    <span className="totalCountsCss">/{couponTitleTotalCounts}</span>
                                                </div>
                                            }/>
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="发放条件"
                                    >
                                        {getFieldDecorator('grantCondition', {
                                            rules: [
                                                { required: true, message: '请选择发放条件!' }
                                            ]
                                        })(
                                            <Select style={{ width: "100%", float: "right" }} disabled={disabledFlag}
                                                    placeholder="请选择发放条件"
                                                    onChange={(val) => this.handleSelectChange(val, "grantCondition")}>
                                                <Option value={1}>老带新</Option>
                                                <Option value={2}>客服奖励</Option>
                                                <Option value={3}>用户领取</Option>
                                            </Select>
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="适用用户"
                                    >
                                        {getFieldDecorator('userType', {
                                            initialValue: 0,
                                            rules: [
                                                { required: true, message: '请选择适用用户!' }
                                            ]
                                        })(
                                            <Select style={{ width: "100%", float: "right" }} disabled={disabledFlag}
                                                    placeholder="请选择适用用户">
                                                {userTypeWorks.map(item => <Option
                                                    value={item.value}>{item.name}</Option>)}
                                            </Select>
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="适用产品"
                                    >
                                        {getFieldDecorator('productType', {
                                            rules: [
                                                { required: true, message: '请选择适用产品!' }
                                            ]
                                        })(
                                            <Select style={{ width: "100%", float: "right" }} disabled={disabledFlag}
                                                    placeholder="请选择适用产品">
                                                {productTypeWorks.map(item => <Option
                                                    value={item.value}>{item.name}</Option>)}
                                            </Select>
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="券种类"
                                    >
                                        {getFieldDecorator('type', {
                                            initialValue: "",
                                            rules: [
                                                { required: true, message: '请选择券种类!' }
                                            ]
                                        })(
                                            <Row>
                                                <Col span={6}>
                                                    <Select disabled={disabledFlag} value={couponTypeStatus}
                                                            onChange={this.couponTypeChange}>
                                                        <Option value="">选择券种类</Option>
                                                        <Option value={1}>天数券</Option>
                                                        <Option value={2}>现金券</Option>
                                                    </Select>
                                                </Col>
                                                <Col span={16} offset={2}>
                                                    <Row type="flex">
                                                        {
                                                            couponTypeStatus === 1 ?
                                                                <Col>
                                                                    <span style={{ color: "#f04134" }}>*</span>
                                                                    <span> 赠送时长: </span>
                                                                    <InputNumber
                                                                        disabled={disabledFlag}
                                                                        min={1}
                                                                        value={giveDuration}
                                                                        onChange={val => {
                                                                            const newVal = this.substrDay(val)
                                                                            this.setState({ giveDuration: newVal })
                                                                            setFields({
                                                                                type: {
                                                                                    value: newVal
                                                                                }
                                                                            })
                                                                        }}
                                                                        style={{
                                                                            display: "inline-block",
                                                                            width: "100px"
                                                                        }}
                                                                    />
                                                                    <span> 天</span>
                                                                </Col> :
                                                                couponTypeStatus === 2 ?
                                                                    <Col>
                                                                        <span style={{ color: "#f04134" }}>*</span>
                                                                        <span> 订单满: </span>
                                                                        <InputNumber
                                                                            disabled={disabledFlag}
                                                                            min={0.01}
                                                                            value={satisfy}
                                                                            onChange={val => {
                                                                                this.setState({ satisfy: val })
                                                                                setFields({
                                                                                    type: {
                                                                                        value: subtract
                                                                                    }
                                                                                })
                                                                            }}
                                                                            style={{
                                                                                display: "inline-block",
                                                                                width: "100px"
                                                                            }}
                                                                        />
                                                                        <span> 元, </span>
                                                                        <span> 抵扣 </span>
                                                                        <InputNumber
                                                                            disabled={disabledFlag}
                                                                            min={0.01}
                                                                            value={subtract}
                                                                            onChange={val => {
                                                                                this.setState({ subtract: val })
                                                                                setFields({
                                                                                    type: {
                                                                                        value: val
                                                                                    }
                                                                                })
                                                                            }}
                                                                            style={{
                                                                                display: "inline-block",
                                                                                width: "100px"
                                                                            }}
                                                                        />
                                                                        <span> 元</span>
                                                                        <div>
                                                                            <Checkbox
                                                                                disabled={disabledFlag}
                                                                                onChange={this.isrefundChange}
                                                                                checked={isrefundValue}>允许退款（勾选则用户使用该券后，可以自行申请退款，取消勾选则用户使用该券后，对应订单不可进行退款操作）</Checkbox>
                                                                        </div>
                                                                    </Col>
                                                                    : null
                                                        }
                                                    </Row>
                                                </Col>
                                            </Row>
                                        )}

                                    </Form.Item>
                                    {
                                        getFieldValue("grantCondition") === 1 ?
                                            <FormItem
                                                {...formItemLayout}
                                                label={
                                                    <span>
                                                定制活动&nbsp;
                                                        <Tooltip
                                                            title={
                                                                <div>
                                                                    <div><b>非定制</b>：站长邀请新用户后，新用户15天内买月卡，使用10天后生效返利；
                                                                    </div>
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
                                                        <Radio.Group disabled={disabledFlag}>
                                                            <Radio value={0}>非定制</Radio>
                                                            <Radio value={1}>定制</Radio>
                                                        </Radio.Group>
                                                    )
                                                }
                                            </FormItem>
                                            : null
                                    }
                                    {
                                        getFieldValue("customized") === 1 || (data.id && data.id.customized === 1) ?
                                            <Form.Item
                                                {...formItemLayout}
                                                label={(
                                                    <span>
                                                邀请有效天数&nbsp;
                                                        <Tooltip
                                                            title={
                                                                <div>
                                                                    被邀请之后在邀请有效时间内购买月卡有效，否则失效；<span
                                                                    style={{ color: "#f04134" }}>0 </span>表示在活动时间内有效，其它值表示在n天内有效
                                                                </div>
                                                            }>
                                                    <Icon type="question-circle-o"/>
                                                </Tooltip>
                                            </span>
                                                )}
                                            >
                                                {getFieldDecorator('invitationValidDay', {
                                                    initialValue: data.id && data.id.invitationValidDay ? data.id.invitationValidDay : 0,
                                                    rules: [
                                                        { required: true, message: '请输入邀请有效天数!' },
                                                        { validator: this.handleConfirmPeopleLimitNumber }
                                                    ]
                                                })(
                                                    <InputNumber
                                                        formatter={value => `${value}天`}
                                                        disabled={disabledFlag}
                                                        min={0}
                                                        style={{ display: "inline-block", width: "100px" }}
                                                    />
                                                )}
                                            </Form.Item>
                                            : null
                                    }
                                    {
                                        getFieldValue("customized") === 1 || (data.id && data.id.customized === 1) ?
                                            <Form.Item
                                                {...formItemLayout}
                                                label={(
                                                    <span>
                                                生效等待天数&nbsp;
                                                        <Tooltip
                                                            title={
                                                                <div>
                                                                    活动时间内，邀请用户购买月卡后，多长时间内生效；<span
                                                                    style={{ color: "#f04134" }}>0 </span>表示购买月卡后即有效，其它值表示被邀请人购买月卡后n天有效
                                                                </div>
                                                            }>
                                                    <Icon type="question-circle-o"/>
                                                </Tooltip>
                                            </span>
                                                )}
                                            >
                                                {getFieldDecorator('invitationRebateDay', {
                                                    initialValue: data.id && data.id.invitationRebateDay ? data.id.invitationRebateDay : 0,
                                                    rules: [
                                                        { required: true, message: '请输入生效等待天数!' },
                                                        { validator: this.handleConfirmPeopleLimitNumber }
                                                    ]
                                                })(
                                                    <InputNumber
                                                        formatter={value => `${value}天`}
                                                        disabled={disabledFlag}
                                                        min={0}
                                                        style={{ display: "inline-block", width: "100px" }}
                                                    />
                                                )}
                                            </Form.Item>
                                            : null
                                    }
                                    {
                                        getFieldValue("grantCondition") !== 3 ?
                                            <Form.Item
                                                {...formItemLayout}
                                                label="红包数量"
                                            >
                                                {getFieldDecorator('couponNumber', {
                                                    rules: [
                                                        { required: true, message: '请输入红包数量!' },
                                                        { validator: this.handleConfirmCouponNumber }
                                                    ]
                                                })(
                                                    <Input
                                                        disabled={disabledFlag}
                                                        placeholder="请输入红包数量"
                                                        className="couponTitleCss"
                                                        style={{ width: "100%" }}
                                                        addonAfter={
                                                            <div style={{ backgroundColor: "transparent" }}>
                                                                <span
                                                                    className="currentCountsCss">{couponNumberCounts}</span>
                                                                <span
                                                                    className="totalCountsCss">/{couponNumberTotalCounts}</span>
                                                            </div>
                                                        }/>
                                                )}
                                            </Form.Item>
                                            : null
                                    }

                                    <Form.Item
                                        {...formItemLayout}
                                        label="使用有效期"
                                    >
                                        {getFieldDecorator('validDay', {
                                            initialValue: validDayRadioVal,
                                            rules: [{ required: true, message: '请正确选择使用有效期!' }]
                                        })(
                                            <RadioGroup disabled={disabledFlag}
                                                        onChange={this.validDayRadioChange}>
                                                <Radio value={0}>
                                                    <span>固定日期: </span>
                                                    <RangePicker
                                                        value={fixedDate}
                                                        style={{ width: "70%" }}
                                                        disabled={disabledFlag || validDayRadioVal !== 0}
                                                        disabledDate={this.disabledDate}
                                                        onChange={date => {
                                                            this.setState({ fixedDate: date })
                                                            this.clearValidDayError()
                                                        }}
                                                        showTime={{
                                                            hideDisabledOptions: true,
                                                            defaultValue: [moment('00:00:00', 'HH:mm'), moment('11:59:59', 'HH:mm')]
                                                        }}
                                                        format="YYYY-MM-DD HH:mm"
                                                    />
                                                </Radio><br/>
                                                <Radio value={1}>
                                                    <span>领取后, 有效时长: </span>
                                                    <InputNumber
                                                        disabled={disabledFlag || validDayRadioVal !== 1}
                                                        min={1}
                                                        value={validDay}
                                                        onChange={val => {
                                                            this.setState({ validDay: this.substrDay(val) })
                                                            this.clearValidDayError()
                                                        }}
                                                        style={{ display: "inline-block", width: "100px" }}
                                                    />
                                                    <span> 天</span>
                                                </Radio><br/>
                                                <Radio value={-1}>永久</Radio>
                                            </RadioGroup>
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="发放时间"
                                    >
                                        {getFieldDecorator('paymentTime', {
                                            rules: [{ required: true, message: '请选择发放开始结束时间!' }]
                                        })(
                                            <RangePicker
                                                disabled={disabledFlag}
                                                disabledDate={this.disabledDate}
                                                showTime={{
                                                    hideDisabledOptions: true,
                                                    defaultValue: [moment('00:00:00', 'HH:mm:ss'), moment('11:59:59', 'HH:mm:ss')]
                                                }}
                                                format="YYYY-MM-DD HH:mm:ss"
                                            />
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="使用说明"
                                    >
                                        {getFieldDecorator('remarks', {
                                            rules: [
                                                { required: true, message: '请输入红包使用说明内容!', whitespace: true },
                                                { validator: this.handleConfirmremarks }
                                            ]
                                        })(
                                            <TextArea disabled={disabledFlag} autosize={{ minRows: 4 }}
                                                      style={{ paddingBottom: "25px", maxWidth: "80%" }}
                                                      placeholder="请输入红包使用说明内容"/>
                                        )}
                                        <span style={styles.countsSpan}>{inputCounts}/200</span>
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label={(
                                            <span>
                                                每人限领&nbsp;
                                                <Tooltip title={<div><span style={{ color: "#f04134" }}> 0 </span>为不限制领取张数
                                                </div>}>
                                                    <Icon type="question-circle-o"/>
                                                </Tooltip>
                                            </span>
                                        )}
                                    >
                                        {getFieldDecorator('peopleLimitNumber', {
                                            rules: [
                                                { required: true, message: '请输入限领张数!' },
                                                { validator: this.handleConfirmPeopleLimitNumber }
                                            ]
                                        })(
                                            <InputNumber
                                                disabled={disabledFlag}
                                                min={0}
                                                style={{ display: "inline-block", width: "100px" }}
                                            />
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="地区范围"
                                    >
                                        {getFieldDecorator('city', {
                                            initialValue: "",
                                            rules: [
                                                { required: couponTypeStatus === 1, message: '请选择地区范围!' }
                                            ]
                                        })(
                                            <Select style={{ width: "100%", float: "right" }} disabled={disabledFlag}
                                                    placeholder="请选择地区范围"
                                                    onChange={(val) => this.handleSelectChange(val, "city")}>
                                                {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                                            </Select>
                                        )}
                                    </Form.Item>

                                    <Form.Item
                                        {...formItemLayout}
                                        label="是否转赠"
                                    >
                                        {getFieldDecorator('giveType', {
                                            valuePropName: "checked"
                                        })(
                                            <Checkbox disabled={disabledFlag}>不可转赠 (勾选后, 该红包不可转赠)</Checkbox>
                                        )}
                                    </Form.Item>

                                </Form>
                            </div>
                        </Modal>
                        : null
                }
            </div>

        )
    }
}

export default Form.create()(Sample)