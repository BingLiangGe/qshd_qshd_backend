import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Form, Input, Select, Button, Radio, Row, Col } from "antd"
import moment from "moment"
import RemarksValidator from "@/components/remarksValidator"
import UploadImage from "@/components/UploadImage"
import { api } from '@/services/refundApplication'
import ViewImages from "../../components/ViewImages"
import ProvinceSelect from "../../components/provinceSelect"
import { wxIndexBankJson, wxIconIndex } from "@/configs/wxBankJson"

const RadioGroup = Radio.Group
const FormItem = Form.Item
const { Option, OptGroup } = Select
const formItemLayout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 14 }
}

const styles = {
    inputCss: {
        width: "100%"
    },
    tipsTitle: {
        color: "#C70000",
        fontSize: "0.9em"
    }
}


@Form.create()
class CustomModal extends Component {
    constructor(props) {
        super(props)
        this.state = {
            fileList: [] //图片列表
        }
    }

    componentDidMount() {
        const { currentItem, status, form: { setFieldsValue } } = this.props
        const data = currentItem
        if (data && status === "3") {
            const propsData = data
            const sv = !propsData.cardPrivnce && !propsData.cardCity ? [] : [propsData.cardPrivnce, propsData.cardCity]
            let obj = {
                cardName: propsData.cardName,
                cardNum: propsData.cardNum !== null ? String(propsData.cardNum) : undefined,
                bankCode: propsData.bankCode !== null ? String(propsData.bankCode) : undefined,
                cardOpenbank: propsData.cardOpenbank !== null ? String(propsData.cardOpenbank) : undefined,
                province: sv
            }

            // this.area && sv.length ? this.area.setValue(sv) : null
            setFieldsValue(obj)
        }

    }


    okHandler = () => {
        const { onOk, form: { setFields }, currentItem } = this.props
        this.props.form.validateFields((err, values) => {
            let errorFlag = false
            if (err) {
                errorFlag = true
            }
            if (errorFlag) {
                return
            }
            values = { ...values }
            if (status === "3") {
                const cardPrivnce = values.province[0]
                const cardCity = values.province[1]
                if (!cardPrivnce || !cardCity) {
                    setFields({
                        province: {
                            errors: [new Error("请选择开户区域")]
                        }
                    })
                    return
                }
                values = {
                    ...values,
                    cardPrivnce,
                    cardCity,
                    cardBank: wxIndexBankJson.filter(b => b.code === values.bankCode)[0].text
                }
            }
            onOk(values)
        })
    }

    setValue = ({ ImgList, remove }) => {
        this.setState({ fileList: ImgList })
    }

    nameValidator = (rule, value, callback) => {
        if (value) {
            value = value.substr(0, 20)
        }
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    cardNumValidator = (rule, value, callback) => {
        if (value) {
            value = value.replace(/[^0-9]*/, "")
            value = value.substr(0, 19)
        }
        this.props.form.setFieldsValue({ [rule.field]: value })
        callback()
    }

    renderAudit = () => {
        const { currentItem, form, loading, status } = this.props
        const { fileList } = this.state
        const { companyFee, cardDay, lossRemake, readonly, auditReason } = currentItem
        const { getFieldDecorator, getFieldValue } = form
        const loadingFlag = loading.effects[`batteryLose/audit`] || readonly
        return (
            <Form horizontal onSubmit={!readonly ? this.okHandler : false}>
                {
                    status === "3" ?
                        [
                            <FormItem
                                {...formItemLayout}
                                label="户名"
                            >
                                {
                                    getFieldDecorator('cardName', {
                                        rules: [
                                            { required: true, message: "请输入户名, 长度最大20位", whitespace: true, max: 20 },
                                            { validator: this.nameValidator }
                                        ]
                                    })(
                                        <Input placeholder="请输入户名, 长度最大20位" disabled={loadingFlag}/>
                                    )
                                }
                            </FormItem>,
                            <FormItem
                                {...formItemLayout}
                                label="卡号"
                            >
                                {
                                    getFieldDecorator('cardNum', {
                                        rules: [
                                            { required: true, message: "请输入卡号, 长度最大19位", whitespace: true, max: 19 },
                                            { validator: this.cardNumValidator }
                                        ]
                                    })(
                                        <Input placeholder="请输入卡号, 长度最大19位" disabled={loadingFlag}/>
                                    )
                                }
                            </FormItem>,
                            <FormItem
                                {...formItemLayout}
                                label="开户区域"
                            >
                                {
                                    getFieldDecorator('province', {
                                        rules: [
                                            { required: true, message: "请选择开户区域" }
                                        ]
                                    })(
                                        <ProvinceSelect
                                            ref={d => this.area = d}
                                            // onChange={this.areaChange}
                                            placeholder="请选择开户区域"
                                        />
                                    )
                                }
                            </FormItem>,
                            <FormItem
                                {...formItemLayout}
                                label="银行"
                            >
                                {
                                    getFieldDecorator('bankCode', {
                                        rules: [
                                            { required: true, message: "请选择开户银行" }
                                        ]
                                    })(
                                        <Select
                                            showSearch
                                            optionFilterProp="children"
                                        >
                                            {
                                                wxIconIndex.map((RItem) => {
                                                    const arr = wxIndexBankJson.filter(b => b.index === RItem)
                                                    return (
                                                        <OptGroup label={RItem}>
                                                            {
                                                                arr.map((item, index) => {
                                                                    return <Option
                                                                        value={item.code}>{item.text}</Option>
                                                                })
                                                            }
                                                        </OptGroup>
                                                    )
                                                })
                                            }
                                        </Select>
                                    )
                                }
                            </FormItem>,
                            <FormItem
                                {...formItemLayout}
                                label="开户网点"
                            >
                                {
                                    getFieldDecorator('cardOpenbank', {
                                        rules: [
                                            { required: true, message: "请输入开户网点, 长度最大20位", whitespace: true, max: 20 },
                                            { validator: this.nameValidator }
                                        ]
                                    })(
                                        <Input placeholder="请输入开户网点, 长度最大20位" disabled={loadingFlag}/>
                                    )
                                }
                            </FormItem>,
                            <FormItem
                                {...formItemLayout}
                                label="退款失败原因"
                            >
                                {
                                    getFieldDecorator('refundRemake')(
                                        <div>{currentItem.remake || "---"}</div>
                                    )
                                }
                            </FormItem>
                        ]
                        : null
                }
                <FormItem
                    {...formItemLayout}
                    label="审批"
                >
                    {
                        getFieldDecorator('applyStatus', {
                            initialValue: 2,
                            rules: [
                                { required: true, message: "请选择审批状态" }
                            ]
                        })(
                            <RadioGroup disabled={loadingFlag}>
                                <Radio value={2}>同意申请</Radio>
                                {
                                    status === "3" ? null :
                                        <Radio value={3}>拒绝申请</Radio>
                                }
                            </RadioGroup>
                        )
                    }
                </FormItem>
                <RemarksValidator
                    name="remake"
                    message="请填写备注, 字数最多120位"
                    loadingFlag={loadingFlag}
                    inputCounts={readonly ? auditReason : 0}
                    required={true}
                    form={form}
                />

                <FormItem
                    {...formItemLayout}
                    label="凭证"
                >
                    {
                        getFieldDecorator('applyImages', {
                            rules: [
                                { message: "请选择凭证" }
                            ]
                        })(
                            <UploadImage
                                fileList={fileList}
                                setValue={this.setValue}
                                pageType={2}
                                uploadImgQuery={api.aduitimg}
                                handleRemoveQuery={api.deleteApplyImgs}
                                paramList={{
                                    refundId: currentItem.id
                                }}
                            />
                        )
                    }
                </FormItem>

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
        const { currentItem, hideModal, loading, dataObj: { applyImgs }, status } = this.props
        const { pageType, depositCompanyOrderNos, readonly } = currentItem
        const loadingFlag = currentItem ? loading.effects[`refundApplication/approval`] : false

        return (
            <div>
                {
                    currentItem ? (
                            <Modal
                                title={<div>
                                    <p>
                                        <span>{`操作 - 用户: ${currentItem.userNickname}`} - </span>
                                        <b>{`${currentItem.refundType === 1 ? "押金" : "租金"}退款`}</b>
                                    </p>
                                </div>}
                                visible={currentItem}
                                onOk={this.okHandler}
                                confirmLoading={loadingFlag}
                                onCancel={hideModal}
                                maskClosable={!!readonly}
                                footer={
                                    readonly ? null : [
                                        <Button key="back" onClick={hideModal}>取消</Button>,
                                        <Button key="submit" type="primary" onClick={this.okHandler}
                                                loading={loadingFlag}>确定</Button>
                                    ]}
                            >
                                <div>
                                    {
                                        status === "3" ? null
                                            :
                                            <div>
                                                <Row>
                                                    <Col span={6} style={{
                                                        textAlign: "right",
                                                        paddingRight: "8px",
                                                        marginBottom: "10px"
                                                    }}><span style={{ color: "#333" }}>户名: </span></Col>
                                                    <Col span={14}><b
                                                        style={{ paddingLeft: "5px" }}>{currentItem.cardName || "---"}</b></Col>
                                                </Row>
                                                <Row>
                                                    <Col span={6} style={{
                                                        textAlign: "right",
                                                        paddingRight: "8px",
                                                        marginBottom: "10px"
                                                    }}><span style={{ color: "#333" }}>卡号: </span></Col>
                                                    <Col span={14}><b
                                                        style={{ paddingLeft: "5px" }}>{currentItem.cardNum || "---"}</b></Col>
                                                </Row>
                                                <Row>
                                                    <Col span={6} style={{
                                                        textAlign: "right",
                                                        paddingRight: "8px",
                                                        marginBottom: "10px"
                                                    }}><span style={{ color: "#333" }}>银行: </span></Col>
                                                    <Col span={14}><b
                                                        style={{ paddingLeft: "5px" }}>{currentItem.cardBank || "---"}</b></Col>
                                                </Row>
                                                <Row>
                                                    <Col span={6} style={{
                                                        textAlign: "right",
                                                        paddingRight: "8px",
                                                        marginBottom: "10px"
                                                    }}><span style={{ color: "#333" }}>开户区域: </span></Col>
                                                    <Col span={14}><b
                                                        style={{ paddingLeft: "5px" }}>{currentItem.cardPrivnce + "-" + currentItem.cardCity}</b></Col>
                                                </Row>
                                                <Row>
                                                    <Col span={6} style={{
                                                        textAlign: "right",
                                                        paddingRight: "8px",
                                                        marginBottom: "10px"
                                                    }}><span style={{ color: "#333" }}>开户网点: </span></Col>
                                                    <Col span={14}><b
                                                        style={{ paddingLeft: "5px" }}>{currentItem.cardOpenbank || "---"}</b></Col>
                                                </Row>
                                            </div>
                                    }
                                    <div>
                                        {this.renderAudit()}
                                    </div>
                                </div>
                            </Modal>
                        )
                        :
                        null
                }
            </div>
        )
    }
}

CustomModal.propTypes = {}

export default CustomModal