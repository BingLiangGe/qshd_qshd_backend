import React from 'react'
import PropTypes from 'prop-types'
import { Row, Col, Form, Input, Modal, Button, Radio, Select, Tooltip, Icon, message, Checkbox } from 'antd'
import ProvinceSelect from "../../components/provinceSelect"
import RemarksValidator from "../../components/remarksValidator"
import AddItem from "./addItem"

const FormItem = Form.Item
const RadioGroup = Radio.Group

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

const inputStyle = {
    width: 60,
    margin: '0 4px'
}

const initDeposit = {
    "depositFee": '',
    "serviceFee": '',
    "days": '',
    "startScore": '',
    "endScore": ''
}

@Form.create()
class MyModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            echelon: {
                depositType: 0,
                limitUserType: 0,
                userLimitTimes: '',
                limitTotalTimes: '',
                depositList: [{ ...initDeposit }]
            }
        }
    }

    componentDidMount() {
        const { data } = this.props
        const { form: { setFieldsValue } } = this.props
        if (data && data.id) {
            const propsData = data.id
            const sv = !propsData.province && !propsData.city ? [] : [propsData.province, propsData.city]
            let obj = {
                channel: /[0-9]/g.test(propsData.channel) ? propsData.channel : "",
                name: propsData.name,
                price: propsData.price !== null ? String(propsData.price) : undefined,
                deposit: propsData.deposit !== null ? String(propsData.deposit) : undefined,
                discountType: propsData.discountType,
                serviceType: propsData.serviceType,
                // TODO 收费管理 -> 添加规则和修改规则里增加是否免押金选项(暂不需上线, 撤回代码)
                // free: propsData.free,
                purchaseLimit: propsData.purchaseLimit !== null ? String(propsData.purchaseLimit) : undefined,
                beOverdueFee: propsData.beOverdueFee !== null ? String(propsData.beOverdueFee) : undefined,
                beOverdueNub: propsData.beOverdueNub !== null ? String(propsData.beOverdueNub) : undefined,
                costRule: propsData.costRule,
                province: sv,
                // promotionList: propsData.promotionList,
                // giveList: propsData.giveList
                isShowTotalPrice: propsData.isShowTotalPrice === 1
            }
            const { depositType, limitUserType, userLimitTimes, limitTotalTimes, depositList } = propsData
            this.setState({echelon: {depositType, limitUserType, userLimitTimes, limitTotalTimes, depositList: depositList && depositList.length ? depositList : [{ ...initDeposit }]}})
            // this.area && sv.length ? this.area.setValue(sv) : null
            setFieldsValue(obj)
        }
    }

    nameValidator = (rule, value, callback) => {
        if (value) value = value.substr(0, 100)
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    priceValidator = (rule, value, callback) => {
        if (value) value = String(value).replace(/[^0-9\.]/ig, "")
        if (!/^[0-9]{1,5}([.]\d{1,2})?$/.test(value)) {
            callback("请输入合法的数字, 小于10万, 最多两位小数")
            return
        }
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    purchaseLimitValidator = (rule, value, callback) => {
        if (value) value = String(value).replace(/[^0-9\.]/ig, "")
        if (!/^(0|[1-9][0-9]*)$/.test(value)) {
            callback("请输入正确的数字")
            return
        }
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    beOverdueNubValidator = (rule, value, callback) => {
        if (value) value = String(value).replace(/[^0-9\.]/ig, "")
        if (!/^\+?[1-9][0-9]{0,5}$/.test(value) || (value < 3)) {
            callback("请输入合法的数字, 最少3天, 小于10万的正整数")
            return
        }
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    promotionChange = (e) => {
        const { form: { setFields } } = this.props
        if (e) {
            setFields({
                promotionList: {
                    errors: [new Error(e)]
                }
            })
        } else {
            const promotes = this.promote ? this.promote.getRules() : null
            setFields({
                promotionList: {
                    value: promotes,
                    errors: null
                }
            })
        }
    }

    giveChange = (e) => {
        const { form: { setFields } } = this.props
        if (e) {
            setFields({
                giveList: {
                    errors: [new Error(e)]
                }
            })
        } else {
            const gives = this.give ? this.give.getRules() : null
            setFields({
                giveList: {
                    value: gives,
                    errors: null
                }
            })
        }

    }

    showTotalProceChange = e => {
        const { form: { setFields } } = this.props
        setFields({ isShowTotalPrice: { value: e.target.value ? 1 : 0, erros: null } })
    }

    okHandler = () => {
        const { onOk, data, form: { validateFields, setFields } } = this.props
        const propsData = data.id
        validateFields((err, values) => {
            const { discountType } = values
            let errFlag = false
            for (let i in err) {
                if (err[i] && (i !== "promotionList" && i !== "giveList")) {
                    errFlag = true
                    return
                }
            }
            if (errFlag) return
            const promotes = this.promote ? this.promote.getRules() : null
            const gives = this.give ? this.give.getRules() : null
            if (discountType === 1) {
                if (!promotes || !promotes.length) {
                    message.warning('至少需要一个收费价格')
                    return
                }
                const has = promotes.find(v => v.prive === 0 || v.num === 0)
                if (has) {
                    message.warning('单价或者单位不可以为0')
                    return
                }
                // 收费价格设置项校验
                // if (this.state.error && this.state.error.promotionList) {
                //     setFields({
                //         promotionList: {
                //             errors: [new Error("请填写促销价格")]
                //         }
                //     })
                //     return
                // }
                values.promotionList = promotes.map(v => ({ fee: v.price, num: v.num }))
            }

            if (discountType === 2) {
                if (!gives || !gives.length) {
                    message.warning('至少需要一个收费价格')
                    return
                }
                const has = gives.find(v => v.prive === 0 || v.num === 0)
                if (has) {
                    message.warning('单价或者单位不可以为0')
                    return
                }
                // 收费价格设置项校验
                // if (this.state.error && this.state.error.giveList) {
                //     setFields({
                //         giveList: {
                //             errors: [new Error("请填写促销价格")]
                //         }
                //     })
                //     return
                // }
                values.giveList = gives.map(v => ({ fullNum: v.price, giveNum: v.num }))
            }

            values = {
                ...values,
                province: values.province[0],
                city: values.province[1],
                isShowTotalPrice: values.isShowTotalPrice ? 1 : 0,
                ...this.state.echelon
            }
            propsData ? values.id = propsData.id : null
            onOk(values)
        })
    }
    enableEchelon = (e) => {
        this.setEchelon({
            depositType: e.target.checked ? 1 : 0
        })
    }
    setDepositItem(index, key, value) {
        const {depositList} = this.state.echelon
        depositList[index][key] = value
        this.setEchelon({depositList: [...depositList]})
    }
    setEchelon(echelon) {
        this.setState({
            echelon: {
                ...this.state.echelon,
                ...echelon
            }
        })
    }
    addDeposit = () => {
        this.setEchelon({
            depositList: [...this.state.echelon.depositList, { ...initDeposit }]
        })
    }
    deleteDeposit(index) {
        const {depositList} = this.state.echelon
        depositList.splice(index, 1)
        this.setEchelon({ depositList: [...depositList] })
    }
    render() {
        const { data, handleCancel, loading, feeStandard, form } = this.props
        const { echelon } = this.state
        const checked = echelon.depositType === 1
        const { getFieldDecorator, getFieldValue } = form
        const flag = data.id
        const loadingFlag = loading.effects[`feeStandard/${flag ? "editItem" : "add"}`]
        return (
            <Modal
                width="60%"
                title={`${flag ? "编辑" : "添加"}收费模式`}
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
                        label="渠道配置"
                    >
                        {
                            getFieldDecorator('channel', {
                                initialValue: "",
                                rules: [
                                    { required: true, message: "请选择渠道配置" }
                                ]
                            })(
                                <Select>
                                    <Option value="">请选择渠道</Option>
                                    <Option value={0}>骑士换电</Option>
                                    <Option value={1}>美团</Option>
                                </Select>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="收费名称"
                    >
                        {
                            getFieldDecorator('name', {
                                rules: [
                                    { required: true, message: "请输入收费名称, 长度最大100位", whitespace: true, max: 100 },
                                    { validator: this.nameValidator }
                                ]
                            })(
                                <Input placeholder="请输入收费名称, 长度最大100位" disabled={loadingFlag} />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="收费地区"
                    >
                        {
                            getFieldDecorator('province', {
                                rules: [
                                    { required: true, message: "请选择收费地区" }
                                ]
                            })(
                                <ProvinceSelect
                                    ref={d => this.area = d}
                                    onChange={this.areaChange}
                                    placeholder="请选择收费地区"
                                />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="服务类型"
                    >
                        {
                            getFieldDecorator('serviceType', {
                                initialValue: 0,
                                rules: [
                                    { required: true, message: "请选择服务类型" }
                                ]
                            })(
                                <RadioGroup>
                                    <Radio value={0}>单电</Radio>
                                    <Radio value={1}>双电</Radio>
                                </RadioGroup>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="基础单价"
                    >
                        {
                            getFieldDecorator('price', {
                                rules: [
                                    { required: true, message: "请填写基础单价" },
                                    { validator: this.priceValidator }
                                ]
                            })(
                                <Input placeholder="请填写基础单价" addonAfter="元/天" />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="押金定价"
                    >
                        {
                            getFieldDecorator('deposit', {
                                rules: [
                                    { required: true, message: "请填写缴纳押金" },
                                    { validator: this.priceValidator }
                                ]
                            })(
                                <Input placeholder="请填写缴纳押金" addonAfter="元" />
                            )
                        }
                    </FormItem>
                    <FormItem
                        colon={false}
                        {...formItemLayout}
                        label=" "
                    >
                        <div><Checkbox checked={checked} onChange={this.enableEchelon}>启用梯次押金</Checkbox></div>
                        {
                            checked && (
                                <div>
                                    {echelon.depositList.map((item, index) => (
                                        <div>
                                            #{index + 1}<Input value={item.startScore} onChange={e => this.setDepositItem(index, 'startScore', e.target.value)} type="number" style={inputStyle} />
                                            至<Input value={item.endScore} onChange={e => this.setDepositItem(index, 'endScore', e.target.value)} type="number" style={inputStyle} />
                                            押金<Input value={item.depositFee} onChange={e => this.setDepositItem(index, 'depositFee', e.target.value)} type="number" style={inputStyle} />
                                            免押服务费<Input value={item.serviceFee} onChange={e => this.setDepositItem(index, 'serviceFee', e.target.value)} type="number" style={inputStyle} />
                                            元/<Input value={item.days} onChange={e => this.setDepositItem(index, 'days', e.target.value)} type="number" style={inputStyle} />天
                                            {
                                                echelon.depositList.length === index + 1 && <span>
                                                    <Button type="primary" ghost style={{ marginLeft: 10 }} onClick={this.addDeposit}>增加</Button>
                                                    {echelon.depositList.length > 1 && <Button onClick={() => this.deleteDeposit(index)} type="primary" ghost style={{ marginLeft: 10 }}>删除</Button>}
                                                </span>
                                            }
                                        </div>
                                    ))}
                                    <p style={{ color: '#ccc', lineHeight: '24px' }}>
                                        说明：启用梯次押金后，用户可以选择金额缴纳押金或选择梯次缴纳押金（用户芝麻信用分允许范围内最优惠押金金额）。配置为0至0，押金0.00元为免押模式。
                                    </p>
                                    <div>单个用户允许次数<Input value={echelon.userLimitTimes} onChange={e => this.setEchelon({userLimitTimes: e.target.value})} type="number" style={{ width: 100, margin: '0 4px' }} />次/人</div>
                                    <p style={{ color: '#ccc', lineHeight: '24px' }}>
                                        说明：允许单个用户购买延押服务的次数，"0"为不限定次数。
                                    </p>
                                    <div>限定用户总数<Input value={echelon.limitTotalTimes} onChange={e => this.setEchelon({limitTotalTimes: e.target.value})} type="number" style={{ width: 100, margin: '0 4px' }} />人</div>
                                    <p style={{ color: '#ccc', lineHeight: '24px' }}>
                                        说明：当前地区可参与购买总人数，"0"为不限制。
                                    </p>
                                    <div>限定用户类型<Select value={echelon.limitUserType} onChange={limitUserType => this.setEchelon({limitUserType})} placeholder="请选择用户类型" style={{ display: 'inline-block', width: 100, margin: '0 4px' }}>
                                        <Option value={0}>全部用户</Option>
                                        <Option value={1}>新用户</Option>
                                        <Option value={2}>老用户</Option>
                                    </Select>人</div>
                                    <p style={{ color: '#ccc', lineHeight: '24px' }}>
                                        说明：限定该地区自费用户类型。如配置为新用户，则仅限新用户才可以购买延押服务。
                                    </p>
                                </div>
                            )
                        }
                    </FormItem>
                    {/* TODO 收费管理 -> 添加规则和修改规则里增加是否免押金选项(暂不需上线, 撤回代码)*/}
                    {/*<FormItem*/}
                    {/*    {...formItemLayout}*/}
                    {/*    label="是否免押金"*/}
                    {/*>*/}
                    {/*    {*/}
                    {/*        getFieldDecorator('free', {*/}
                    {/*            initialValue: 0,*/}
                    {/*            rules: [*/}
                    {/*                { required: true, message: "请选择是否免押金" }*/}
                    {/*            ]*/}
                    {/*        })(*/}
                    {/*            <RadioGroup>*/}
                    {/*                <Radio value={0}>不免押金</Radio>*/}
                    {/*                <Radio value={1}>免押金</Radio>*/}
                    {/*            </RadioGroup>*/}
                    {/*        )*/}
                    {/*    }*/}
                    {/*</FormItem>*/}
                    <FormItem
                        {...formItemLayout}
                        label="优惠信息"
                    >
                        {
                            getFieldDecorator('discountType', {
                                initialValue: 0,
                                rules: [
                                    { required: true, message: "请选择优惠信息" }
                                ]
                            })(
                                <RadioGroup>
                                    <Radio value={0}>不享受</Radio>
                                    <Radio value={1}>促销价格</Radio>
                                    <Radio value={2}>满送优惠</Radio>
                                </RadioGroup>
                            )
                        }
                    </FormItem>

                    {
                        getFieldValue("discountType") === 1 ?
                            <FormItem
                                {...formItemLayout}
                                label="促销价格"
                            >
                                {
                                    getFieldDecorator('promotionList')(
                                        <AddItem
                                            type={1}
                                            ref={d => this.promote = d}
                                            defaultValue={data && data.id ? data.id.promotionList : []}
                                            statusChange={this.promotionChange}
                                        />
                                    )
                                }
                            </FormItem>
                            : null
                    }
                    {
                        getFieldValue("discountType") === 1 ?
                            <FormItem
                                {...formItemLayout}
                                colon={false}
                                label=" "
                            >
                                {
                                    getFieldDecorator('isShowTotalPrice', { valuePropName: 'checked', initialValue: data && data.id && data.id.isShowTotalPrice })(
                                        <Checkbox onChange={this.showTotalProceChange}>
                                            显示原价。勾选后，客户端以删除线的形式显示原价
                                        </Checkbox>
                                    )
                                }
                            </FormItem>
                            : null
                    }
                    {
                        getFieldValue("discountType") === 2 ?
                            <FormItem
                                {...formItemLayout}
                                label="满送优惠"
                            >
                                {
                                    getFieldDecorator('giveList')(
                                        <AddItem
                                            type={2}
                                            ref={d => this.give = d}
                                            defaultValue={data && data.id ? data.id.giveList : []}
                                            statusChange={this.giveChange}
                                        />
                                    )
                                }
                            </FormItem>
                            : null
                    }

                    <FormItem
                        {...formItemLayout}
                        label={(
                            <span>
                                每人限购&nbsp;
                                <Tooltip
                                    title={
                                        <div>
                                            每人限购的数量,
                                            <div>
                                                <span
                                                    style={{ color: "#f04134" }}>0 </span>为不限制数量
                                            </div>
                                        </div>
                                    }>
                                    <Icon type="question-circle-o" />
                                </Tooltip>
                            </span>
                        )}
                    >
                        {
                            getFieldDecorator('purchaseLimit', {
                                rules: [
                                    { required: true, message: "请填写每人限购" },
                                    { validator: this.purchaseLimitValidator }
                                ]
                            })(
                                <Input placeholder="请填写每人限购" addonAfter="张/人" />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="逾期占用价格"
                    >
                        {
                            getFieldDecorator('beOverdueFee', {
                                rules: [
                                    { required: true, message: "请填写逾期占用价格" },
                                    { validator: this.priceValidator }
                                ]
                            })(
                                <Input placeholder="请填写逾期占用价格" addonAfter="元" />
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="逾期宽限天数"
                    >
                        {
                            getFieldDecorator('beOverdueNub', {
                                rules: [
                                    { required: true, message: "请填写逾期宽限天数" },
                                    { validator: this.beOverdueNubValidator }
                                ]
                            })(
                                <Input placeholder="请填写逾期宽限天数" addonAfter="天" />
                            )
                        }
                    </FormItem>
                    <RemarksValidator
                        formItemLayout={formItemLayout}
                        label="费用规则"
                        message="请填写费用规则, 字数最多500位"
                        loadingFlag={loadingFlag}
                        name="costRule"
                        form={form}
                        propsTotal={500}
                    />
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
