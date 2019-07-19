import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Form, Input, Select, DatePicker, Radio } from "antd"
import ProvinceSelect from '../../components/provinceSelect';
import moment from "moment"
import RemarksValidator from "../../components/remarksValidator"

const RadioGroup = Radio.Group;
const FormItem = Form.Item;
const Option = Select.Option;
const formItemLayout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 14 },
};

const styles = {
    inputCss: {
        width: "100%",
    },
    tipsTitle: {
        color: "#C70000",
        fontSize: "0.9em",
    },
}

/**
 * pageType // 1=分仓创建, 2=审核前，分仓可编辑, 3=财务审批, 4=审核后，仅总仓管理员/供应链用户可编辑
 */
@Form.create()
class RestoreAccountModal extends Component {
    constructor(props) {
        super(props)
        this.state = {
            citySValue: [],//选择的城市
        }
    }

    componentDidMount() {
        const { currentItem, form: { setFieldsValue } } = this.props
        if (currentItem.pageType === 2 || currentItem.pageType === 3 || currentItem.pageType === 4) {
            setFieldsValue({
                planName: currentItem.planName,
                productId: currentItem.productId,
                planNum: String(currentItem.planNum),
                supplierId: currentItem.supplierId,
                price: currentItem.price,
                totalPrice: currentItem.totalPrice,
                deliveryDate: currentItem.deliveryDate ? moment(currentItem.deliveryDate) : "",
                remarks: currentItem.remarks,
                approvalNum: currentItem.approvalNum,
                status: currentItem.status || undefined,
            })
        }
    }


    okHandler = () => {
        const { onOk, form: { setFields }, currentItem: { pageType } } = this.props;
        this.props.form.validateFields((err, values) => {
            let errorFlag = false
            // if (!(values.region && values.region[0] && values.region[1])) {
            //     setFields({
            //         region: {
            //             errors: [new Error("请选择所在地域")],
            //         }
            //     })
            //     errorFlag = true
            // }
            if (err) {
                for (var i in values) {
                    if (pageType === 1 || pageType === 2) {
                        if ((i !== "supplierId" || i !== "price" || i !== "totalPrice") && !values[i]) {
                            errorFlag = true
                        }
                    } else if (pageType === 3) {
                        if ((i === "status" || i === "approvalNum" || i === "remarks") && !values[i]) {
                            errorFlag = true
                        }
                    } else if (pageType === 4) {
                        if ((i === "supplierId" || i === "price" || i === "totalPrice" || i === "remarks") && !values[i]) {
                            errorFlag = true
                        }
                    }
                }

            }
            if (errorFlag) {
                return
            }
            onOk(values)
        });
    }
    NumberValidator = (rule, value, callback) => {
        if (value) value = String(value).replace(/^[^1-9]|[^0-9]*$/g, "")
        if (Number(value) > 10000) value = "10000"
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    FloatValidator = (rule, value, callback) => {
        const { currentItem: { pageType }, form: { getFieldValue, setFields } } = this.props

        if (value) value = String(value).replace(/[^0-9.]/g, "")
        if (value && rule.field === "price" && Number(value) > 100000) {
            value = "100000"
        }
        if (!/^[1-9]+\d*(\.\d{1,2})?$|^0\.([1-9]|\d[1-9])$/.test(value) && pageType === 4) {
            callback("格式要求: 只能输入大于0的正整数或者两位小数")
            this.props.form.setFields({
                totalPrice: {
                    value: "",
                    errors: [new Error("请填写单价")]
                }
            })
            return
        }
        let params = { [rule.field]: value }
        if (rule.field === "price") {
            params = { ...params, totalPrice: (getFieldValue("approvalNum") * value).toFixed(2) }
        }
        this.props.form.setFieldsValue(params)
        callback()
    }

    disabledDate = (current) => {
        // Can not select days before today and yesterday
        return current && current < moment(new Date()).add(-1, 'days');
    }

    setValue = (val, id) => {
        const { dispatch, dataObj: { list } } = this.props
        let newList = list
        newList.forEach(item => {
            if (item.id === id) {
                item.imgList = val
            }
        })
        dispatch({
            type: "batteryLose/set",
            payload: {
                list: newList
            }
        })
    }

    render() {
        const { currentItem, hideModal, form, loading } = this.props
        const { citySValue } = this.state
        const { getFieldDecorator, getFieldValue } = form
        const { pageType } = currentItem
        const loadingFlag = currentItem ? loading.effects[`batteryLose/${pageType === 1 ? "create" : "update"
            }`] : false
        return (
            <div>
                {
                    currentItem && (
                        <Modal
                            title={<div>
                                <p><b>{`${pageType === 1 ? "申请" : "审批"}恢复账号`}</b></p>
                                <p style={styles.tipsTitle}>请确认恢复账号申请流程发起!</p>
                            </div>}
                            visible={currentItem}
                            onOk={this.okHandler}
                            confirmLoading={loadingFlag}
                            onCancel={hideModal}
                            maskClosable={false}
                        >
                            <Form horizontal onSubmit={this.okHandler}>
                                <FormItem
                                    {...formItemLayout}
                                    label="月卡订单号"
                                >
                                    {
                                        getFieldDecorator('planName', {
                                            rules: [
                                                { required: pageType === 1 || pageType === 2, message: "请填写月卡订单号, 位数最多50位", whitespace: true, max: 50 },
                                            ]
                                        })(<Input style={styles.inputCss} placeholder="请填写月卡订单号" disabled={pageType === 3 || pageType === 4 || loadingFlag} />)
                                    }
                                </FormItem>
                                {/* <FormItem
                                    {...formItemLayout}
                                    label="产品类型"
                                >
                                    {
                                        getFieldDecorator('productId', {
                                            initialValue: "",
                                            rules: [
                                                { required: pageType === 1 || pageType === 2, message: "请选择产品类型" }
                                            ]
                                        })(
                                            <Select style={styles.inputCss} disabled={pageType === 3 || pageType === 4 || loadingFlag}>
                                                {productList.map(o => <Option value={o.value}>{o.name}</Option>)}
                                            </Select>
                                        )
                                    }
                                </FormItem> */}
                                <FormItem
                                    {...formItemLayout}
                                    label="计划数量"
                                >
                                    {
                                        getFieldDecorator('planNum', {
                                            rules: [
                                                { required: pageType === 1 || pageType === 2, message: "请填写计划数量", whitespace: true },
                                                { validator: this.NumberValidator, }
                                            ]
                                        })(<Input style={styles.inputCss} placeholder="请填写计划数量" disabled={pageType === 3 || pageType === 4 || loadingFlag} />)
                                    }
                                </FormItem>
                                {/* <FormItem
                                    {...formItemLayout}
                                    label="供应商"
                                >
                                    {
                                        getFieldDecorator('supplierId', {
                                            initialValue: "",
                                            rules: [
                                                { required: pageType === 4, message: "请选择供应商" }
                                            ]
                                        })(
                                            <Select style={styles.inputCss} disabled={pageType !== 4 || loadingFlag}>
                                                {supplierList.map(o => <Option value={o.value}>{o.name}</Option>)}
                                            </Select>
                                        )
                                    }
                                </FormItem> */}
                                <FormItem
                                    {...formItemLayout}
                                    label="产品单价"
                                >
                                    {
                                        getFieldDecorator('price', {
                                            rules: [
                                                { required: pageType === 4, message: "请填写单价", whitespace: true },
                                                { validator: this.FloatValidator, }
                                            ]
                                        })(<Input
                                            style={styles.inputCss}
                                            placeholder="请填写产品单价"
                                            disabled={pageType !== 4 || loadingFlag}
                                            addonAfter={<div>元</div>}
                                        />)
                                    }
                                </FormItem>
                                <FormItem
                                    {...formItemLayout}
                                    label="总计"
                                >
                                    {
                                        getFieldDecorator('totalPrice', {
                                            rules: [
                                                { required: pageType === 4, message: "请填写单价", whitespace: true },
                                                { validator: this.FloatValidator, }
                                            ]
                                        })(<Input
                                            style={styles.inputCss}
                                            placeholder="请填写单价"
                                            disabled={pageType !== 4 || loadingFlag}
                                            readOnly={pageType === 4}
                                            addonAfter={<div>元</div>}
                                        />)
                                    }
                                </FormItem>
                                <FormItem
                                    {...formItemLayout}
                                    label="交货日期"
                                >
                                    {
                                        getFieldDecorator('deliveryDate', {
                                            rules: [
                                                { required: pageType === 1 || pageType === 2, message: "请填写交货日期" },
                                            ]
                                        })(
                                            <DatePicker
                                                disabled={pageType === 3 || pageType === 4 || loadingFlag}
                                                placeholder="请填写交货日期"
                                                disabledDate={this.disabledDate}
                                                showTime={{
                                                    hideDisabledOptions: true,
                                                    defaultValue: [moment('00:00:00', 'HH:mm:ss'), moment('11:59:59', 'HH:mm:ss')],
                                                }}
                                                format="YYYY-MM-DD HH:mm:ss"
                                            />
                                        )
                                    }
                                </FormItem>
                                {
                                    (pageType === 3 || pageType === 4) && (
                                        <FormItem
                                            {...formItemLayout}
                                            label="审批"
                                        >
                                            {
                                                getFieldDecorator('status', {
                                                    rules: [
                                                        { required: true, message: "请选择审批状态" },
                                                    ]
                                                })(
                                                    <RadioGroup disabled={pageType === 4 || loadingFlag}>
                                                        <Radio value={1}>审批通过</Radio>
                                                        <Radio value={2}>审批不通过</Radio>
                                                    </RadioGroup>
                                                )
                                            }
                                        </FormItem>
                                    )
                                }
                                {
                                    (pageType === 3 || pageType === 4) && getFieldValue("status") === 1 && (
                                        <FormItem
                                            {...formItemLayout}
                                            label="审批数量"
                                        >
                                            {
                                                getFieldDecorator('approvalNum', {
                                                    initialValue: currentItem.approvalNum !== null ? currentItem.approvalNum : currentItem.planNum,
                                                    rules: [
                                                        { required: true, message: "请填写审批数量", whitespace: true },
                                                        { validator: this.NumberValidator, }
                                                    ]
                                                })(<Input style={styles.inputCss} placeholder="请填写审批数量" disabled={pageType === 4 || loadingFlag} />)
                                            }
                                        </FormItem>
                                    )
                                }
                                {
                                    (pageType === 3 || pageType === 4) && (
                                        <RemarksValidator
                                            message="请填写备注, 字数最多120位"
                                            loadingFlag={loadingFlag}
                                            required={pageType === 3 || pageType === 4}
                                            form={form}
                                            inputCounts={currentItem.remarks}
                                        />
                                    )
                                }
                            </Form>
                        </Modal>
                    )
                }
            </div>
        )
    }
}

RestoreAccountModal.propTypes = {

}

export default RestoreAccountModal