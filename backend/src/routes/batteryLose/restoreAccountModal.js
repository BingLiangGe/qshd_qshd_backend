import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Form, Input, Select, Button, Radio, Row, Col } from "antd"
import ProvinceSelect from '@/components/provinceSelect';
import moment from "moment"
import RemarksValidator from "@/components/remarksValidator"
import UploadImage from "@/components/UploadImage"
import { api } from '@/services/batteryLose';
import ViewImages from "../../components/ViewImages"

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
 * pageType // 1=申请恢复账号, 2=审核恢复账号
 */
@Form.create()
class RestoreAccountModal extends Component {
    constructor(props) {
        super(props)
        this.state = {
            fileList: [], //图片列表
        }
    }

    componentDidMount() {
        const { currentItem, form: { setFieldsValue } } = this.props
        const { depositCompanyOrderNos, pageType, readonly, status, auditReason } = currentItem
        if (pageType === 1) {
            setFieldsValue({
                orderNos: currentItem.orderNos,
                depositComapanyOrderNos: currentItem.depositComapanyOrderNos,
                depositOrderNos: currentItem.depositOrderNos,
                money: String(currentItem.money || "0"),
                remainderDay: String(currentItem.remainderDay || "0"), // 添加的天数
                // refundReason: currentItem.lossRemake,
                remainderCompanyMoney: String(currentItem.remainderCompanyMoney || 0),
            })
        } else if (pageType === 2) {
            let obj = {
                // userNickname: depositCompanyOrderNos ? currentItem.companyName : currentItem.userNickname,
                finalRefundFee: String(currentItem.finalRefundFee || 0),
                companyFee: String(currentItem.companyFee),
                cardDay: String(currentItem.cardDay),
            }
            if (readonly) {//1待审核，2审核通过，3审核不通过，4已退款
                obj.status = status === 1 || status === 4 ? "" : status
                obj.auditReason = auditReason
            }
            setFieldsValue(obj)
        }

    }


    okHandler = () => {
        const { onOk, form: { setFields }, currentItem: { pageType, sno, userId, userMobile, userName, remainderDayInfo, remainderDay } } = this.props;
        this.props.form.validateFields((err, values) => {
            let errorFlag = false
            if (err) {
                errorFlag = true
            }
            if (errorFlag) {
                return
            }
            values = { ...values, barCode: sno, userId }
            if (pageType === 1) {
                values = { ...values, userMobile, userName, remainderDay: parseInt(remainderDay), remainderDayInfo }
            }
            onOk(values)
        });
    }
    NumberValidator = (rule, value, callback) => {
        if (value) value = String(value).replace(/^[^0-9]?|[^0-9]*$/g, "")
        if (Number(value) > 10000) value = "10000"
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    FloatValidator = (rule, value, callback) => {
        const { form: { getFieldValue, setFields } } = this.props
        if (value) value = String(value).replace(/[^0-9.]/g, "")
        if (value && Number(value) > 100000) {
            value = "100000.00"
        }
        if (!/^[1-9]+\d*(\.\d{1,2})?$|^0\.([1-9]|\d[1-9])$|^0$/.test(value)) {
            callback("格式要求: 只能输入0或者大于0的正整数或者两位小数")
            this.props.form.setFields({
                totalPrice: {
                    value: "",
                    errors: [new Error("请填写单价")]
                }
            })
            return
        }
        let params = { [rule.field]: String(value) }
        this.props.form.setFieldsValue(params)
        callback()
    }

    disabledDate = (current) => {
        // Can not select days before today and yesterday
        return current && current < moment(new Date()).add(-1, 'days');
    }

    setValue = ({ ImgList, remove }) => {
        this.setState({ fileList: ImgList })
    }

    renderApply = () => {
        const { currentItem, form, loading } = this.props
        const { fileList } = this.state
        const { pageType, isCompany, lossRemake, remainderCompanyMoney } = currentItem
        const { getFieldDecorator, getFieldValue } = form
        const loadingFlag = loading.effects[`batteryLose/apply`]

        return (
            <Form horizontal onSubmit={this.okHandler}>
                <FormItem
                    {...formItemLayout}
                    label="月卡订单号"
                >
                    {
                        getFieldDecorator('orderNos', {
                            rules: [
                                { required: false, message: "该月卡订单号为空, 不能提交", whitespace: true },
                            ]
                        })(
                            // <Input style={styles.inputCss} disabled={true} />
                            <div style={{ overflowWrap: "break-word" }}>{currentItem.orderNos && currentItem.orderNos[currentItem.orderNos.length - 1] === "," ? currentItem.orderNos.substr(0, currentItem.orderNos.length - 1) : currentItem.orderNos}</div>
                        )
                    }
                </FormItem>

                {
                    isCompany ?
                        <FormItem
                            {...formItemLayout}
                            label="企业保证金订单号"
                        >
                            {
                                getFieldDecorator('depositComapanyOrderNos', {
                                    rules: [
                                        { required: true, message: "企业保证金订单号为空, 不能提交", whitespace: true },
                                    ]
                                })(
                                    // <Input style={styles.inputCss} disabled={true} />
                                    <div style={{ overflowWrap: "break-word" }}>{
                                        currentItem.depositComapanyOrderNos ?
                                            currentItem.depositComapanyOrderNos[currentItem.depositComapanyOrderNos.length - 1] === "," ? currentItem.depositComapanyOrderNos.substr(0, currentItem.depositComapanyOrderNos.length - 1) : currentItem.depositComapanyOrderNos
                                            : null
                                    }</div>
                                )
                            }
                        </FormItem>
                        :
                        <FormItem
                            {...formItemLayout}
                            label="押金订单号"
                        >
                            {
                                getFieldDecorator('depositOrderNos', {
                                    rules: [
                                        { required: true, message: "押金订单号为空, 不能提交", whitespace: true },
                                    ]
                                })(<Input style={styles.inputCss} disabled={true} />)
                            }
                        </FormItem>
                }

                {
                    !isCompany ?
                        <FormItem
                            {...formItemLayout}
                            label="添加的天数"
                        >
                            {
                                getFieldDecorator('remainderDay', {
                                    rules: [
                                        { message: "请填写添加的天数" },
                                        { validator: this.NumberValidator, }
                                    ]
                                })(<Input
                                    style={styles.inputCss}
                                    placeholder="请填写添加的天数"
                                    disabled={true}
                                    addonAfter={<div>天</div>}
                                />)
                            }
                        </FormItem>
                        :
                        null

                }

                {
                    remainderCompanyMoney ?
                        <FormItem
                            {...formItemLayout}
                            label="企业余额"
                        >
                            {
                                getFieldDecorator('remainderCompanyMoney', {
                                    rules: [
                                        { message: "请填写企业余额", whitespace: true },
                                        { validator: this.FloatValidator, }
                                    ]
                                })(<Input
                                    style={styles.inputCss}
                                    placeholder="请填写企业余额"
                                    disabled={true}
                                    addonAfter={<div>元</div>}
                                />)
                            }
                        </FormItem>
                        :
                        null

                }

                <FormItem
                    {...formItemLayout}
                    label="恢复押金"
                >
                    {
                        getFieldDecorator('money', {
                            rules: [
                                { message: "请填写恢复押金", whitespace: true },
                                { validator: this.FloatValidator, }
                            ]
                        })(<Input
                            style={styles.inputCss}
                            placeholder="请填写恢复押金"
                            disabled={true}
                            addonAfter={<div>元</div>}
                        />)
                    }
                </FormItem>

                <FormItem
                    {...formItemLayout}
                    label="申请凭据"
                >
                    {
                        getFieldDecorator('applyImages', {
                            rules: [
                                { message: "请选择申请凭据" }
                            ]
                        })(
                            <UploadImage
                                fileList={fileList}
                                setValue={this.setValue}
                                pageType={2}
                                uploadImgQuery={api.uploadImg}
                                handleRemoveQuery={api.removeImg}
                                paramList={{
                                    lossRecordId: currentItem.id,
                                }}
                            />
                        )
                    }
                </FormItem>

                {
                    // refundReason
                    <RemarksValidator
                        name="refundReason"
                        message="请填写备注, 字数最多120位"
                        loadingFlag={loadingFlag}
                        required={false}
                        form={form}
                    // inputCounts={lossRemake}
                    />
                }

            </Form>
        )
    }

    renderAudit = () => {
        const { currentItem, form, loading } = this.props
        const { companyFee, cardDay, lossRemake, readonly, auditReason } = currentItem
        const { getFieldDecorator, getFieldValue } = form
        const loadingFlag = loading.effects[`batteryLose/audit`] || readonly
        return (
            <Form horizontal onSubmit={!readonly ? this.okHandler : false}>
                {/* <FormItem
                    {...formItemLayout}
                    label="恢复账号"
                >
                    {
                        getFieldDecorator('userNickname', {
                            rules: [
                                { required: true, message: "恢复账号必须存在" },
                            ]
                        })(<Input style={styles.inputCss} disabled={true} />)
                    }
                </FormItem> */}

                <FormItem
                    {...formItemLayout}
                    label="恢复押金"
                >
                    {
                        getFieldDecorator('finalRefundFee', {
                            rules: [
                                { required: true, message: "请填写恢复押金", whitespace: true },
                                { validator: this.FloatValidator, }
                            ]
                        })(<Input
                            style={styles.inputCss}
                            placeholder="请填写恢复押金"
                            disabled={loadingFlag}
                            addonAfter={<div>元</div>}
                        />)
                    }
                </FormItem>

                {
                    companyFee ?
                        <FormItem
                            {...formItemLayout}
                            label="恢复租金"
                        >
                            {
                                getFieldDecorator('companyFee', {
                                    rules: [
                                        { required: true, message: "请填写恢复租金", whitespace: true },
                                        { validator: this.FloatValidator, }
                                    ]
                                })(<Input
                                    style={styles.inputCss}
                                    placeholder="请填写恢复租金"
                                    disabled={loadingFlag}
                                    addonAfter={<div>元</div>}
                                />)
                            }
                        </FormItem>
                        : null
                }

                {
                    cardDay ?
                        <FormItem
                            {...formItemLayout}
                            label="添加的天数"
                        >
                            {
                                getFieldDecorator('cardDay', {
                                    rules: [
                                        { required: true, message: "请填写添加的天数", whitespace: true },
                                        { validator: this.NumberValidator, }
                                    ]
                                })(<Input
                                    style={styles.inputCss}
                                    placeholder="请填写添加的天数"
                                    disabled={loadingFlag}
                                    addonAfter={<div>天</div>}
                                />)
                            }
                        </FormItem>
                        : null
                }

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
                            <RadioGroup disabled={loadingFlag}>
                                <Radio value={2}>审批通过</Radio>
                                <Radio value={3}>审批不通过</Radio>
                            </RadioGroup>
                        )
                    }
                </FormItem>

                {
                    // refundReason
                    <RemarksValidator
                        name="auditReason"
                        message="请填写备注, 字数最多120位"
                        loadingFlag={loadingFlag}
                        inputCounts={readonly ? auditReason : 0}
                        required={true}
                        form={form}
                    // inputCounts={lossRemake}
                    />
                }

            </Form>
        )
    }

    renderRemainderDayInfo = (t) => {
        if (!t) return ""
        const newT = JSON.parse(t)
        let str = []
        Object.keys(newT).forEach((item, index) => {
            str.push(<div>{`${item}: ${newT[item]}`}</div>)
        })
        return <div style={{ textAlign: "left" }}>{str}</div>
    }

    render() {
        const { currentItem, hideModal, loading, dataObj: { applyImgs } } = this.props
        const { pageType, depositCompanyOrderNos, readonly } = currentItem
        const loadingFlag = currentItem ? loading.effects[`batteryLose/${pageType === 1 ? "apply" : "audit"
            }`] : false
        console.log(currentItem.remainderDayInfo);
        console.log("-------------------")
        return (
            <div>
                {
                    currentItem ? (
                        <Modal
                            title={<div>
                                <p><b>{`${pageType === 1 ? "申请" : readonly ? "查看" : "审批"}恢复`}</b></p>
                                {
                                    currentItem.pageType === 1 && <p style={styles.tipsTitle}>请确认恢复账号申请流程发起!</p>
                                }
                            </div>}
                            visible={currentItem}
                            onOk={this.okHandler}
                            confirmLoading={loadingFlag}
                            onCancel={hideModal}
                            maskClosable={readonly}
                            footer={
                                readonly ? null : [
                                    <Button key="back" onClick={hideModal}>取消</Button>,
                                    <Button key="submit" type="primary" onClick={this.okHandler} loading={loadingFlag}>确定</Button>,
                                ]}
                        >
                            {
                                pageType === 1 ?
                                    <div>
                                        <div>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>逾期天数: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.overdueDay !== null ? currentItem.overdueDay : "0"}</b> 天</Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>逾期金额: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.overdueFee !== null ? Number(currentItem.overdueFee).toFixed(2) : "0.00"}</b> 元</Col>
                                            </Row>
                                            {
                                                currentItem.remainderDayInfo ?
                                                    <Row>
                                                        <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>可补偿天数明细: </span></Col>
                                                        <Col span={14}>{this.renderRemainderDayInfo(currentItem.remainderDayInfo)}</Col>
                                                    </Row>
                                                    : null
                                            }
                                        </div>
                                        <div>
                                            {this.renderApply()}
                                        </div>
                                    </div>
                                    :
                                    <div>
                                        <div>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>恢复账号: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{(depositCompanyOrderNos ? (currentItem.amount && currentItem.cardDay ? `企业( ${currentItem.companyName} ), 个人( ${currentItem.userNickname} )` : `企业( ${currentItem.companyName} )`) : `个人( ${currentItem.userNickname} )`) || "0"}</b></Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>申请退回押金: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.amount || "0"}</b> 元</Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>逾期天数: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.overdueDay || "0"}</b> 天</Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>应扣除的逾期金额: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.overdueFee || "0"}</b> 元</Col>
                                            </Row>
                                            {/* <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>应退回押金或保证金: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.refundableAmount || "0"}</b> 元</Col>
                                            </Row> */}
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>扣除个人押金: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.depositOrderNos ? currentItem.amount : "0"}</b> 元</Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>扣除个人天数: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.cardDay || "0"}</b> 天</Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>扣除企业保证金: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.depositCompanyOrderNos ? currentItem.amount : "0"}</b> 元</Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>扣除企业月租: </span></Col>
                                                <Col span={14}><b style={{ paddingLeft: "5px" }}>{currentItem.companyFee || "0"}</b> 元</Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>申请凭证: </span></Col>
                                                {
                                                    applyImgs.length ?
                                                        <Col span={14}>{<ViewImages btnName="查看" imgMsg={applyImgs} btnTitle="查看照片" />}</Col>
                                                        :
                                                        <Col span={14}>无图片</Col>
                                                }
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{ textAlign: "right", paddingRight: "8px", marginBottom: "10px" }}><span style={{ color: "#333" }}>申请原因: </span></Col>
                                                <Col span={14}>{currentItem.refundReason || "---"}</Col>
                                            </Row>
                                        </div>
                                        <div>
                                            {this.renderAudit()}
                                        </div>
                                    </div>
                            }
                        </Modal>
                    )
                        :
                        null
                }
            </div>
        )
    }
}

RestoreAccountModal.propTypes = {

}

export default RestoreAccountModal